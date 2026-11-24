import { supabase } from "@/integrations/supabase/client";
import type { Language } from "@/lib/routing";
import type { InvestorGeography, InvestorSector, InvestorSize, InvestorStake, InvestorType } from "@core/investor-profile";

export type InvestorRegistration = {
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
  idioma: Language;
  /** Honeypot: tem de ir vazio. */
  hp: string;
};

/** Caminho da página atual (sem query, que pode trazer parâmetros de campanha). */
function paginaAtual(): string | null {
  if (typeof window === "undefined") return null;
  return window.location.pathname || null;
}

/** Envia o perfil de investidor para a edge function "registo-investidor" (validado de novo no servidor). */
export async function registarInvestidor(registo: InvestorRegistration): Promise<{ ok: boolean; error?: string }> {
  const { data, error } = await supabase.functions.invoke("registo-investidor", {
    body: { ...registo, origem: paginaAtual() },
  });
  if (error) throw error;
  return data as { ok: boolean; error?: string };
}
