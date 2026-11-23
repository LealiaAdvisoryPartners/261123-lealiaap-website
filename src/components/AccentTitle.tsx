interface AccentTitleProps {
  text: string;
  /**
   * Parte destacada com `serif-accent text-accent`:
   * - "last": última palavra ("Texto normal *destaque*")
   * - "first": primeira palavra ("*Destaque* texto normal")
   * - "tail": tudo exceto a primeira palavra ("Texto *destaque restante*")
   */
  accent?: "last" | "first" | "tail";
}

/** Título com uma palavra (ou o resto) em itálico dourado; devolve só o conteúdo, o elemento fica com quem chama. */
export const AccentTitle = ({ text, accent = "last" }: AccentTitleProps) => {
  const words = text.split(" ");
  if (accent === "first") {
    return (
      <>
        <span className="serif-accent text-accent">{words[0]}</span>{" "}
        {words.slice(1).join(" ")}
      </>
    );
  }
  if (accent === "tail") {
    return (
      <>
        {words[0]}{" "}
        <span className="serif-accent text-accent">{words.slice(1).join(" ")}</span>
      </>
    );
  }
  return (
    <>
      {words.slice(0, -1).join(" ")}{" "}
      <span className="serif-accent text-accent">{words.slice(-1)}</span>
    </>
  );
};
