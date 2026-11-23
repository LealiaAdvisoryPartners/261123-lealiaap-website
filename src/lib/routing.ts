/** Caminhos com prefixo de idioma: /pt/about, /en/services, … */

export const LANGUAGES = ["en", "pt", "es"] as const;

export type Language = (typeof LANGUAGES)[number];

/** Rótulo curto de cada idioma nos seletores (cabeçalho, visualizador do relatório). */
export const LANGUAGE_LABELS: Record<Language, string> = { en: "EN", pt: "PT", es: "ES" };

export const isLanguage = (v: unknown): v is Language =>
  typeof v === "string" && (LANGUAGES as readonly string[]).includes(v);

const segmentsOf = (pathname: string) => pathname.split("/").filter(Boolean);

/** Idioma no início do caminho, ou `null` se não existir prefixo. */
export function getLanguageFromPath(pathname: string): Language | null {
  const [first] = segmentsOf(pathname);
  return isLanguage(first) ? first : null;
}

/** "/en/about" → "/about"; caminhos sem prefixo ficam inalterados. */
export function stripLanguage(pathname: string): string {
  const segments = segmentsOf(pathname);
  if (!isLanguage(segments[0])) return pathname;
  return "/" + segments.slice(1).join("/");
}

/** Rotas servidas por app.html: o _redirects reescreve-as sem barra final. */
const APP_ONLY = new Set(["upgrade", "relatorio"]);

/**
 * buildPath("en", "/about") → "/en/about/"; buildPath("en", "/") → "/en/";
 * buildPath("en", "/services#buy-side") → "/en/services/#buy-side".
 * As páginas públicas levam sempre barra final (o Netlify serve as pastas
 * pré-geradas em /<idioma>/<página>/ e faz 301 da forma sem barra); checkout
 * e relatórios ficam sem barra, como o _redirects espera.
 */
export function buildPath(language: Language, path: string): string {
  const match = path.match(/^([^?#]*)(.*)$/);
  const [route, suffix] = [match?.[1] ?? path, match?.[2] ?? ""];
  const segments = segmentsOf(route);
  const base = `/${[language, ...segments].join("/")}`;
  const isPublicPage = segments.length <= 1 && !APP_ONLY.has(segments[0] ?? "");
  return `${base}${isPublicPage ? "/" : ""}${suffix}`;
}
