// Cliente Supabase com a service role e leitura de leads pela referência pública.
import { createClient, type SupabaseClient } from "npm:@supabase/supabase-js@2";

/** Cliente com privilégios de service role (só no servidor). */
export function adminClient(): SupabaseClient {
  return createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
}

/** Token público (uuid) do relatório. */
export const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
/** Slug legível do relatório. */
const SLUG = /^[a-z0-9-]{3,60}$/;

/** `true` se `ref` tem a forma de um token público ou de um slug. */
export const refValida = (ref: string): boolean => !!ref && (UUID.test(ref) || SLUG.test(ref));

/** Lê o lead (todas as colunas) pelo token público ou pelo slug do relatório. */
export function lerLeadPorRef(admin: SupabaseClient, ref: string) {
  const coluna = UUID.test(ref) ? "relatorio_token" : "relatorio_slug";
  return admin.from("leads").select("*").eq(coluna, ref).maybeSingle();
}
