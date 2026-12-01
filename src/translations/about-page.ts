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
    /** Frase de abertura da história, em destaque. */
    quote: string;
    /** Linha com o ano e o sítio da fundação. */
    founded: string;
  };
  /** Faixa de números da Lealia: diferentes dos 50+ / 400 M€ do percurso dos sócios. */
  stats: { value: string; label: string }[];
};

const pt: AboutPageCopy = {
  lead: "Uma sociedade independente de M&A e corporate finance para PMEs e empresas do lower mid-market em Portugal e Espanha.",
  story: {
    quote: "Assessoria estratégica de elevada qualidade, com execução liderada diretamente pelos sócios.",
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
    quote: "High-quality strategic advice, with execution led directly by the partners.",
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
    quote: "Asesoramiento estratégico de alta calidad, con ejecución liderada directamente por los socios.",
    founded: "Fundada en [año], en Lisboa",
  },
  stats: [
    { value: "+[X]%", label: "entre la primera oferta y el precio final, de media" },
    { value: "[X]", label: "inversores contactados por proceso, de media" },
    { value: "[X] meses", label: "del mandato a la firma, de media" },
  ],
};

export const aboutPageCopy: Record<Language, AboutPageCopy> = { pt, en, es };
