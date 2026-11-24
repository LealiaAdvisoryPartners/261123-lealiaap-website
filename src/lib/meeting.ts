import { supabase } from "@/integrations/supabase/client";
import type { Language } from "@/lib/routing";

export type MeetingRequest = {
  /** "AAAA-MM-DD" (validada de novo no servidor). */
  data: string;
  /** "HH:MM", hora de Lisboa. */
  hora: string;
  email: string;
  telefone: string;
  idioma: Language;
  /** Honeypot: tem de ir vazio. */
  hp: string;
};

/** Caminho da página anterior no próprio site (sem query, que pode trazer chaves de relatório). */
function paginaAnterior(): string | null {
  if (typeof document === "undefined" || !document.referrer) return null;
  try {
    const u = new URL(document.referrer);
    return u.origin === window.location.origin ? u.pathname : null;
  } catch {
    return null;
  }
}

/** Envia o pedido de reunião para a edge function "pedido-reuniao". */
export async function pedirReuniao(pedido: MeetingRequest): Promise<{ ok: boolean; error?: string }> {
  const { data, error } = await supabase.functions.invoke("pedido-reuniao", {
    body: { ...pedido, origem: paginaAnterior() },
  });
  if (error) throw error;
  return data as { ok: boolean; error?: string };
}
