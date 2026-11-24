import type { Language } from "@/lib/routing";

export type InvestorType = "private_equity" | "search_fund" | "family_office" | "strategic";
export const INVESTOR_TYPES: InvestorType[] = ["private_equity", "search_fund", "family_office", "strategic"];

/** Secção "Para investidores" da página M&A Buy-side (tipos de investidor + convite para o contacto). */
export type InvestorOriginationCopy = {
  eyebrow: string;
  /** Última palavra em itálico dourado (AccentTitle). */
  title: string;
  intro: string[];
  /** Três passos curtos, do perfil à oportunidade. */
  how: string[];
  types: Record<InvestorType, { title: string; text: string }>;
  cta: string;
};

export const investorOriginationCopy: Record<Language, InvestorOriginationCopy> = {
  pt: {
    eyebrow: "Para investidores",
    title: "Conte-nos o que procura",
    intro: [
      "Seja um fundo de private equity, um search fund, um investidor privado ou family office, ou uma empresa que quer crescer por aquisição, conte-nos o que procura: setores, dimensão, geografia e tipo de participação.",
      "Juntamos o seu perfil à nossa rede de investidores e, quando surgir uma oportunidade que se enquadre, partilhamo-la consigo.",
    ],
    how: ["Partilhe o seu perfil", "Analisamos os seus critérios", "Enviamos-lhe as oportunidades que se enquadrem"],
    types: {
      private_equity: { title: "Private equity", text: "Plataformas ou add-ons para o portefólio." },
      search_fund: { title: "Search fund", text: "A empresa certa para adquirir e gerir." },
      family_office: { title: "Investidor privado ou family office", text: "Capital próprio, com horizonte e critérios seus." },
      strategic: { title: "Comprador estratégico", text: "Crescer por aquisição, no seu setor ou num setor próximo." },
    },
    cta: "Partilhar o meu perfil",
  },
  en: {
    eyebrow: "For investors",
    title: "Tell us your investment criteria",
    intro: [
      "Whether you are a private equity fund, a search fund, a private investor or family office, or a company looking to grow through acquisitions, tell us what you are looking for: sectors, size, geography and type of stake.",
      "We add your profile to our investor network and, when an opportunity that fits comes up, we share it with you.",
    ],
    how: ["Share your profile", "We review your criteria", "We send you the opportunities that fit"],
    types: {
      private_equity: { title: "Private equity", text: "Platforms or add-ons for the portfolio." },
      search_fund: { title: "Search fund", text: "The right company to acquire and run." },
      family_office: { title: "Private investor or family office", text: "Your own capital, on your own horizon and criteria." },
      strategic: { title: "Strategic buyer", text: "Growth through acquisitions, in your sector or an adjacent one." },
    },
    cta: "Share my profile",
  },
  es: {
    eyebrow: "Para inversores",
    title: "Cuéntenos qué busca",
    intro: [
      "Tanto si es un fondo de private equity, un search fund, un inversor privado o family office, como una empresa que quiere crecer mediante adquisiciones, cuéntenos qué busca: sectores, tamaño, geografía y tipo de participación.",
      "Incorporamos su perfil a nuestra red de inversores y, cuando surja una oportunidad que encaje, la compartimos con usted.",
    ],
    how: ["Comparta su perfil", "Analizamos sus criterios", "Le enviamos las oportunidades que encajen"],
    types: {
      private_equity: { title: "Private equity", text: "Plataformas o add-ons para la cartera." },
      search_fund: { title: "Search fund", text: "La empresa adecuada para adquirir y dirigir." },
      family_office: { title: "Inversor privado o family office", text: "Capital propio, con su horizonte y sus criterios." },
      strategic: { title: "Comprador estratégico", text: "Crecer mediante adquisiciones, en su sector o en uno cercano." },
    },
    cta: "Compartir mi perfil",
  },
};
