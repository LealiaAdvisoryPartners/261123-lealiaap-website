/**
 * Conteúdo por preencher: qualquer texto com um trecho entre [ ] (ex.: "[ano]", "[X] meses").
 *
 * - Em desenvolvimento (npm run dev) os placeholders aparecem com contorno tracejado dourado,
 *   para se ver na página o que falta.
 * - No build de produção (e no HTML pré-gerado que o Google lê) nunca aparecem: as páginas usam
 *   `showContent()` para esconder o bloco inteiro enquanto houver placeholders.
 *
 * Assim o site pode ir para produção com secções por preencher sem mostrar "[X]" a ninguém.
 * Para encontrar o que falta: `grep -rn "\[" src/translations/team-profile.ts src/translations/about-page.ts`.
 */

const PENDING = /\[[^\]]*\]/;

/** Verdadeiro se algum dos textos ainda tem placeholders. */
export const isPending = (...texts: (string | undefined)[]) => texts.some((t) => !!t && PENDING.test(t));

/** Mostrar este conteúdo? Sempre em dev; em produção só se já estiver preenchido. */
export const showContent = (...texts: (string | undefined)[]) => import.meta.env.DEV || !isPending(...texts);

export const PendingText = ({ text }: { text: string }) => {
  if (!PENDING.test(text)) return <>{text}</>;
  return (
    <>
      {text.split(/(\[[^\]]*\])/).map((part, i) =>
        part.startsWith("[") ? (
          <span
            key={i}
            className="rounded-sm border border-dashed border-accent/80 bg-accent/10 px-1 text-accent"
            data-placeholder
          >
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </>
  );
};
