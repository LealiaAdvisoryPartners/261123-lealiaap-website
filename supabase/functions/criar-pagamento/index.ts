/**
 * Inicia o pagamento do relatório completo (299€) via Stripe Checkout
 * (cartão, Apple Pay, Google Pay). Aceita a submissão por `ref`: o slug do
 * relatório ou o token público. Cria um registo `payments` "pending" ligado ao
 * `submission_id`, com uma referência curta enviada à Stripe.
 */
import { json } from "../_shared/valuation/cors.ts";
import { lerCorpo, preflight } from "../_shared/http.ts";
import { adminClient, lerLeadPorRef, refValida } from "../_shared/supabase-admin.ts";
import { ehIdioma } from "../_shared/valuation/report-i18n/format.ts";
import { urlUpgrade } from "../_shared/valuation/valuation-email.ts";
import { MOEDA, PRECO_RELATORIO_COMPLETO, criarSessaoCheckout, gerarOrderId } from "../_shared/payments/stripe.ts";
import { registarEvento } from "../_shared/payments/orquestracao.ts";

const texto = (v: unknown, max: number) => {
  const s = String(v ?? "").trim();
  return s ? s.slice(0, max) : null;
};

Deno.serve(async (req: Request) => {
  const recusa = preflight(req);
  if (recusa) return recusa;

  const body = await lerCorpo(req, json({ ok: false, erro: "invalido" }, 400));
  if (body instanceof Response) return body;

  const ref = String(body.ref ?? "").trim();
  if (!refValida(ref)) return json({ ok: false, erro: "referencia_invalida" }, 400);

  const admin = adminClient();

  const { data: lead, error } = await lerLeadPorRef(admin, ref);
  if (error || !lead) return json({ ok: false, erro: "submissao_inexistente" }, 404);
  if (lead.status === "full_paid") return json({ ok: false, erro: "ja_pago" }, 409);

  const idiomaPedido = String(body.idioma);
  const idioma = ehIdioma(idiomaPedido) ? idiomaPedido : (lead.idioma ?? "pt");
  const base = (texto(body.origin, 200) ?? req.headers.get("origin") ?? "https://lealiaap.com").replace(/\/$/, "");
  const orderId = gerarOrderId();
  const nif = texto(body.nif, 20);

  const { data: pagamento, error: erroPagamento } = await admin
    .from("payments")
    .insert({
      submission_id: lead.id as string,
      ifthenpay_order_id: orderId,
      method: "credit_card",
      status: "pending",
      amount: PRECO_RELATORIO_COMPLETO,
      currency: MOEDA,
      nif,
      nome_fiscal: texto(body.nome_fiscal, 160),
      morada_fiscal: texto(body.morada_fiscal, 300),
      fatura_estado: nif ? "pendente" : "nao_aplicavel",
    })
    .select("*")
    .single();

  if (erroPagamento || !pagamento) {
    console.error("Falha a criar pagamento", erroPagamento?.message);
    return json({ ok: false, erro: "falha_registo" }, 500);
  }

  // O retorno devolve sempre o cliente ao checkout, nunca ao relatório
  // (que só é libertado no seu horário próprio).
  const refPublica = String(lead.relatorio_slug ?? lead.relatorio_token ?? "");
  const checkout = urlUpgrade(base, idioma, refPublica);

  try {
    const sessao = await criarSessaoCheckout({
      orderId,
      submissionId: lead.id as string,
      email: String(lead.email ?? ""),
      idioma,
      descricao: `Relatório completo de avaliação${lead.empresa ? ` — ${String(lead.empresa).slice(0, 60)}` : ""}`,
      successUrl: `${checkout}&pagamento=sucesso&pedido=${orderId}`,
      cancelUrl: `${checkout}&pagamento=cancelado`,
      nif,
      nomeFiscal: texto(body.nome_fiscal, 160),
    });

    await admin.from("payments").update({ request_id: sessao.id }).eq("id", pagamento.id);
    await registarEvento(admin, "payment_initiated", {
      submissionId: lead.id as string,
      paymentId: pagamento.id,
      detalhes: { orderId, sessao: sessao.id },
    });

    return json({ ok: true, orderId, paymentId: pagamento.id, paymentUrl: sessao.url });
  } catch (e) {
    const motivo = e instanceof Error ? e.message : String(e);
    console.error(`Falha a iniciar pagamento ${orderId}`, motivo);
    await admin
      .from("payments")
      .update({ status: "failed", payment_details: { erro: motivo.slice(0, 500) } })
      .eq("id", pagamento.id);
    await registarEvento(admin, "payment_failed", {
      submissionId: lead.id as string,
      paymentId: pagamento.id,
      detalhes: { orderId, motivo: motivo.slice(0, 500) },
    });
    return json({ ok: false, erro: "falha_gateway" }, 502);
  }
});
