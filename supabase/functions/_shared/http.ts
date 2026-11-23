// Entrada HTTP comum às edge functions: preflight CORS, método e leitura do corpo JSON.
import { corsHeaders, json } from "./valuation/cors.ts";

/**
 * Responde ao preflight CORS (OPTIONS) e recusa métodos que não sejam POST.
 * Devolve `null` quando o pedido deve seguir.
 */
export function preflight(
  req: Request,
  naoPermitido: Response = json({ ok: false, error: "Method not allowed" }, 405),
): Response | null {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });
  if (req.method !== "POST") return naoPermitido;
  return null;
}

/** Lê o corpo JSON do pedido; se não for JSON válido devolve a resposta `invalido`. */
export async function lerCorpo<T = Record<string, unknown>>(req: Request, invalido: Response): Promise<T | Response> {
  try {
    return (await req.json()) as T;
  } catch {
    return invalido;
  }
}
