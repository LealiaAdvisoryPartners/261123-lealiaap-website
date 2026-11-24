/**
 * Cliques em e-mail, telefone e LinkedIn, ouvidos ao nível do documento.
 * Envia para o dataLayer sem texto do link. Os pedidos de reunião contam como
 * lead no envio do formulário (/contact), não no clique.
 */
import { pushEvent } from "./datalayer";

export function initAnalytics() {
  document.addEventListener(
    "click",
    (e) => {
      const el = (e.target as HTMLElement | null)?.closest("a, button");
      if (!el) return;
      const href = el.getAttribute("href") ?? "";
      if (href.startsWith("mailto:")) pushEvent("click_email");
      else if (href.startsWith("tel:")) pushEvent("click_phone");
      else if (href.includes("linkedin.com")) pushEvent("click_linkedin");
    },
    { capture: true },
  );
}
