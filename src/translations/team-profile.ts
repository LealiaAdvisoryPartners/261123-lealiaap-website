import type { Language } from "@/contexts/language-context";

/**
 * Perfil de cada sócio na página Equipa. Os dois têm exatamente a mesma estrutura
 * (2 números, 4 marcos, 2 selos, 1 transação marcante) para a página ficar equilibrada.
 * Tudo o que está entre [ ] é placeholder e aparece tracejado na página até ser preenchido.
 */
export type PartnerProfile = {
  /** Texto na primeira pessoa, escrito pelo próprio sócio (2–4 frases). Assinado com a rubrica. */
  statement: string;
  /** Dois números lado a lado, no mesmo formato para os dois sócios. */
  stats: { value: string; label: string }[];
  /** Quatro marcos, do mais antigo para o mais recente. */
  timeline: { period: string; org: string; role: string }[];
  /** Dois selos de formação. */
  education: { degree: string; school: string }[];
  /** Transação marcante: sem setor nem nomes de empresas. */
  deal: { meta: string; challenge: string; outcome: string };
};

export type TeamProfileCopy = {
  /** Etiqueta acima do texto na primeira pessoa. */
  statementLabel: string;
  pathEyebrow: string;
  educationLabel: string;
  dealTitle: string;
  dealEyebrow: string;
  dealChallenge: string;
  dealOutcome: string;
  partners: Record<string, PartnerProfile>;
};

const pt: TeamProfileCopy = {
  statementLabel: "Nas minhas palavras",
  pathEyebrow: "Percurso",
  educationLabel: "Formação",
  dealEyebrow: "Transação marcante",
  dealTitle: "Uma operação que define cada sócio",
  dealChallenge: "O desafio",
  dealOutcome: "O que fizemos",
  partners: {
    "ricardo-nascimento-ferreira": {
      statement: "[Texto na primeira pessoa, 2 a 4 frases: porque faz este trabalho, como acompanha um cliente e o que mais valoriza num mandato]",
      stats: [
        { value: "[X]", label: "transações lideradas" },
        { value: "[X]", label: "países" },
      ],
      timeline: [
        { period: "[ano]", org: "Deloitte Portugal", role: "Financial Advisory" },
        { period: "[ano]", org: "PwC España", role: "Transaction Services: due diligence financeira em vários setores e geografias" },
        { period: "[ano]", org: "Veonet e Affidea", role: "Crescimento inorgânico de plataformas apoiadas por private equity, da originação ao pós-closing" },
        { period: "[ano]", org: "Lealia Advisory Partners", role: "Fundador e Managing Partner" },
      ],
      education: [
        { degree: "Mestrado em Finanças", school: "Católica Lisbon School of Business & Economics" },
        { degree: "Licenciatura em Gestão", school: "ISEG – Lisbon School of Economics and Management" },
      ],
      deal: {
        meta: "[País] · [dimensão, ex.: 50–100 M€] · [ano]",
        challenge: "[O desafio da operação, em uma ou duas frases]",
        outcome: "[O que fez e o resultado, em uma ou duas frases]",
      },
    },
    "duarte-rocha-pereira": {
      statement: "[Texto na primeira pessoa, 2 a 4 frases: porque faz este trabalho, como acompanha um cliente e o que mais valoriza num mandato]",
      stats: [
        { value: "[X]", label: "transações lideradas" },
        { value: "[X]", label: "países" },
      ],
      timeline: [
        { period: "[ano]", org: "Philip Morris International", role: "Financial Planning & Analysis" },
        { period: "[ano]", org: "Grupo Infraventus", role: "Modelização, avaliação e transações de projetos solares e de armazenamento (BESS)" },
        { period: "[ano]", org: "Consultor independente", role: "Modelos de avaliação e materiais de investimento para projetos imobiliários" },
        { period: "[ano]", org: "Lealia Advisory Partners", role: "Fundador e Managing Partner" },
      ],
      education: [
        { degree: "Licenciatura em Economia", school: "ISEG – Lisbon School of Economics and Management" },
        { degree: "[Formação ou certificação]", school: "[Instituição]" },
      ],
      deal: {
        meta: "[País] · [dimensão, ex.: 50–100 M€] · [ano]",
        challenge: "[O desafio da operação, em uma ou duas frases]",
        outcome: "[O que fez e o resultado, em uma ou duas frases]",
      },
    },
  },
};

const en: TeamProfileCopy = {
  statementLabel: "In my own words",
  pathEyebrow: "Background",
  educationLabel: "Education",
  dealEyebrow: "Landmark deal",
  dealTitle: "One deal that defines each partner",
  dealChallenge: "The challenge",
  dealOutcome: "What we did",
  partners: {
    "ricardo-nascimento-ferreira": {
      statement: "[First-person text, 2 to 4 sentences: why you do this work, how you work with a client and what you value most in a mandate]",
      stats: [
        { value: "[X]", label: "transactions led" },
        { value: "[X]", label: "countries" },
      ],
      timeline: [
        { period: "[year]", org: "Deloitte Portugal", role: "Financial Advisory" },
        { period: "[year]", org: "PwC España", role: "Transaction Services: financial due diligence across sectors and geographies" },
        { period: "[year]", org: "Veonet and Affidea", role: "Inorganic growth for PE-backed platforms, from sourcing to post-closing" },
        { period: "[year]", org: "Lealia Advisory Partners", role: "Founder and Managing Partner" },
      ],
      education: [
        { degree: "Master's in Finance", school: "Católica Lisbon School of Business & Economics" },
        { degree: "Bachelor's in Management", school: "ISEG – Lisbon School of Economics and Management" },
      ],
      deal: {
        meta: "[Country] · [size, e.g. €50–100M] · [year]",
        challenge: "[The challenge, in one or two sentences]",
        outcome: "[What was done and the result, in one or two sentences]",
      },
    },
    "duarte-rocha-pereira": {
      statement: "[First-person text, 2 to 4 sentences: why you do this work, how you work with a client and what you value most in a mandate]",
      stats: [
        { value: "[X]", label: "transactions led" },
        { value: "[X]", label: "countries" },
      ],
      timeline: [
        { period: "[year]", org: "Philip Morris International", role: "Financial Planning & Analysis" },
        { period: "[year]", org: "Infraventus Group", role: "Modelling, valuation and transactions for solar and storage (BESS) projects" },
        { period: "[year]", org: "Independent consultant", role: "Valuation models and investment materials for real estate projects" },
        { period: "[year]", org: "Lealia Advisory Partners", role: "Founder and Managing Partner" },
      ],
      education: [
        { degree: "Bachelor's in Economics", school: "ISEG – Lisbon School of Economics and Management" },
        { degree: "[Degree or certification]", school: "[Institution]" },
      ],
      deal: {
        meta: "[Country] · [size, e.g. €50–100M] · [year]",
        challenge: "[The challenge, in one or two sentences]",
        outcome: "[What was done and the result, in one or two sentences]",
      },
    },
  },
};

const es: TeamProfileCopy = {
  statementLabel: "En mis palabras",
  pathEyebrow: "Trayectoria",
  educationLabel: "Formación",
  dealEyebrow: "Transacción destacada",
  dealTitle: "Una operación que define a cada socio",
  dealChallenge: "El reto",
  dealOutcome: "Lo que hicimos",
  partners: {
    "ricardo-nascimento-ferreira": {
      statement: "[Texto en primera persona, 2 a 4 frases: por qué hace este trabajo, cómo acompaña a un cliente y qué valora más en un mandato]",
      stats: [
        { value: "[X]", label: "transacciones lideradas" },
        { value: "[X]", label: "países" },
      ],
      timeline: [
        { period: "[año]", org: "Deloitte Portugal", role: "Financial Advisory" },
        { period: "[año]", org: "PwC España", role: "Transaction Services: due diligence financiera en varios sectores y geografías" },
        { period: "[año]", org: "Veonet y Affidea", role: "Crecimiento inorgánico de plataformas participadas por private equity, de la originación al post-cierre" },
        { period: "[año]", org: "Lealia Advisory Partners", role: "Fundador y Managing Partner" },
      ],
      education: [
        { degree: "Máster en Finanzas", school: "Católica Lisbon School of Business & Economics" },
        { degree: "Licenciatura en Gestión", school: "ISEG – Lisbon School of Economics and Management" },
      ],
      deal: {
        meta: "[País] · [tamaño, ej.: 50–100 M€] · [año]",
        challenge: "[El reto de la operación, en una o dos frases]",
        outcome: "[Lo que hizo y el resultado, en una o dos frases]",
      },
    },
    "duarte-rocha-pereira": {
      statement: "[Texto en primera persona, 2 a 4 frases: por qué hace este trabajo, cómo acompaña a un cliente y qué valora más en un mandato]",
      stats: [
        { value: "[X]", label: "transacciones lideradas" },
        { value: "[X]", label: "países" },
      ],
      timeline: [
        { period: "[año]", org: "Philip Morris International", role: "Financial Planning & Analysis" },
        { period: "[año]", org: "Grupo Infraventus", role: "Modelización, valoración y transacciones de proyectos solares y de almacenamiento (BESS)" },
        { period: "[año]", org: "Consultor independiente", role: "Modelos de valoración y materiales de inversión para proyectos inmobiliarios" },
        { period: "[año]", org: "Lealia Advisory Partners", role: "Fundador y Managing Partner" },
      ],
      education: [
        { degree: "Licenciatura en Economía", school: "ISEG – Lisbon School of Economics and Management" },
        { degree: "[Formación o certificación]", school: "[Institución]" },
      ],
      deal: {
        meta: "[País] · [tamaño, ej.: 50–100 M€] · [año]",
        challenge: "[El reto de la operación, en una o dos frases]",
        outcome: "[Lo que hizo y el resultado, en una o dos frases]",
      },
    },
  },
};

export const teamProfileCopy: Record<Language, TeamProfileCopy> = { pt, en, es };
