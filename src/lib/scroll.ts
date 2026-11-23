/** Altura reservada ao cabeçalho fixo ao fazer scroll até uma âncora. */
export const SCROLL_OFFSET = 100;

/**
 * Faz scroll suave até ao elemento com este id, descontando o cabeçalho fixo.
 * Só para handlers/effects (usa document/window). Devolve false se o elemento não existir.
 */
export const scrollToId = (id: string, offset = SCROLL_OFFSET): boolean => {
  const element = document.getElementById(id);
  if (!element) return false;
  const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
  window.scrollTo({ top: elementPosition - offset, behavior: "smooth" });
  return true;
};
