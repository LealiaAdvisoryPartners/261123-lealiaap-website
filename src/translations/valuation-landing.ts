import type { Language } from "@/contexts/language-context";

/**
 * Página Avaliação, parte institucional: a página abre com as avaliações à medida (sob orçamento,
 * feitas pela equipa) e o relatório online gratuito passa a ser a segunda porta de entrada.
 * O formulário, a confirmação e o exemplo de relatório continuam em valuation-page.ts.
 *
 * Regras: nunca preços nem honorários em texto público; nada de litígios; prazos só os já aprovados.
 */
export type ValuationLandingCopy = {
  hero: { eyebrow: string; title: string; titleAccent: string; lead: string; ctaPrimary: string; ctaSecondary: string };
  paths: {
    heading: string;
    bespoke: { tag: string; title: string; text: string; bullets: string[]; cta: string };
    online: { tag: string; title: string; text: string; bullets: string[]; cta: string };
  };
  uses: { eyebrow: string; heading: string; items: { t: string; d: string }[] };
  process: { eyebrow: string; heading: string; steps: { n: string; t: string; d: string }[] };
  online: { eyebrow: string; heading: string; lead: string };
  final: { title: string; desc: string };
};

const pt: ValuationLandingCopy = {
  hero: {
    eyebrow: "Avaliação de empresas",
    title: "Quanto vale a sua empresa? ",
    titleAccent: "Uma avaliação feita por quem conduz transações.",
    lead: "Avaliações à medida para vender, receber um investidor, reorganizar o capital ou decidir o próximo passo. A metodologia é escolhida caso a caso e as conclusões são discutidas consigo por um sócio.",
    ctaPrimary: "Pedir uma proposta",
    ctaSecondary: "Começar pela estimativa gratuita",
  },
  paths: {
    heading: "Duas formas de começar",
    bespoke: {
      tag: "Sob orçamento",
      title: "Avaliação à medida",
      text: "Para decisões em que o número tem de aguentar uma negociação, uma entrada de capital ou uma conversa entre sócios.",
      bullets: [
        "Metodologia escolhida caso a caso: fluxos de caixa descontados, múltiplos de mercado e transações comparáveis",
        "Análise dos drivers de valor, com cenários e sensibilidades",
        "Conclusões discutidas consigo por um sócio",
      ],
      cta: "Pedir uma proposta",
    },
    online: {
      tag: "Gratuito · online",
      title: "Relatório preliminar",
      text: "Um primeiro intervalo de valor, por múltiplos de mercado, a partir de um questionário de 5 minutos.",
      bullets: [
        "Enviado por email em menos de 3 dias úteis",
        "Confidencial e sem compromisso",
        "Pode depois pedir o relatório completo, com DCF",
      ],
      cta: "Começar a estimativa",
    },
  },
  uses: {
    eyebrow: "Quando faz sentido",
    heading: "Para que serve uma avaliação",
    items: [
      { t: "Vender a empresa", d: "Saber o que esperar antes de ir ao mercado e defender o preço na negociação." },
      { t: "Receber um investidor", d: "Fixar o valor antes de discutir a participação e as condições de entrada." },
      { t: "Entrada ou saída de sócios", d: "Um valor de referência para comprar ou vender uma participação." },
      { t: "Planos de incentivos", d: "Uma base para atribuir participações ou opções à equipa de gestão." },
      { t: "Reorganizações societárias", d: "Valorizar empresas ou unidades de negócio que mudam de perímetro." },
      { t: "Comprar uma empresa", d: "Perceber quanto faz sentido pagar antes de apresentar uma oferta." },
    ],
  },
  process: {
    eyebrow: "Avaliação à medida",
    heading: "Como trabalhamos",
    steps: [
      { n: "01", t: "Primeira conversa", d: "Com um sócio, para perceber para que serve a avaliação, o prazo e a informação disponível." },
      { n: "02", t: "Proposta", d: "Âmbito, metodologia, prazo e honorários definidos por escrito antes de começar." },
      { n: "03", t: "Análise", d: "Modelo financeiro, normalização dos resultados, cenários e sensibilidades." },
      { n: "04", t: "Conclusões", d: "Relatório com o intervalo de valor e os pressupostos, apresentado numa reunião consigo." },
    ],
  },
  online: {
    eyebrow: "Relatório preliminar gratuito",
    heading: "Prefere começar por uma estimativa?",
    lead: "Responda a sete passos curtos sobre a empresa. A nossa equipa valida os dados e envia-lhe o relatório preliminar por email.",
  },
  final: {
    title: "Vamos falar sobre a avaliação da sua empresa",
    desc: "Uma primeira conversa com um sócio, confidencial e sem compromisso. Depois enviamos-lhe uma proposta.",
  },
};

const en: ValuationLandingCopy = {
  hero: {
    eyebrow: "Company valuation",
    title: "How much is your company worth? ",
    titleAccent: "A valuation by people who run transactions.",
    lead: "Bespoke valuations to sell, bring in an investor, reorganise the share capital or decide your next step. The methodology is chosen case by case and a partner walks you through the conclusions.",
    ctaPrimary: "Request a proposal",
    ctaSecondary: "Start with the free estimate",
  },
  paths: {
    heading: "Two ways to start",
    bespoke: {
      tag: "Quoted",
      title: "Bespoke valuation",
      text: "For decisions where the number has to hold up in a negotiation, a capital raise or a conversation between shareholders.",
      bullets: [
        "Methodology chosen case by case: discounted cash flow, market multiples and comparable transactions",
        "Analysis of value drivers, with scenarios and sensitivities",
        "Conclusions discussed with you by a partner",
      ],
      cta: "Request a proposal",
    },
    online: {
      tag: "Free · online",
      title: "Preliminary report",
      text: "A first value range, based on market multiples, from a 5-minute questionnaire.",
      bullets: [
        "Sent by email in under 3 business days",
        "100% confidential, no commitment",
        "You can then request the full report, with DCF",
      ],
      cta: "Start the estimate",
    },
  },
  uses: {
    eyebrow: "When it makes sense",
    heading: "What a valuation is for",
    items: [
      { t: "Selling the company", d: "Know what to expect before going to market and defend the price in the negotiation." },
      { t: "Bringing in an investor", d: "Set the value before discussing the stake and the entry terms." },
      { t: "Shareholders joining or leaving", d: "A reference value to buy or sell a stake." },
      { t: "Incentive plans", d: "A basis for granting shares or options to the management team." },
      { t: "Corporate reorganisations", d: "Value companies or business units that change perimeter." },
      { t: "Buying a company", d: "Understand how much it makes sense to pay before making an offer." },
    ],
  },
  process: {
    eyebrow: "Bespoke valuation",
    heading: "How we work",
    steps: [
      { n: "01", t: "First conversation", d: "With a partner, to understand what the valuation is for, the timeline and the information available." },
      { n: "02", t: "Proposal", d: "Scope, methodology, timeline and fees agreed in writing before we start." },
      { n: "03", t: "Analysis", d: "Financial model, normalised earnings, scenarios and sensitivities." },
      { n: "04", t: "Conclusions", d: "A report with the value range and assumptions, presented to you in a meeting." },
    ],
  },
  online: {
    eyebrow: "Free preliminary report",
    heading: "Prefer to start with an estimate?",
    lead: "Answer seven short steps about your company. Our team validates the data and sends you the preliminary report by email.",
  },
  final: {
    title: "Let's talk about valuing your company",
    desc: "A first conversation with a partner, confidential and with no commitment. Then we send you a proposal.",
  },
};

const es: ValuationLandingCopy = {
  hero: {
    eyebrow: "Valoración de empresas",
    title: "¿Cuánto vale su empresa? ",
    titleAccent: "Una valoración hecha por quien lleva transacciones.",
    lead: "Valoraciones a medida para vender, recibir un inversor, reorganizar el capital o decidir el siguiente paso. La metodología se elige caso a caso y un socio le presenta las conclusiones.",
    ctaPrimary: "Pedir una propuesta",
    ctaSecondary: "Empezar por la estimación gratuita",
  },
  paths: {
    heading: "Dos formas de empezar",
    bespoke: {
      tag: "Bajo presupuesto",
      title: "Valoración a medida",
      text: "Para decisiones en las que la cifra tiene que sostenerse en una negociación, una entrada de capital o una conversación entre socios.",
      bullets: [
        "Metodología elegida caso a caso: descuento de flujos de caja, múltiplos de mercado y transacciones comparables",
        "Análisis de los drivers de valor, con escenarios y sensibilidades",
        "Conclusiones comentadas con usted por un socio",
      ],
      cta: "Pedir una propuesta",
    },
    online: {
      tag: "Gratuito · online",
      title: "Informe preliminar",
      text: "Un primer rango de valor, por múltiplos de mercado, a partir de un cuestionario de 5 minutos.",
      bullets: [
        "Enviado por correo en menos de 3 días hábiles",
        "Confidencial y sin compromiso",
        "Después puede pedir el informe completo, con DCF",
      ],
      cta: "Empezar la estimación",
    },
  },
  uses: {
    eyebrow: "Cuándo tiene sentido",
    heading: "Para qué sirve una valoración",
    items: [
      { t: "Vender la empresa", d: "Saber qué esperar antes de salir al mercado y defender el precio en la negociación." },
      { t: "Recibir un inversor", d: "Fijar el valor antes de hablar de la participación y las condiciones de entrada." },
      { t: "Entrada o salida de socios", d: "Un valor de referencia para comprar o vender una participación." },
      { t: "Planes de incentivos", d: "Una base para asignar participaciones u opciones al equipo directivo." },
      { t: "Reorganizaciones societarias", d: "Valorar empresas o unidades de negocio que cambian de perímetro." },
      { t: "Comprar una empresa", d: "Entender cuánto tiene sentido pagar antes de presentar una oferta." },
    ],
  },
  process: {
    eyebrow: "Valoración a medida",
    heading: "Cómo trabajamos",
    steps: [
      { n: "01", t: "Primera conversación", d: "Con un socio, para entender para qué sirve la valoración, el plazo y la información disponible." },
      { n: "02", t: "Propuesta", d: "Alcance, metodología, plazo y honorarios definidos por escrito antes de empezar." },
      { n: "03", t: "Análisis", d: "Modelo financiero, normalización de resultados, escenarios y sensibilidades." },
      { n: "04", t: "Conclusiones", d: "Informe con el rango de valor y las hipótesis, presentado en una reunión con usted." },
    ],
  },
  online: {
    eyebrow: "Informe preliminar gratuito",
    heading: "¿Prefiere empezar por una estimación?",
    lead: "Responda a siete pasos breves sobre su empresa. Nuestro equipo valida los datos y le envía el informe preliminar por correo.",
  },
  final: {
    title: "Hablemos de la valoración de su empresa",
    desc: "Una primera conversación con un socio, confidencial y sin compromiso. Después le enviamos una propuesta.",
  },
};

export const valuationLandingCopy: Record<Language, ValuationLandingCopy> = { pt, en, es };
