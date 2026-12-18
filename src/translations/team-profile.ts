import type { Language } from "@/contexts/language-context";

/**
 * Perfil de cada sócio na página Equipa: o percurso (quatro marcos), com a mesma estrutura para os dois.
 */
export type PartnerProfile = {
  /** Quatro marcos, do mais antigo para o mais recente. */
  timeline: { org: string; role: string }[];
};

export type TeamProfileCopy = {
  pathEyebrow: string;
  partners: Record<string, PartnerProfile>;
};

const pt: TeamProfileCopy = {
  pathEyebrow: "Percurso",
  partners: {
    "ricardo-nascimento-ferreira": {
      timeline: [
        { org: "Deloitte Portugal", role: "Financial Advisory: due diligence financeira, com especialização nos setores da saúde e da indústria" },
        { org: "PwC España", role: "Transaction Services: due diligence financeira em vários setores e geografias" },
        { org: "Veonet e Affidea", role: "Crescimento inorgânico de plataformas apoiadas por private equity, da originação ao pós-closing" },
        { org: "Lealia Advisory Partners", role: "Fundador e Managing Partner. Responsável pela execução de transações de M&A e pela relação com investidores" },
      ],
    },
    "duarte-rocha-pereira": {
      timeline: [
        { org: "Philip Morris International", role: "Financial Planning & Analysis em 5 mercados europeus, a acompanhar o crescimento do IQOS" },
        { org: "Grupo Infraventus", role: "Modelização, avaliação e transações de projetos solares e de armazenamento (BESS)" },
        { org: "Consultor independente", role: "Modelos de avaliação e materiais de investimento para projetos imobiliários e de negócio" },
        { org: "Lealia Advisory Partners", role: "Fundador e Managing Partner. Responsável pela avaliação de empresas, modelização financeira e corporate finance" },
      ],
    },
  },
};

const en: TeamProfileCopy = {
  pathEyebrow: "Background",
  partners: {
    "ricardo-nascimento-ferreira": {
      timeline: [
        { org: "Deloitte Portugal", role: "Financial Advisory: financial due diligence, specialising in healthcare and industrials" },
        { org: "PwC España", role: "Transaction Services: financial due diligence across sectors and geographies" },
        { org: "Veonet and Affidea", role: "Inorganic growth for PE-backed platforms, from sourcing to post-closing" },
        { org: "Lealia Advisory Partners", role: "Founder and Managing Partner. Responsible for M&A transaction execution and investor relations" },
      ],
    },
    "duarte-rocha-pereira": {
      timeline: [
        { org: "Philip Morris International", role: "Financial Planning & Analysis across 5 European markets, supporting the growth of IQOS" },
        { org: "Infraventus Group", role: "Modelling, valuation and transactions for solar and storage (BESS) projects" },
        { org: "Independent consultant", role: "Valuation models and investment materials for real estate and business projects" },
        { org: "Lealia Advisory Partners", role: "Founder and Managing Partner. Responsible for company valuation, financial modelling and corporate finance" },
      ],
    },
  },
};

const es: TeamProfileCopy = {
  pathEyebrow: "Trayectoria",
  partners: {
    "ricardo-nascimento-ferreira": {
      timeline: [
        { org: "Deloitte Portugal", role: "Financial Advisory: due diligence financiera, especializado en los sectores de salud e industria" },
        { org: "PwC España", role: "Transaction Services: due diligence financiera en varios sectores y geografías" },
        { org: "Veonet y Affidea", role: "Crecimiento inorgánico de plataformas participadas por private equity, de la originación al post-cierre" },
        { org: "Lealia Advisory Partners", role: "Fundador y Managing Partner. Responsable de la ejecución de transacciones de M&A y de la relación con inversores" },
      ],
    },
    "duarte-rocha-pereira": {
      timeline: [
        { org: "Philip Morris International", role: "Financial Planning & Analysis en 5 mercados europeos, acompañando el crecimiento de IQOS" },
        { org: "Grupo Infraventus", role: "Modelización, valoración y transacciones de proyectos solares y de almacenamiento (BESS)" },
        { org: "Consultor independiente", role: "Modelos de valoración y materiales de inversión para proyectos inmobiliarios y de negocio" },
        { org: "Lealia Advisory Partners", role: "Fundador y Managing Partner. Responsable de la valoración de empresas, la modelización financiera y el corporate finance" },
      ],
    },
  },
};

export const teamProfileCopy: Record<Language, TeamProfileCopy> = { pt, en, es };
