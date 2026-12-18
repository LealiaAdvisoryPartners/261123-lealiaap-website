import { forwardRef, useCallback, useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";
import {
  addDays,
  formatMeetingDate,
  isSelectableMeetingDate,
  type MeetingDateBounds,
} from "@core/meeting-slots";
import { POPOVER_CLASS, TRIGGER_CLASS, useDismiss } from "./useDismiss";

// Datas "AAAA-MM-DD" tratadas como dias UTC ao meio-dia (sem saltos de fuso).
const toDate = (iso: string) => new Date(`${iso}T12:00:00Z`);
const monthStart = (iso: string) => `${iso.slice(0, 7)}-01`;
const daysInMonth = (iso: string) => {
  const d = toDate(monthStart(iso));
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate();
};
const monthEnd = (iso: string) => addDays(monthStart(iso), daysInMonth(iso) - 1);
/** Mesmo dia noutro mês (limitado ao fim desse mês). */
function addMonths(iso: string, n: number): string {
  const d = toDate(iso);
  const first = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + n, 1, 12)).toISOString().slice(0, 10);
  return addDays(first, Math.min(d.getUTCDate(), daysInMonth(first)) - 1);
}
/** 0 = segunda … 6 = domingo. */
const weekdayMon = (iso: string) => (toDate(iso).getUTCDay() + 6) % 7;
const clamp = (iso: string, min: string, max: string) => (iso < min ? min : iso > max ? max : iso);
const capitalise = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const noDot = (s: string) => s.replace(/\.$/, "");

/** "qui, 26 nov 2026" no idioma da página. */
function formatShortDate(iso: string, locale: string): string {
  // Cada parte à parte: em pt-PT, o formato combinado passa o mês a número ("27/11/2026").
  const d = toDate(iso);
  const part = (opts: Intl.DateTimeFormatOptions) => noDot(new Intl.DateTimeFormat(locale, { timeZone: "UTC", ...opts }).format(d));
  // pt-PT abrevia o dia da semana como "sexta": fica com 3 letras ("sex", "Fri", "vie").
  return `${part({ weekday: "short" }).slice(0, 3)}, ${d.getUTCDate()} ${part({ month: "short" })} ${d.getUTCFullYear()}`;
}

type Copy = { placeholder: string; prevMonth: string; nextMonth: string; today: string; unavailable: string };

type Props = {
  id: string;
  value: string;
  /** null até o componente montar: o HTML pré-gerado não fixa datas. */
  bounds: MeetingDateBounds | null;
  today: string | null;
  locale: string;
  copy: Copy;
  invalid?: boolean;
  describedBy?: string;
  onChange: (iso: string) => void;
};

/**
 * Calendário da marca: só deixa escolher dias que o servidor aceita
 * (isSelectableMeetingDate); fins de semana, feriados fixos e dias fora da
 * janela ficam a cinzento. Teclado: setas, Home/End, PageUp/PageDown, Enter, Escape.
 */
export const DatePicker = forwardRef<HTMLButtonElement, Props>(function DatePicker(
  { id, value, bounds, today, locale, copy, invalid, describedBy, onChange },
  triggerRef,
) {
  const dialogId = useId();
  const titleId = useId();
  const [open, setOpen] = useState(false);
  const [focus, setFocus] = useState("");
  const container = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const grid = useRef<HTMLTableElement>(null);
  /** Só a navegação por teclado (e a abertura) move o foco para o dia. */
  const moveFocus = useRef(false);

  const close = useCallback(() => setOpen(false), []);
  useDismiss(open, container, close);

  const range = bounds ? { min: monthStart(bounds.min), max: monthEnd(bounds.max) } : null;

  useEffect(() => {
    if (!open || !moveFocus.current) return;
    moveFocus.current = false;
    grid.current?.querySelector<HTMLButtonElement>(`[data-iso="${focus}"]`)?.focus();
  }, [open, focus]);

  const weekdays = useMemo(() => {
    const short = new Intl.DateTimeFormat(locale, { timeZone: "UTC", weekday: "short" });
    const long = new Intl.DateTimeFormat(locale, { timeZone: "UTC", weekday: "long" });
    // 2024-01-01 foi uma segunda-feira.
    return Array.from({ length: 7 }, (_, i) => {
      const d = toDate(addDays("2024-01-01", i));
      return { short: capitalise(noDot(short.format(d))).slice(0, 3), long: long.format(d) };
    });
  }, [locale]);

  const openCalendar = () => {
    if (!bounds) return;
    setFocus(value && range && value >= range.min && value <= range.max ? value : bounds.min);
    moveFocus.current = true;
    setOpen(true);
  };

  const closeAndReturn = () => {
    setOpen(false);
    trigger.current?.focus();
  };

  const select = (iso: string) => {
    if (!bounds || !isSelectableMeetingDate(iso, bounds)) return;
    onChange(iso);
    closeAndReturn();
  };

  const go = (iso: string, keyboard: boolean) => {
    if (!range) return;
    moveFocus.current = keyboard;
    setFocus(clamp(iso, range.min, range.max));
  };

  const onGridKey = (e: KeyboardEvent<HTMLTableElement>) => {
    const moves: Record<string, () => string> = {
      ArrowLeft: () => addDays(focus, -1),
      ArrowRight: () => addDays(focus, 1),
      ArrowUp: () => addDays(focus, -7),
      ArrowDown: () => addDays(focus, 7),
      Home: () => addDays(focus, -weekdayMon(focus)),
      End: () => addDays(focus, 6 - weekdayMon(focus)),
      PageUp: () => addMonths(focus, -1),
      PageDown: () => addMonths(focus, 1),
    };
    const move = moves[e.key];
    if (move) {
      e.preventDefault();
      go(move(), true);
    }
  };

  const onPanelKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Escape") {
      e.preventDefault();
      closeAndReturn();
    }
  };

  const onTriggerKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      openCalendar();
    }
  };

  // Semanas do mês em foco (segunda primeiro), com células vazias antes e depois.
  const weeks = useMemo(() => {
    if (!focus) return [];
    const first = monthStart(focus);
    const cells: (string | null)[] = Array.from({ length: weekdayMon(first) }, () => null);
    for (let i = 0; i < daysInMonth(first); i++) cells.push(addDays(first, i));
    while (cells.length % 7) cells.push(null);
    return Array.from({ length: cells.length / 7 }, (_, w) => cells.slice(w * 7, w * 7 + 7));
  }, [focus]);

  const monthTitle = focus
    ? capitalise(new Intl.DateTimeFormat(locale, { timeZone: "UTC", month: "long", year: "numeric" }).format(toDate(focus)))
    : "";
  const canPrev = !!range && !!focus && monthStart(focus) > range.min;
  const canNext = !!range && !!focus && monthEnd(focus) < range.max;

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
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={open ? dialogId : undefined}
        aria-invalid={invalid}
        aria-describedby={describedBy}
        onClick={() => (open ? setOpen(false) : openCalendar())}
        onKeyDown={onTriggerKey}
      >
        <span className={`truncate ${value ? "text-foreground" : "text-muted-foreground"}`}>
          {value ? formatShortDate(value, locale) : copy.placeholder}
        </span>
        <CalendarDays aria-hidden className="h-4 w-4 shrink-0 text-accent" />
      </button>

      {open && bounds && (
        <div
          id={dialogId}
          role="dialog"
          aria-modal="false"
          aria-labelledby={titleId}
          onKeyDown={onPanelKey}
          className={`${POPOVER_CLASS} left-0 right-0 sm:right-auto sm:w-80`}
        >
          <div className="mb-2 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => go(addMonths(focus, -1), false)}
              disabled={!canPrev}
              aria-label={copy.prevMonth}
              className="grid h-8 w-8 place-items-center rounded-full text-primary transition-colors hover:bg-accent/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:pointer-events-none disabled:opacity-30"
            >
              <ChevronLeft aria-hidden className="h-4 w-4" />
            </button>
            <p id={titleId} aria-live="polite" className="font-heading text-sm font-medium text-primary">
              {monthTitle}
            </p>
            <button
              type="button"
              onClick={() => go(addMonths(focus, 1), false)}
              disabled={!canNext}
              aria-label={copy.nextMonth}
              className="grid h-8 w-8 place-items-center rounded-full text-primary transition-colors hover:bg-accent/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:pointer-events-none disabled:opacity-30"
            >
              <ChevronRight aria-hidden className="h-4 w-4" />
            </button>
          </div>

          <table ref={grid} role="grid" aria-labelledby={titleId} onKeyDown={onGridKey} className="w-full border-collapse">
            <thead>
              <tr>
                {weekdays.map((w) => (
                  <th
                    key={w.long}
                    scope="col"
                    abbr={w.long}
                    className="pb-1 text-center text-[0.6875rem] font-medium uppercase tracking-wide text-muted-foreground"
                  >
                    {w.short}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {weeks.map((week, w) => (
                <tr key={w}>
                  {week.map((iso, d) =>
                    iso ? (
                      <DayCell
                        key={iso}
                        iso={iso}
                        locale={locale}
                        copy={copy}
                        selectable={isSelectableMeetingDate(iso, bounds)}
                        selected={iso === value}
                        isToday={iso === today}
                        focused={iso === focus}
                        onSelect={select}
                        onFocusDay={(day) => go(day, false)}
                      />
                    ) : (
                      <td key={`e${d}`} role="gridcell" />
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
});

function DayCell({
  iso,
  locale,
  copy,
  selectable,
  selected,
  isToday,
  focused,
  onSelect,
  onFocusDay,
}: {
  iso: string;
  locale: string;
  copy: Copy;
  selectable: boolean;
  selected: boolean;
  isToday: boolean;
  focused: boolean;
  onSelect: (iso: string) => void;
  onFocusDay: (iso: string) => void;
}) {
  const label = [formatMeetingDate(iso, locale), isToday && copy.today, !selectable && copy.unavailable]
    .filter(Boolean)
    .join(", ");
  const tone = selected
    ? "bg-accent font-semibold text-accent-foreground"
    : selectable
      ? "text-foreground hover:bg-accent/15"
      : "cursor-not-allowed text-muted-foreground/45";
  return (
    <td role="gridcell" aria-selected={selected} className="p-0.5 text-center">
      <button
        type="button"
        data-iso={iso}
        tabIndex={focused ? 0 : -1}
        aria-label={label}
        aria-disabled={!selectable || undefined}
        aria-current={isToday ? "date" : undefined}
        onClick={() => onSelect(iso)}
        onFocus={() => !focused && onFocusDay(iso)}
        className={`relative mx-auto grid h-8 w-8 place-items-center sm:h-9 sm:w-9 rounded-full text-sm tabular-nums outline-none transition-colors focus-visible:ring-2 focus-visible:ring-accent ${tone}`}
      >
        {Number(iso.slice(8))}
        {isToday && !selected && (
          <span aria-hidden className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-accent" />
        )}
      </button>
    </td>
  );
}
