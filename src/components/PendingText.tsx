/**
 * Texto com placeholders: cada trecho entre [ ] aparece com contorno tracejado dourado,
 * para se ver na página o que ainda falta preencher. Sem [ ], é texto normal.
 * Antes de ir para produção: `grep -rn "\[" src/translations/team-profile.ts` e as chaves about.stats.*.
 */
export const PendingText = ({ text }: { text: string }) => {
  if (!text.includes("[")) return <>{text}</>;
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
