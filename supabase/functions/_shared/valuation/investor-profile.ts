// Perfil de investidor (secção "Para investidores" da página M&A Buy-side), partilhado
// pelo browser (@core/investor-profile) e pela edge function registo-investidor
// (fonte de verdade). Sem dependências além de meeting-slots: corre em Deno, Node e no browser.
import { isMeetingEmail, isMeetingPhone } from "./meeting-slots.ts";

export const INVESTOR_TYPES = ["private_equity", "search_fund", "family_office", "strategic"] as const;
export type InvestorType = (typeof INVESTOR_TYPES)[number];

export const INVESTOR_SECTORS = [
  "industria",
  "distribuicao",
  "servicos",
  "saude",
  "tecnologia",
  "alimentar",
  "construcao",
  "turismo",
  "energia",
  "logistica",
  "generalista",
  "outro",
] as const;
export type InvestorSector = (typeof INVESTOR_SECTORS)[number];

/** Intervalos de EBITDA da empresa-alvo (escolha do investidor, várias possíveis). */
export const INVESTOR_SIZES = ["lt1", "1to3", "3to10", "gt10"] as const;
export type InvestorSize = (typeof INVESTOR_SIZES)[number];

export const INVESTOR_GEOGRAPHIES = ["pt", "es", "iberia", "other"] as const;
export type InvestorGeography = (typeof INVESTOR_GEOGRAPHIES)[number];

export const INVESTOR_STAKES = ["majority", "minority", "both"] as const;
export type InvestorStake = (typeof INVESTOR_STAKES)[number];

export const INVESTOR_LIMITS = {
  nameMin: 2,
  nameMax: 120,
  companyMax: 160,
  sectorOtherMax: 120,
  contextMax: 2000,
} as const;

/** Perfil já validado e normalizado (o que segue para o e-mail interno). */
export type InvestorProfile = {
  tipo: InvestorType;
  nome: string;
  entidade: string;
  email: string;
  telefone: string;
  setores: InvestorSector[];
  setorOutro: string;
  dimensoes: InvestorSize[];
  geografia: InvestorGeography | "";
  participacao: InvestorStake | "";
  contexto: string;
};

const ehDe =
  <T extends string>(lista: readonly T[]) =>
  (v: unknown): v is T =>
    typeof v === "string" && (lista as readonly string[]).includes(v);

export const isInvestorType = ehDe(INVESTOR_TYPES);
export const isInvestorSector = ehDe(INVESTOR_SECTORS);
export const isInvestorSize = ehDe(INVESTOR_SIZES);
export const isInvestorGeography = ehDe(INVESTOR_GEOGRAPHIES);
export const isInvestorStake = ehDe(INVESTOR_STAKES);

export const isInvestorEmail = isMeetingEmail;
/** Telefone opcional: vazio ou um número válido. */
export const isInvestorPhone = (v: unknown): boolean => v === "" || isMeetingPhone(v);
export const isInvestorName = (v: unknown): boolean =>
  typeof v === "string" && v.trim().length >= INVESTOR_LIMITS.nameMin && v.trim().length <= INVESTOR_LIMITS.nameMax;

export type InvestorProfileError =
  | "type_invalid"
  | "name_invalid"
  | "company_invalid"
  | "email_invalid"
  | "phone_invalid"
  | "sectors_invalid"
  | "sector_other_invalid"
  | "sizes_invalid"
  | "geography_invalid"
  | "stake_invalid"
  | "context_invalid";

const texto = (v: unknown) => (typeof v === "string" ? v.trim() : "");

/** Lista de valores permitidos, sem repetidos e pela ordem canónica; null se trouxer algo fora da lista. */
function listaValida<T extends string>(v: unknown, permitidos: readonly T[]): T[] | null {
  if (v === undefined || v === null) return [];
  if (!Array.isArray(v) || v.length > permitidos.length * 2) return null;
  if (!v.every((x) => typeof x === "string" && (permitidos as readonly string[]).includes(x))) return null;
  return permitidos.filter((p) => v.includes(p));
}

/** Valida e normaliza o perfil recebido; mesmas regras no browser e no servidor. */
export function validateInvestorProfile(
  input: Record<string, unknown>,
): { ok: true; value: InvestorProfile } | { ok: false; error: InvestorProfileError } {
  const tipo = input.tipo;
  if (!isInvestorType(tipo)) return { ok: false, error: "type_invalid" };

  const nome = texto(input.nome).replace(/\s+/g, " ");
  if (!isInvestorName(nome)) return { ok: false, error: "name_invalid" };

  const entidade = texto(input.entidade).replace(/\s+/g, " ");
  if (entidade.length > INVESTOR_LIMITS.companyMax) return { ok: false, error: "company_invalid" };

  const email = texto(input.email);
  if (!isInvestorEmail(email)) return { ok: false, error: "email_invalid" };

  const telefone = texto(input.telefone).replace(/\s+/g, " ");
  if (!isInvestorPhone(telefone)) return { ok: false, error: "phone_invalid" };

  const setores = listaValida(input.setores, INVESTOR_SECTORS);
  if (!setores) return { ok: false, error: "sectors_invalid" };
  const setorOutro = setores.includes("outro") ? texto(input.setorOutro).replace(/\s+/g, " ") : "";
  if (setorOutro.length > INVESTOR_LIMITS.sectorOtherMax) return { ok: false, error: "sector_other_invalid" };

  const dimensoes = listaValida(input.dimensoes, INVESTOR_SIZES);
  if (!dimensoes) return { ok: false, error: "sizes_invalid" };

  const geografia = input.geografia ?? "";
  if (geografia !== "" && !isInvestorGeography(geografia)) return { ok: false, error: "geography_invalid" };

  const participacao = input.participacao ?? "";
  if (participacao !== "" && !isInvestorStake(participacao)) return { ok: false, error: "stake_invalid" };

  const contexto = texto(input.contexto);
  if (contexto.length > INVESTOR_LIMITS.contextMax) return { ok: false, error: "context_invalid" };

  return {
    ok: true,
    value: {
      tipo,
      nome,
      entidade,
      email,
      telefone,
      setores,
      setorOutro,
      dimensoes,
      geografia: geografia as InvestorGeography | "",
      participacao: participacao as InvestorStake | "",
      contexto,
    },
  };
}

/** Rótulos em PT para o e-mail interno (a equipa lê sempre em português). */
export const INVESTOR_LABELS_PT = {
  tipo: {
    private_equity: "Private equity",
    search_fund: "Search fund",
    family_office: "Investidor privado ou family office",
    strategic: "Comprador estratégico",
  } satisfies Record<InvestorType, string>,
  setores: {
    industria: "Indústria",
    distribuicao: "Distribuição e retalho",
    servicos: "Serviços a empresas",
    saude: "Saúde",
    tecnologia: "Tecnologia e software",
    alimentar: "Alimentar e bebidas",
    construcao: "Construção e materiais",
    turismo: "Turismo e hotelaria",
    energia: "Energia e ambiente",
    logistica: "Logística e transportes",
    generalista: "Generalista",
    outro: "Outro",
  } satisfies Record<InvestorSector, string>,
  dimensoes: {
    lt1: "< 1 M€",
    "1to3": "1–3 M€",
    "3to10": "3–10 M€",
    gt10: "> 10 M€",
  } satisfies Record<InvestorSize, string>,
  geografia: {
    pt: "Portugal",
    es: "Espanha",
    iberia: "Península Ibérica",
    other: "Outra",
  } satisfies Record<InvestorGeography, string>,
  participacao: {
    majority: "Maioria",
    minority: "Minoria",
    both: "Maioria ou minoria",
  } satisfies Record<InvestorStake, string>,
};
