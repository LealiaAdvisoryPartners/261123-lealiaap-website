interface AccentTitleProps {
  text: string;
  /** Mantido por compatibilidade: o destaque em itálico dourado foi retirado do design "sharp". */
  accent?: "last" | "first" | "tail";
}

/**
 * Título sem destaque: devolve o texto tal como está. Os títulos do site são limpos, numa só
 * família e numa só cor; o elemento (h1/h2…) fica com quem chama.
 */
export const AccentTitle = ({ text }: AccentTitleProps) => <>{text}</>;
