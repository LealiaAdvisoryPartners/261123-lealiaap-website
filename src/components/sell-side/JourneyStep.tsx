import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Check } from "lucide-react";

const EASE = [0.16, 1, 0.3, 1] as const;

interface JourneyStepProps {
  id: string;
  index: number;
  /** "Etapa 1" ou, na etapa 0, "Antes de decidir". */
  eyebrow: string;
  title: string;
  children: ReactNode;
  receivesLabel?: string;
  receives?: string[];
  /** Conteúdo depois de "O que recebe" (ex.: nota sobre melhoria de performance). */
  after?: ReactNode;
  next: { word: string; label: string; id: string };
  goTo: (id: string) => void;
}

/** Bloco de uma etapa: número grande, título, texto, "O que recebe" e "Próximo passo". */
export const JourneyStep = ({ id, index, eyebrow, title, children, receivesLabel, receives, after, next, goTo }: JourneyStepProps) => (
  <section id={id} aria-labelledby={`${id}-title`} className="relative py-16 md:py-24 border-t border-primary/10">
    <div className="md:grid md:grid-cols-[7.5rem_minmax(0,1fr)] md:gap-x-4">
      <motion.span
        aria-hidden
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 1, ease: EASE }}
        className="block serif-accent text-accent leading-[0.85] text-6xl md:text-8xl select-none tabular-nums mb-5 md:mb-0"
      >
        {String(index).padStart(2, "0")}
      </motion.span>

      <div>
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, delay: 0.05, ease: EASE }}
        >
          <span className="block text-[11px] uppercase tracking-[0.25em] text-accent font-medium mb-3 md:pt-2">{eyebrow}</span>
          <h3 id={`${id}-title`} className="text-2xl md:text-4xl font-heading font-light text-primary tracking-tight leading-tight max-w-3xl">
            {title}
          </h3>
          <div className="mt-8 space-y-5 text-base md:text-lg text-muted-foreground font-body font-light leading-relaxed max-w-3xl">
            {children}
          </div>
        </motion.div>

        {receives && receivesLabel && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
            className="mt-10 rounded-2xl border border-primary/10 bg-card/70 p-5 md:p-6"
          >
            <p className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground mb-4">{receivesLabel}</p>
            <ul className="flex flex-wrap gap-2">
              {receives.map((r) => (
                <li
                  key={r}
                  className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-background px-3.5 py-1.5 text-sm font-body text-foreground"
                >
                  <Check className="w-3.5 h-3.5 text-accent flex-none" aria-hidden strokeWidth={2.5} />
                  {r}
                </li>
              ))}
            </ul>
          </motion.div>
        )}

        {after}

        <button
          type="button"
          onClick={() => goTo(next.id)}
          className="group mt-10 inline-flex items-center gap-3 rounded-full border border-accent/50 bg-accent/5 hover:bg-accent/10 hover:border-accent pl-5 pr-1.5 py-1.5 text-sm font-body text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
        >
          <span>
            <span className="text-muted-foreground">{next.word}: </span>
            <span className="text-primary font-medium">{next.label}</span>
          </span>
          <span className="flex-none flex items-center justify-center w-9 h-9 rounded-full bg-accent text-accent-foreground">
            <ArrowDown className="w-4 h-4 transition-transform duration-500 group-hover:translate-y-0.5" aria-hidden />
          </span>
        </button>
      </div>
    </div>
  </section>
);
