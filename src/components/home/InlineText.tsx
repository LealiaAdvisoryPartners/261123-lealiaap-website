import { parseInline } from "@/components/home/textParsing";

/**
 * Renderiza um texto com marcadores `{i:…}` / `{a:…}`. No design "sharp" os marcadores já não
 * dão itálico nem dourado: o texto sai limpo, só sem as chavetas.
 */
export const InlineText = ({ text }: { text: string }) => <>{parseInline(text).map((seg) => seg.text).join("")}</>;
