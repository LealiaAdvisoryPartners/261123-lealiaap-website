import { parseInline } from "@/components/home/textParsing";

/** Renderiza um texto com marcadores `{i:…}` / `{a:…}` como spans (serif-accent / text-accent). */
export const InlineText = ({ text }: { text: string }) => (
  <>
    {parseInline(text).map((seg, i) => (
      <span key={i} className={`${seg.italic ? "serif-accent" : ""} ${seg.gold ? "text-accent" : ""}`}>
        {seg.text}
      </span>
    ))}
  </>
);
