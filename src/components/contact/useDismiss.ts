import { useEffect, type RefObject } from "react";

/** Fecha um popover com clique/toque fora do contentor ou quando o foco sai dele. */
export function useDismiss(open: boolean, container: RefObject<HTMLElement>, close: () => void) {
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!container.current?.contains(e.target as Node)) close();
    };
    const onFocusIn = (e: FocusEvent) => {
      if (!container.current?.contains(e.target as Node)) close();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("focusin", onFocusIn);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("focusin", onFocusIn);
    };
  }, [open, container, close]);
}

/** Classes comuns do painel flutuante (animação só sem "reduzir movimento"). */
export const POPOVER_CLASS =
  "absolute top-full z-40 mt-2 rounded-2xl border border-border/70 bg-card p-3 shadow-[var(--shadow-elegant)] motion-safe:animate-in motion-safe:fade-in-0 motion-safe:zoom-in-95 motion-safe:duration-150";

/** Botão que abre o popover: mesmo aspeto que os campos de texto. */
export const TRIGGER_CLASS =
  "field-input flex min-w-0 items-center justify-between gap-3 text-left focus-visible:border-accent focus-visible:shadow-[0_0_0_3px_hsl(var(--accent)/0.15)]";
