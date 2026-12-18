import type { ReactNode } from "react";

export const LABEL_CLASS = "block text-xs font-medium uppercase tracking-[0.2em]";

/** Rótulo, controlo, ajuda e erro ligados por id/aria-describedby. */
export function Field({
  id,
  label,
  hint,
  error,
  children,
}: {
  id: string;
  label: ReactNode;
  hint?: string;
  error?: string;
  children: (describedBy: string | undefined) => ReactNode;
}) {
  const ids = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
  return (
    <div className="min-w-0 space-y-2">
      <label htmlFor={id} className={`${LABEL_CLASS} ${error ? "text-destructive" : "text-muted-foreground"}`}>
        {label}
      </label>
      {children(ids)}
      {hint && (
        <p id={`${id}-hint`} className="text-xs font-light text-muted-foreground">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="text-sm font-medium text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
