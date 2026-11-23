import type { Language } from "@/lib/routing";

/**
 * Submenu "Serviços" do cabeçalho (desktop e mobile).
 * Os slugs são fixos; títulos e descrições curtas por idioma.
 */

export type NavServiceSlug = "sell-side" | "buy-side" | "valuation" | "corporate-finance" | "performance";

export const NAV_SERVICE_SLUGS: NavServiceSlug[] = [
  "sell-side",
  "buy-side",
  "valuation",
  "corporate-finance",
  "performance",
];

type NavCopy = {
  services: Record<NavServiceSlug, { title: string; description: string }>;
  viewAll: string;
  viewAllDescription: string;
  /** aria-label do botão que abre/fecha o submenu. */
  toggleLabel: string;
};

export const NAV_COPY: Record<Language, NavCopy> = {
  pt: {
    services: {
      "sell-side": { title: "M&A Sell-side", description: "Venda total ou parcial da sua empresa" },
      "buy-side": { title: "M&A Buy-side", description: "Aquisições e crescimento por via inorgânica" },
      valuation: { title: "Avaliação", description: "Relatório preliminar online e avaliações à medida" },
      "corporate-finance": { title: "Corporate Finance", description: "Planos de negócio, estudos de viabilidade e modelos financeiros" },
      performance: { title: "Melhoria de Performance", description: "Rentabilidade, eficiência e preparação para a venda" },
    },
    viewAll: "Ver todos os serviços",
    viewAllDescription: "Visão geral do que fazemos",
    toggleLabel: "Mostrar submenu de serviços",
  },
  en: {
    services: {
      "sell-side": { title: "M&A Sell-side", description: "Full or partial sale of your company" },
      "buy-side": { title: "M&A Buy-side", description: "Acquisitions and inorganic growth" },
      valuation: { title: "Valuation", description: "Preliminary online report and tailored valuations" },
      "corporate-finance": { title: "Corporate Finance", description: "Business plans, feasibility studies and financial models" },
      performance: { title: "Performance Improvement", description: "Profitability, efficiency and readiness for sale" },
    },
    viewAll: "View all services",
    viewAllDescription: "An overview of what we do",
    toggleLabel: "Show services submenu",
  },
  es: {
    services: {
      "sell-side": { title: "M&A Sell-side", description: "Venta total o parcial de su empresa" },
      "buy-side": { title: "M&A Buy-side", description: "Adquisiciones y crecimiento inorgánico" },
      valuation: { title: "Valoración", description: "Informe preliminar online y valoraciones a medida" },
      "corporate-finance": { title: "Corporate Finance", description: "Business plans, estudios de viabilidad y modelos financieros" },
      performance: { title: "Mejora de Performance", description: "Rentabilidad, eficiencia y preparación para la venta" },
    },
    viewAll: "Ver todos los servicios",
    viewAllDescription: "Una visión general de lo que hacemos",
    toggleLabel: "Mostrar submenú de servicios",
  },
};
