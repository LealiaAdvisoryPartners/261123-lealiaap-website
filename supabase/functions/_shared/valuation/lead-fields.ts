/**
 * Colunas de `leads` que o formulário pode escrever. O registar-lead grava só
 * estas: estado, tokens, slug, datas e dados do relatório são do servidor.
 * Partilhado com o frontend (src/lib/leads.ts verifica que o payload cabe aqui).
 */
export const LEAD_FIELDS = [
  // Contacto e consentimento
  "nome", "email", "telefone", "empresa", "cargo", "idioma", "consentimento_rgpd",
  // Empresa
  "pais", "industria", "subindustria", "idade_empresa", "ano_referencia", "tipo_periodo",
  "atividade_principal", "num_colaboradores", "unidades",
  // Dados financeiros
  "faturacao_ano1", "faturacao_ano2", "faturacao_ano3",
  "ebitda_ano1", "ebitda_ano2", "ebitda_ano3",
  "despesas_extraordinarias_ano1", "despesas_extraordinarias_ano2", "despesas_extraordinarias_ano3",
  "caixa_e_depositos", "divida_financeira", "divida_liquida",
  "capex_anual_recorrente", "depreciacoes_amortizacoes", "backlog_contratado",
  // Risco e concentração
  "pct_top5_clientes", "pct_top1_clientes", "num_clientes_ativos", "geografia_clientes",
  "dependencia_acionista_faturacao", "dependencia_acionista_gestao",
  // Imóvel
  "proprietario_imovel", "renda_reflete_mercado", "acrescimo_renda_anual",
  "incluir_imovel_perimetro", "valorizacao_imovel", "metodo_avaliacao_imovel", "ano_avaliacao_imovel",
  // Motivação
  "estrutura_transacao", "pct_a_transacionar", "motivo_interesse", "horizonte_temporal",
  "permanencia_pos_venda", "tipo_investidor",
  // Resultado indicativo calculado no browser
  "calculo_possivel", "ev_min", "ev_max", "equity_min", "equity_max",
  "multiplo_ajustado_min", "multiplo_ajustado_max", "confianca",
] as const;

export type LeadField = (typeof LEAD_FIELDS)[number];

/** Só os campos autorizados; tudo o resto (status, tokens, …) é ignorado. */
export function pickLeadFields(data: Record<string, unknown>): Partial<Record<LeadField, unknown>> {
  const out: Partial<Record<LeadField, unknown>> = {};
  for (const k of LEAD_FIELDS) if (k in data) out[k] = data[k];
  return out;
}
