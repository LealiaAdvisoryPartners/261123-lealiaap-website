import { forwardRef, useCallback, useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { Clock } from "lucide-react";
import { POPOVER_CLASS, TRIGGER_CLASS, useDismiss } from "./useDismiss";

const COLS = 4;

type Props = {
  id: string;
  value: string;
  options: readonly string[];
  placeholder: string;
  /** Nome acessível da lista (ex.: "Hora preferida"). */
  listLabel: string;
  invalid?: boolean;
  describedBy?: string;
  onChange: (value: string) => void;
};

/**
 * Escolha de hora compacta: botão com a hora escolhida e uma grelha de horas
 * (listbox) num painel pequeno, em vez do <select> nativo que ocupa o ecrã.
 */
export const TimePicker = forwardRef<HTMLButtonElement, Props>(function TimePicker(
  { id, value, options, placeholder, listLabel, invalid, describedBy, onChange },
  triggerRef,
) {
  const listId = useId();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const container = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const optionRefs = useRef<(HTMLDivElement | null)[]>([]);

  const close = useCallback(() => setOpen(false), []);
  useDismiss(open, container, close);

  useEffect(() => {
    if (!open) return;
    const el = optionRefs.current[active];
    el?.focus({ preventScroll: true });
    el?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  const openList = () => {
    const i = options.indexOf(value);
    setActive(i >= 0 ? i : 0);
    setOpen(true);
  };

  const choose = (i: number) => {
    onChange(options[i]);
    setOpen(false);
    trigger.current?.focus();
  };

  const onTriggerKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      openList();
    }
  };

  const onListKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const last = options.length - 1;
    const moves: Record<string, number> = {
      ArrowRight: active + 1,
      ArrowLeft: active - 1,
      ArrowDown: active + COLS,
      ArrowUp: active - COLS,
      Home: 0,
      End: last,
    };
    if (e.key in moves) {
      e.preventDefault();
      setActive(Math.min(last, Math.max(0, moves[e.key])));
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      choose(active);
    } else if (e.key === "Escape") {
      e.preventDefault();
      setOpen(false);
      trigger.current?.focus();
    }
    // Tab: o foco sai do painel e useDismiss fecha-o.
  };

  return (
    <div ref={container} className="relative min-w-0">
      <button
        id={id}
        ref={(el) => {
          trigger.current = el;
          if (typeof triggerRef === "function") triggerRef(el);
          else if (triggerRef) triggerRef.current = el;
        }}
        type="button"
        className={TRIGGER_CLASS}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-invalid={invalid}
        aria-describedby={describedBy}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onTriggerKey}
      >
        <span className={value ? "text-foreground" : "text-muted-foreground"}>{value || placeholder}</span>
        <Clock aria-hidden className="h-4 w-4 shrink-0 text-accent" />
      </button>

      {open && (
        <div
          id={listId}
          role="listbox"
          aria-label={listLabel}
          onKeyDown={onListKey}
          className={`${POPOVER_CLASS} left-0 right-0 max-h-72 overflow-y-auto overscroll-contain sm:left-auto sm:w-64`}
        >
          <div className="grid grid-cols-4 gap-1.5">
            {options.map((h, i) => {
              const selected = h === value;
              return (
                <div
                  key={h}
                  ref={(el) => {
                    optionRefs.current[i] = el;
                  }}
                  role="option"
                  aria-selected={selected}
                  tabIndex={i === active ? 0 : -1}
                  onClick={() => choose(i)}
                  className={`cursor-pointer select-none rounded-lg px-1 py-2 text-center text-sm tabular-nums outline-none transition-colors focus-visible:ring-2 focus-visible:ring-accent ${
                    selected
                      ? "bg-accent font-medium text-accent-foreground"
                      : "text-foreground hover:bg-accent/15 focus-visible:bg-accent/15"
                  }`}
                >
                  {h}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
});
