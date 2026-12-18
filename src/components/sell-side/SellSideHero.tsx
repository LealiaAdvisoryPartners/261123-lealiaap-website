import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowRight, Clock } from "lucide-react";
import { SplitText } from "@/components/motion/SplitText";
import { Magnetic } from "@/components/motion/MagneticButton";
import { FloatingOrb } from "@/components/PageHero";
import type { SellSideCopy } from "@/translations/sell-side";
import { StatFigure } from "./StatFigure";

const EASE = [0.16, 1, 0.3, 1] as const;

interface SellSideHeroProps {
  copy: SellSideCopy;
  valuationPath: string;
  meetingPath: string;
  /** Etapas da viagem (antes de decidir + 6 etapas), para a pré-visualização à direita. */
  journey: { id: string; label: string }[];
  goTo: (id: string) => void;
}

/** Abertura: título, CTAs, faixa de números e "Onde está hoje?". */
export const SellSideHero = ({ copy, valuationPath, meetingPath, journey, goTo }: SellSideHeroProps) => {
  const { hero, stats, chooser, journey: j } = copy;

  return (
    <>
      <section className="relative overflow-hidden grain" style={{ background: "var(--gradient-hero)" }}>
        <FloatingOrb className="-top-32 -right-32 w-[520px] h-[520px]" alpha="0.18" />
        <FloatingOrb className="-bottom-48 -left-32 w-[420px] h-[420px]" color="primary" alpha="0.08" animationDelay="3s" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 md:pt-32 pb-16 md:pb-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE }}
              className="lg:col-span-7"
            >
              <span className="eyebrow mb-8">{hero.eyebrow}</span>
              <SplitText
                as="h1"
                className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-heading text-primary tracking-tight leading-[1.08] mt-6 mb-8"
                highlightLast={hero.highlightLast}
              >
                {hero.title}
              </SplitText>
              <p className="text-lg md:text-xl text-muted-foreground font-body font-light leading-relaxed max-w-2xl">
                {hero.intro}
              </p>

              <div className="mt-10 flex flex-col sm:flex-row sm:items-center gap-4">
                <Magnetic>
                  <Link to={valuationPath} className="btn-gold group">
                    {hero.ctaValuation}
                    <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Magnetic>
                <Link to={meetingPath} className="btn-outline group">
                  {hero.ctaPartner}
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </motion.div>

            {/* Linha do tempo ainda "vazia": pré-visualização clicável da viagem */}
            <motion.nav
              aria-label={j.listLabel}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.3, ease: EASE }}
              className="hidden lg:block lg:col-span-5"
            >
              <div className="glass rounded-3xl p-8 shadow-[var(--shadow-elegant)]">
                <p className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-muted-foreground mb-6">
                  <Clock className="w-3.5 h-3.5 text-accent" aria-hidden />
                  {j.duration}
                </p>
                <ol className="relative">
                  <div aria-hidden className="absolute left-[11px] top-5 bottom-5 w-px bg-primary/10">
                    <motion.div
                      initial={{ scaleY: 0 }}
                      animate={{ scaleY: 1 }}
                      transition={{ duration: 1.6, delay: 0.9, ease: EASE }}
                      className="absolute left-0 top-0 w-px h-[16.6%] bg-accent origin-top"
                    />
                  </div>
                  {journey.map((item, i) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => goTo(item.id)}
                        className="group relative flex items-center gap-4 w-full h-10 text-left"
                      >
                        <span
                          aria-hidden
                          className={`relative z-10 flex items-center justify-center w-6 h-6 rounded-full border text-[10px] tabular-nums transition-colors ${
                            i === 0
                              ? "border-accent bg-accent text-accent-foreground"
                              : "border-primary/15 bg-background text-muted-foreground group-hover:border-accent"
                          }`}
                        >
                          {i}
                        </span>
                        <span className="text-sm font-body font-light text-foreground/80 group-hover:text-accent transition-colors">
                          {item.label}
                        </span>
                      </button>
                    </li>
                  ))}
                </ol>
              </div>
            </motion.nav>
          </div>

          {/* Faixa de números */}
          <motion.dl
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5, ease: EASE }}
            className="mt-16 md:mt-20 grid grid-cols-1 md:grid-cols-3 border-y border-primary/10 divide-y md:divide-y-0 md:divide-x divide-primary/10"
          >
            {stats.map((stat, i) => (
              <div key={i} className="flex flex-col-reverse gap-3 py-8 md:px-8 first:md:pl-0 last:md:pr-0">
                <dt className="text-sm font-body font-light text-muted-foreground leading-relaxed max-w-xs">{stat.label}</dt>
                {/* flex-wrap: em tablet (3 colunas estreitas) os dois números do track record passam para baixo em vez de sair do ecrã */}
                <dd className="flex flex-wrap items-end gap-x-6 gap-y-5">
                  {stat.figures.map((f, k) => (
                    <span key={k} className="flex flex-col">
                      <StatFigure
                        figure={f}
                        className="font-heading font-light text-primary text-5xl md:text-[2.75rem] lg:text-[3.25rem] leading-none tracking-tight"
                      />
                      {f.caption && (
                        <span className="mt-2 text-[11px] uppercase tracking-[0.2em] text-accent font-medium">{f.caption}</span>
                      )}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </section>

      {/* Onde está hoje? */}
      <section className="relative py-16 md:py-24" aria-labelledby="sell-side-chooser">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            id="sell-side-chooser"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-3xl md:text-4xl font-heading font-light text-primary tracking-tight mb-10"
          >
            {chooser.title}
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            {chooser.options.map((opt, i) => {
              const inner = (
                <>
                  <span className="serif-accent text-accent text-2xl leading-none" aria-hidden>
                    {["a", "b", "c"][i]}.
                  </span>
                  <span className="mt-6 block text-xl md:text-2xl font-heading font-light text-primary tracking-tight leading-snug">
                    {opt.title}
                  </span>
                  <span className="mt-3 block text-sm font-body font-light text-muted-foreground leading-relaxed">{opt.text}</span>
                  <span className="mt-8 inline-flex items-center justify-center w-10 h-10 rounded-full border border-accent/40 text-accent transition-all duration-500 group-hover:bg-accent group-hover:text-accent-foreground group-hover:border-accent">
                    {i === 2 ? <ArrowRight className="w-4 h-4" aria-hidden /> : <ArrowDown className="w-4 h-4" aria-hidden />}
                  </span>
                </>
              );
              const cls =
                "group card-elegant h-full w-full flex flex-col items-start text-left p-7 md:p-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2";
              return (
                <motion.div
                  key={opt.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.08, ease: EASE }}
                >
                  {i === 2 ? (
                    <Link to={valuationPath} className={cls}>
                      {inner}
                    </Link>
                  ) : (
                    <button type="button" onClick={() => goTo(i === 0 ? "step-0" : "step-1")} className={cls}>
                      {inner}
                    </button>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
