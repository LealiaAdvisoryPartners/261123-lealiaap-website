import type { Language } from "@/contexts/language-context";

/** Chaves dos países a dourado no mapa (as mesmas de DOT_MAP_COUNTRIES). */
export type TrackRecordCountry =
  | "portugal"
  | "spain"
  | "ireland"
  | "netherlands"
  | "germany"
  | "switzerland"
  | "italy"
  | "poland"
  | "lithuania"
  | "romania"
  | "panama";

/**
 * Secção final da página Equipa: países onde os sócios conduziram transações (antes da Lealia).
 * Só factos: número de transações, valor transacionado e países. Sem setores nem clientes.
 */
export type TeamMapCopy = {
  eyebrow: string;
  title: string;
  body: string;
  /** Legenda do mapa (também abre o aria-label). */
  mapLabel: string;
  hq: string;
  /** Nomes dos países, pela ordem em que aparecem na lista (alfabética no idioma). */
  countries: { key: TrackRecordCountry; name: string }[];
};

const pt: TeamMapCopy = {
  eyebrow: "Onde já trabalhámos",
  title: "Transações em 11 países.",
  body: "Antes da Lealia, os nossos sócios lideraram mais de 50 transações, com mais de 400 M€ transacionados, em 11 países da Europa e das Américas.",
  mapLabel: "Países onde os sócios conduziram transações",
  hq: "Lisboa · sede",
  countries: [
    { key: "germany", name: "Alemanha" },
    { key: "spain", name: "Espanha" },
    { key: "ireland", name: "Irlanda" },
    { key: "italy", name: "Itália" },
    { key: "lithuania", name: "Lituânia" },
    { key: "netherlands", name: "Países Baixos" },
    { key: "panama", name: "Panamá" },
    { key: "poland", name: "Polónia" },
    { key: "portugal", name: "Portugal" },
    { key: "romania", name: "Roménia" },
    { key: "switzerland", name: "Suíça" },
  ],
};

const en: TeamMapCopy = {
  eyebrow: "Where we have worked",
  title: "Transactions in 11 countries.",
  body: "Before Lealia, our partners led more than 50 transactions, with over €400m transacted, across 11 countries in Europe and the Americas.",
  mapLabel: "Countries where our partners have led transactions",
  hq: "Lisbon · HQ",
  countries: [
    { key: "germany", name: "Germany" },
    { key: "ireland", name: "Ireland" },
    { key: "italy", name: "Italy" },
    { key: "lithuania", name: "Lithuania" },
    { key: "netherlands", name: "Netherlands" },
    { key: "panama", name: "Panama" },
    { key: "poland", name: "Poland" },
    { key: "portugal", name: "Portugal" },
    { key: "romania", name: "Romania" },
    { key: "spain", name: "Spain" },
    { key: "switzerland", name: "Switzerland" },
  ],
};

const es: TeamMapCopy = {
  eyebrow: "Dónde hemos trabajado",
  title: "Transacciones en 11 países.",
  body: "Antes de Lealia, nuestros socios lideraron más de 50 transacciones, con más de 400 M€ transaccionados, en 11 países de Europa y América.",
  mapLabel: "Países donde nuestros socios han liderado transacciones",
  hq: "Lisboa · sede central",
  countries: [
    { key: "germany", name: "Alemania" },
    { key: "spain", name: "España" },
    { key: "ireland", name: "Irlanda" },
    { key: "italy", name: "Italia" },
    { key: "lithuania", name: "Lituania" },
    { key: "panama", name: "Panamá" },
    { key: "netherlands", name: "Países Bajos" },
    { key: "poland", name: "Polonia" },
    { key: "portugal", name: "Portugal" },
    { key: "romania", name: "Rumanía" },
    { key: "switzerland", name: "Suiza" },
  ],
};

export const teamMapCopy: Record<Language, TeamMapCopy> = { pt, en, es };
