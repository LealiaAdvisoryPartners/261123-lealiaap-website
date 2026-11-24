// Pedido de reunião (substitui o Calendly): o visitante indica dia, hora, e-mail e
// telefone; a equipa recebe um e-mail interno e contacta-o para confirmar.
// Não grava nada na base de dados. As regras de data vivem em meeting-slots.ts.
import { json } from "../_shared/valuation/cors.ts";
import { lerCorpo, preflight } from "../_shared/http.ts";
import { sendTemplateEmail } from "../_shared/email-templates/send-email.ts";
import { NOTIFICACAO_INTERNA } from "../_shared/valuation/valuation-email.ts";
import { ehIdioma } from "../_shared/valuation/report-i18n/format.ts";
import {
  formatMeetingDate,
  isMeetingEmail,
  isMeetingPhone,
  isMeetingTime,
  meetingDateError,
} from "../_shared/valuation/meeting-slots.ts";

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
  if (!data || typeof data !== "object") return json({ ok: false, error: "invalid_body" }, 400);

  // Honeypot: bots preenchem, humanos não. Resposta igual à de sucesso.
  const hp = typeof data.hp === "string" ? data.hp : "";
  if (hp.trim() !== "") return json({ ok: true });

  const data_ = typeof data.data === "string" ? data.data.trim() : "";
  const hora = typeof data.hora === "string" ? data.hora.trim() : "";
  const email = typeof data.email === "string" ? data.email.trim() : "";
  const telefone = typeof data.telefone === "string" ? data.telefone.trim().replace(/\s+/g, " ") : "";
  const idioma = ehIdioma(data.idioma) ? data.idioma : "pt";

  const erroData = meetingDateError(data_);
  if (erroData) return json({ ok: false, error: `date_${erroData}` }, 400);
  if (!isMeetingTime(hora)) return json({ ok: false, error: "time_invalid" }, 400);
  if (!isMeetingEmail(email)) return json({ ok: false, error: "email_invalid" }, 400);
  if (!isMeetingPhone(telefone)) return json({ ok: false, error: "phone_invalid" }, 400);

  const pedidoId = crypto.randomUUID();
  const templateData = {
    dataFormatada: formatMeetingDate(data_, "pt-PT"),
    hora,
    email,
    telefone,
    idioma,
    origem: origemSegura(data.origem),
  };

  let enviados = 0;
  for (const destinatario of NOTIFICACAO_INTERNA) {
    try {
      const r = await sendTemplateEmail("notificacao-reuniao", destinatario, {
        idempotencyKey: `notificacao-reuniao-${pedidoId}-${destinatario}`,
        replyTo: email,
        templateData,
      });
      if (r.sent) enviados++;
    } catch (error) {
      console.error(
        `Falha ao enviar pedido de reunião ${pedidoId}:`,
        error instanceof Error ? error.message : error,
      );
    }
  }

  // Sem nenhum e-mail entregue o pedido perdia-se: o visitante vê o erro e pode ligar ou escrever.
  if (enviados === 0) return json({ ok: false, error: "send_failed" }, 502);
  return json({ ok: true });
});
