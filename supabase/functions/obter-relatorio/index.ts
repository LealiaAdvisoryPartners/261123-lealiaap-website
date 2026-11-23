// Public endpoint: returns the fixed report snapshot for a lead by token (readable
// slug or legacy uuid). Public callers only ever get the "teaser" version, unless
// they present the correct admin key (`chave`), in which case they get the "completo"
// version. Never exposes email/telefone/relatorio_token_admin.
import { json } from "../_shared/valuation/cors.ts";
import { lerCorpo, preflight } from "../_shared/http.ts";
import { UUID, adminClient, lerLeadPorRef, refValida } from "../_shared/supabase-admin.ts";
import { buildReportFromLead, redigirRelatorioTeaser, type ReportData, type ReportLead } from "../_shared/valuation/report-data/index.ts";

Deno.serve(async (req: Request) => {
  const recusa = preflight(req);
  if (recusa) return recusa;

  const body = await lerCorpo(req, json({ ok: false, motivo: "invalido" }, 400));
  if (body instanceof Response) return body;
  if (!body || typeof body !== "object") return json({ ok: false, motivo: "invalido" }, 400);

  const token = String(body.token ?? "").trim();
  if (!refValida(token)) {
    return json({ ok: false, motivo: "invalido" }, 400);
  }
  const chaveBruta = typeof body.chave === "string" ? body.chave : null;
  const chave = chaveBruta && UUID.test(chaveBruta) ? chaveBruta : null;

  const supabaseAdmin = adminClient();

  const { data: lead, error } = await lerLeadPorRef(supabaseAdmin, token);

  if (error || !lead) return json({ ok: false, motivo: "inexistente" });

  const linha = lead as Record<string, unknown>;
  // Acesso completo: chave interna da equipa, ou chave do comprador numa
  // submissão cujo relatório completo já foi pago.
  const chaveAdmin = chave === (linha["relatorio_token_admin"] as string | null);
  const chaveComprador =
    chave === (linha["full_report_token"] as string | null) && linha["status"] === "full_paid";
  const completo = !!chave && (chaveAdmin || chaveComprador);

  // Maturação: antes da libertação (D+2 às 08:53) o link público não revela
  // nada. Só a equipa (chave admin) ou o comprador com relatório já entregue.
  if (!completo && !linha["email_relatorio_enviado_em"]) {
    return json({ ok: false, motivo: "em_preparacao" });
  }

  const expiraEm = linha["relatorio_expira_em"] as string | null;
  if (!completo && expiraEm && new Date(expiraEm).getTime() < Date.now()) {
    return json({ ok: false, motivo: "expirado" });
  }

  const { email: _e, telefone: _t, relatorio_token_admin: _a, ...resto } = linha;
  const guardado = linha["relatorio_dados"] as ReportData | null;
  const relatorio = guardado ?? buildReportFromLead(resto as unknown as ReportLead);

  return json({
    ok: true,
    modo: completo ? "completo" : "teaser",
    estado: (linha["status"] as string | null) ?? "pending",
    ref: (linha["relatorio_slug"] as string | null) ?? (linha["relatorio_token"] as string),
    pdfUrl: completo
      ? ((linha["relatorio_pdf_admin_url"] as string | null) ?? null)
      : ((linha["relatorio_pdf_url"] as string | null) ?? null),
    relatorio: completo ? relatorio : redigirRelatorioTeaser(relatorio),
  });
});
