// Registo de investidor (secção "Para investidores" da página M&A Buy-side): fundos de
// private equity, search funds, family offices e compradores estratégicos deixam o seu
// perfil; a equipa recebe um e-mail interno e junta-o à rede de investidores.
// Não grava nada na base de dados. As regras de validação vivem em investor-profile.ts.
import { json } from "../_shared/valuation/cors.ts";
import { lerCorpo, preflight } from "../_shared/http.ts";
import { sendTemplateEmail } from "../_shared/email-templates/send-email.ts";
import { NOTIFICACAO_INTERNA } from "../_shared/valuation/valuation-email.ts";
import { ehIdioma } from "../_shared/valuation/report-i18n/format.ts";
import { INVESTOR_LABELS_PT, validateInvestorProfile } from "../_shared/valuation/investor-profile.ts";

/** Página de origem: só um caminho interno, sem query nem fragmento. */
function origemSegura(v: unknown): string | null {
  if (typeof v !== "string") return null;
  const caminho = v.split(/[?#]/)[0].trim();
  if (!caminho.startsWith("/") || caminho.startsWith("//") || caminho.length > 200) return null;
  return /^[\w\-./%]+$/.test(caminho) ? caminho : null;
}

Deno.serve(async (req: Request) => {
  const recusa = preflight(req);
  if (recusa) return recusa;

  const data = await lerCorpo(req, json({ ok: false, error: "invalid_body" }, 400));
  if (data instanceof Response) return data;
  if (!data || typeof data !== "object" || Array.isArray(data)) return json({ ok: false, error: "invalid_body" }, 400);

  // Honeypot: bots preenchem, humanos não. Resposta igual à de sucesso.
  const hp = typeof data.hp === "string" ? data.hp : "";
  if (hp.trim() !== "") return json({ ok: true });

  const perfil = validateInvestorProfile(data);
  if (!perfil.ok) return json({ ok: false, error: perfil.error }, 400);
  const p = perfil.value;
  const L = INVESTOR_LABELS_PT;

  const registoId = crypto.randomUUID();
  const templateData = {
    tipo: L.tipo[p.tipo],
    nome: p.nome,
    entidade: p.entidade,
    email: p.email,
    telefone: p.telefone,
    setores: p.setores.map((s) => (s === "outro" && p.setorOutro ? `Outro: ${p.setorOutro}` : L.setores[s])),
    dimensoes: p.dimensoes.map((d) => L.dimensoes[d]),
    geografia: p.geografia ? L.geografia[p.geografia] : "",
    participacao: p.participacao ? L.participacao[p.participacao] : "",
    contexto: p.contexto,
    idioma: ehIdioma(data.idioma) ? data.idioma : "pt",
    origem: origemSegura(data.origem),
  };

  let enviados = 0;
  for (const destinatario of NOTIFICACAO_INTERNA) {
    try {
      const r = await sendTemplateEmail("notificacao-investidor", destinatario, {
        idempotencyKey: `notificacao-investidor-${registoId}-${destinatario}`,
        replyTo: p.email,
        templateData,
      });
      if (r.sent) enviados++;
    } catch (error) {
      console.error(
        `Falha ao enviar registo de investidor ${registoId}:`,
        error instanceof Error ? error.message : error,
      );
    }
  }

  // Sem nenhum e-mail entregue o registo perdia-se: o visitante vê o erro e pode escrever.
  if (enviados === 0) return json({ ok: false, error: "send_failed" }, 502);
  return json({ ok: true });
});
