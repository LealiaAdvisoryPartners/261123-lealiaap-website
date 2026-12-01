import type { Language } from "@/contexts/language-context";

/**
 * Partes novas da página Sobre: subtítulo curto, abertura da história e faixa de números.
 * O resto (diferenciadores, momentos, texto da história, CTA) continua em pt/en/es.ts (about.*).
 *
 * Tudo o que está entre [ ] é placeholder: aparece tracejado em dev e fica escondido em produção
 * até ser preenchido (ver components/PendingText.tsx).
 */
export type AboutPageCopy = {
  /** Subtítulo curto do topo (o texto longo de apresentação deu lugar à história). */
  lead: string;
  story: {
    /** História em três parágrafos curtos (versão condensada dos antigos about.story.p1–p3). */
    paragraphs: string[];
    /** Linha com o ano e o sítio da fundação. */
    founded: string;
  };
  /** Faixa de números da Lealia: diferentes dos 50+ / 400 M€ do percurso dos sócios. */
  stats: { value: string; label: string }[];
};

const pt: AboutPageCopy = {
  lead: "Uma sociedade independente de M&A e corporate finance para PMEs e empresas do lower mid-market em Portugal e Espanha.",
  story: {
    paragraphs: [
      "A Lealia nasceu para dar às PMEs e às empresas do lower mid-market ibérico assessoria de M&A e corporate finance com a execução liderada diretamente pelos sócios, do primeiro contacto ao fecho.",
      "Antes da Lealia, os sócios estiveram envolvidos em mais de 50 transações, com mais de 400 M€ transacionados, ao lado de empresas participadas por private equity e de grupos familiares com ambição de crescer por aquisições.",
      "Queremos ser um parceiro de confiança para empresários, famílias e investidores: com independência, ausência de conflitos de interesse e rigor analítico, e com cada mandato tratado como uma relação de longo prazo.",
    ],
    founded: "Fundada em [ano], em Lisboa",
  },
  stats: [
    { value: "+[X]%", label: "entre a primeira oferta e o preço final, em média" },
    { value: "[X]", label: "investidores contactados por processo, em média" },
    { value: "[X] meses", label: "do mandato à assinatura, em média" },
  ],
};

const en: AboutPageCopy = {
  lead: "An independent M&A and corporate finance firm for SMEs and lower mid-market companies in Portugal and Spain.",
  story: {
    paragraphs: [
      "Lealia was founded to give SMEs and lower mid-market companies in Iberia M&A and corporate finance advice with execution led directly by the partners, from first contact to closing.",
      "Before Lealia, the partners were involved in more than 50 transactions, worth over €400m, working with private equity–backed companies and family groups looking to grow through acquisitions.",
      "We want to be a trusted partner for entrepreneurs, families and investors: independent, conflict-free and analytically rigorous, treating every mandate as a long-term relationship.",
    ],
    founded: "Founded in [year], in Lisbon",
  },
  stats: [
    { value: "+[X]%", label: "from first offer to final price, on average" },
    { value: "[X]", label: "investors contacted per process, on average" },
    { value: "[X] months", label: "from mandate to signing, on average" },
  ],
};

const es: AboutPageCopy = {
  lead: "Una firma independiente de M&A y corporate finance para pymes y empresas del lower mid-market en Portugal y España.",
  story: {
    paragraphs: [
      "Lealia nació para ofrecer a las pymes y a las empresas del lower mid-market ibérico asesoramiento de M&A y corporate finance con la ejecución liderada directamente por los socios, del primer contacto al cierre.",
      "Antes de Lealia, los socios participaron en más de 50 transacciones, por más de 400 M€, junto a empresas participadas por private equity y grupos familiares con vocación de crecer mediante adquisiciones.",
      "Queremos ser un socio de confianza para empresarios, familias e inversores: con independencia, ausencia de conflictos y rigor analítico, y con cada mandato tratado como una relación a largo plazo.",
    ],
    founded: "Fundada en [año], en Lisboa",
  },
  stats: [
    { value: "+[X]%", label: "entre la primera oferta y el precio final, de media" },
    { value: "[X]", label: "inversores contactados por proceso, de media" },
    { value: "[X] meses", label: "del mandato a la firma, de media" },
  ],
};

export const aboutPageCopy: Record<Language, AboutPageCopy> = { pt, en, es };
