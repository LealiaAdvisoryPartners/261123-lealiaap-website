import type { Language } from "@/lib/routing";

/** Bloco "Para investidores" da página M&A Buy-side (convite curto para o contacto). */
export type InvestorOriginationCopy = {
  eyebrow: string;
  title: string;
  text: string;
  cta: string;
};

export const investorOriginationCopy: Record<Language, InvestorOriginationCopy> = {
  pt: {
    eyebrow: "Para investidores",
    title: "Procura empresas para comprar?",
    text: "Fundos de private equity, search funds, investidores privados e compradores estratégicos: diga-nos que setores, dimensão e geografia procura. Juntamos o seu perfil à nossa rede e partilhamos as oportunidades que se enquadrem.",
    cta: "Fale connosco",
  },
  en: {
    eyebrow: "For investors",
    title: "Looking for companies to acquire?",
    text: "Private equity funds, search funds, private investors and strategic buyers: tell us which sectors, size and geography you are after. We add your profile to our network and share the opportunities that fit.",
    cta: "Get in touch",
  },
  es: {
    eyebrow: "Para inversores",
    title: "¿Busca empresas para adquirir?",
    text: "Fondos de private equity, search funds, inversores privados y compradores estratégicos: díganos qué sectores, tamaño y geografía busca. Incorporamos su perfil a nuestra red y le hacemos llegar las oportunidades que encajen.",
    cta: "Contacte con nosotros",
  },
};
