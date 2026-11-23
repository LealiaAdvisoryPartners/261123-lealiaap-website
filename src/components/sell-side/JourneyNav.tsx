import { useState } from "react";
import { motion } from "framer-motion";
import { Check, ChevronDown, Clock } from "lucide-react";

export interface JourneyItem {
  id: string;
  label: string;
}

interface JourneyNavProps {
  items: JourneyItem[];
  /** Índice da etapa ativa; `items.length` = viagem concluída. */
  active: number;
  goTo: (id: string) => void;
  duration: string;
  listLabel: string;
}

/** Fração da linha dourada: chega ao nó ativo; completa no fim. */
const fillOf = (active: number, count: number) => Math.min(active, count - 1) / (count - 1);

/** Linha do tempo fixa à esquerda (desktop). */
export const JourneyRail = ({ items, active, goTo, duration, listLabel }: JourneyNavProps) => {
  const complete = active >= items.length;

  return (
    <aside className="hidden lg:block sticky top-28 self-start">
      <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-accent font-medium mb-8">
        <Clock className="w-3.5 h-3.5" aria-hidden />
        {duration}
      </p>
      <nav aria-label={listLabel}>
        <ol className="relative">
          <div aria-hidden className="absolute left-[15px] top-6 bottom-6 w-px bg-primary/10">
            <div
              className="absolute left-0 top-0 w-px bg-accent transition-[height] duration-700 ease-out"
              style={{ height: `${fillOf(active, items.length) * 100}%` }}
            />
          </div>
          {items.map((item, i) => {
            const done = i < active;
            const current = i === active;
            return (
              <li key={item.id} className="relative h-12">
                <button
                  type="button"
                  onClick={() => goTo(item.id)}
                  aria-current={current ? "step" : undefined}
                  className="group flex items-center gap-4 w-full h-full text-left rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <span
                    aria-hidden
                    className={`relative z-10 flex-none flex items-center justify-center w-8 h-8 rounded-full border text-xs tabular-nums transition-all duration-500 ${
                      done
                        ? "bg-accent border-accent text-accent-foreground"
                        : current
                          ? "bg-background border-accent text-accent shadow-[0_0_0_4px_hsl(var(--accent)/0.15)]"
                          : "bg-background border-primary/15 text-muted-foreground group-hover:border-accent/60"
                    }`}
                  >
                    {done ? <Check className="w-4 h-4" strokeWidth={2.5} /> : i}
                    {complete && i === items.length - 1 && (
                      <motion.span
                        initial={{ scale: 1, opacity: 0.7 }}
                        animate={{ scale: 2.4, opacity: 0 }}
                        transition={{ duration: 1.4, ease: "easeOut" }}
                        className="absolute inset-0 rounded-full border border-accent"
                      />
                    )}
                  </span>
                  <span
                    className={`text-sm leading-tight font-body transition-colors ${
                      current ? "text-primary font-medium" : done ? "text-foreground/80 font-light" : "text-muted-foreground font-light group-hover:text-foreground"
                    }`}
                  >
                    {item.label}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </nav>
    </aside>
  );
};

interface JourneyMobileBarProps extends JourneyNavProps {
  /** Texto da etapa ativa, ex.: "Etapa 2 de 6". Vazio na etapa 0. */
  stepText: (index: number) => string;
  showSteps: string;
}

/** Barra fixa no topo (telemóvel/tablet): etapa atual, progresso e lista das etapas. */
export const JourneyMobileBar = ({ items, active, goTo, listLabel, stepText, showSteps }: JourneyMobileBarProps) => {
  const [open, setOpen] = useState(false);
  const index = Math.min(active, items.length - 1);
  // "Etapa 2 de 6" = 2/6 da barra; a etapa 0 mostra só um início de barra.
  const progress = Math.max(fillOf(active, items.length), 0.03);
  const prefix = stepText(index);

  return (
    <div className="lg:hidden sticky top-20 z-30 -mx-4 sm:-mx-6">
      <div className="glass border-x-0 border-t-0 border-b border-border/60 shadow-[var(--shadow-soft)]">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="journey-mobile-list"
          className="w-full flex items-center justify-between gap-3 px-4 sm:px-6 py-3 text-left"
        >
          <span className="text-sm font-body truncate">
            {prefix && <span className="text-accent font-medium">{prefix} · </span>}
            <span className="text-primary">{items[index].label}</span>
          </span>
          <span className="sr-only">{showSteps}</span>
          <ChevronDown className={`w-4 h-4 flex-none text-muted-foreground transition-transform ${open ? "rotate-180" : ""}`} aria-hidden />
        </button>
        <div className="h-0.5 bg-primary/10" aria-hidden>
          <div className="h-full bg-accent transition-[width] duration-700 ease-out" style={{ width: `${progress * 100}%` }} />
        </div>
        <nav id="journey-mobile-list" aria-label={listLabel} hidden={!open} className="px-2 sm:px-4 py-2 bg-background/95">
          <ol>
            {items.map((item, i) => (
              <li key={item.id}>
                <button
                  type="button"
                  aria-current={i === active ? "step" : undefined}
                  onClick={() => {
                    setOpen(false);
                    goTo(item.id);
                  }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left text-sm font-body transition-colors ${
                    i === active ? "bg-accent/10 text-primary font-medium" : "text-foreground/80 hover:bg-secondary"
                  }`}
                >
                  <span
                    aria-hidden
                    className={`flex-none flex items-center justify-center w-6 h-6 rounded-full border text-[10px] tabular-nums ${
                      i < active ? "bg-accent border-accent text-accent-foreground" : "border-primary/20 text-muted-foreground"
                    }`}
                  >
                    {i < active ? <Check className="w-3 h-3" strokeWidth={2.5} /> : i}
                  </span>
                  {item.label}
                </button>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </div>
  );
};
