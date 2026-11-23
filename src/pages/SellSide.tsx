import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, ChevronDown, Check, TrendingUp } from "lucide-react";
import SEOHead, { HREFLANG, ORG_ID, WEBSITE_ID } from "@/components/SEOHead";
import { AccentTitle } from "@/components/AccentTitle";
import { FloatingOrb } from "@/components/PageHero";
import { Magnetic } from "@/components/motion/MagneticButton";
import { SellSideHero } from "@/components/sell-side/SellSideHero";
import { JourneyMobileBar, JourneyRail } from "@/components/sell-side/JourneyNav";
import { JourneyStep } from "@/components/sell-side/JourneyStep";
import { ExampleProject } from "@/components/sell-side/ExampleProject";
import { StatFigure } from "@/components/sell-side/StatFigure";
import { useLanguage } from "@/contexts/LanguageContext";
import { buildPath } from "@/lib/routing";
import { calendlyLinkProps } from "@/lib/calendly";
import { scrollToId } from "@/lib/scroll";
import { sellSideCopy } from "@/translations/sell-side";

const EASE = [0.16, 1, 0.3, 1] as const;

/** Âncoras: etapa 0 ("Antes de decidir") + 6 etapas. */
const STEP_IDS = ["step-0", "step-1", "step-2", "step-3", "step-4", "step-5", "step-6"];
const JOURNEY_END_ID = "journey-end";
const FEES_ID = "sell-side-fees";

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.8, ease: EASE },
};

const SellSide = () => {
  const { language } = useLanguage();
  const copy = sellSideCopy[language];
  const { journey, before, steps, fees, partners, faq, final } = copy;
  const valuationPath = `${buildPath(language, "/valuation")}/`;
  const teamPath = `${buildPath(language, "/team")}/`;

  /** 0–6: etapa ativa; 7: viagem concluída (fim da etapa 6). */
  const [active, setActive] = useState(0);

  const items = useMemo(
    () => [{ id: STEP_IDS[0], label: before.short }, ...steps.map((s, i) => ({ id: STEP_IDS[i + 1], label: s.short }))],
    [before.short, steps],
  );

  // Etapa ativa = a que atravessa uma faixa a meio do ecrã.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const id = entry.target.id;
          setActive(id === JOURNEY_END_ID ? STEP_IDS.length : STEP_IDS.indexOf(id));
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const id of [...STEP_IDS, JOURNEY_END_ID]) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  // No telemóvel desconta também a barra fixa das etapas.
  const goTo = useCallback((id: string) => {
    scrollToId(id, window.innerWidth < 1024 ? 150 : 110);
  }, []);

  const stepText = (index: number) =>
    index === 0 ? "" : journey.stepOf.replace("{n}", String(index)).replace("{total}", String(steps.length));

  const nextOf = (index: number) =>
    index < steps.length
      ? { word: journey.nextStep, label: steps[index].short, id: STEP_IDS[index + 1] }
      : { word: journey.nextStep, label: fees.eyebrow, id: FEES_ID };

  const url = `https://www.lealiaap.com/${language}/sell-side/`;
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    url,
    name: faq.title,
    inLanguage: HREFLANG[language],
    isPartOf: { "@id": WEBSITE_ID },
    publisher: { "@id": ORG_ID },
    mainEntity: faq.items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
  };

  const step2 = steps[1];
  const step4 = steps[3];

  return (
    <>
      <SEOHead slug="sell-side" />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>

      <SellSideHero copy={copy} valuationPath={valuationPath} journey={items} goTo={goTo} />

      {/* A viagem, passo a passo */}
      <section aria-labelledby="journey-title" className="relative pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...reveal} className="pt-8 pb-4 md:pb-8">
            <h2 id="journey-title" className="eyebrow">
              {journey.eyebrow}
            </h2>
          </motion.div>

          <div className="lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16">
            <JourneyRail items={items} active={active} goTo={goTo} duration={journey.duration} listLabel={journey.listLabel} />

            <div>
              <JourneyMobileBar
                items={items}
                active={active}
                goTo={goTo}
                duration={journey.duration}
                listLabel={journey.listLabel}
                stepText={stepText}
                showSteps={journey.showSteps}
              />
              <p className="lg:hidden mt-6 text-[11px] uppercase tracking-[0.25em] text-accent font-medium">{journey.duration}</p>

              {/* Etapa 0 — Antes de decidir */}
              <JourneyStep id={STEP_IDS[0]} index={0} eyebrow={before.short} title={before.title} next={nextOf(0)} goTo={goTo}>
                {before.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                <div className="pt-3">
                  <Link to={valuationPath} className="btn-primary group">
                    {before.cta}
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </JourneyStep>

              {steps.map((step, i) => {
                const n = i + 1;
                return (
                  <JourneyStep
                    key={STEP_IDS[n]}
                    id={STEP_IDS[n]}
                    index={n}
                    eyebrow={`${journey.stepWord} ${n}`}
                    title={step.title}
                    receivesLabel={journey.receives}
                    receives={step.receives}
                    next={nextOf(n)}
                    goTo={goTo}
                    after={
                      step.callout && (
                        <motion.aside
                          {...reveal}
                          className="mt-6 flex gap-4 rounded-2xl border-l-2 border-accent bg-accent/[0.07] p-5 md:p-6"
                        >
                          <TrendingUp className="w-5 h-5 text-accent flex-none mt-0.5" aria-hidden />
                          <p className="text-sm md:text-base font-body font-light text-foreground/85 leading-relaxed">{step.callout}</p>
                        </motion.aside>
                      )
                    }
                  >
                    {step.body.map((p) => (
                      <p key={p}>{p}</p>
                    ))}

                    {step.bullets && (
                      <ul className="space-y-3">
                        {step.bullets.map((b) => (
                          <li key={b.term} className="flex gap-3">
                            <span className="mt-[0.7em] w-1.5 h-1.5 rounded-full bg-accent flex-none" aria-hidden />
                            <span>
                              <strong className="font-medium text-primary">{b.term}</strong> {b.text}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {step.emphasis && <p className="text-primary font-normal">{step.emphasis}</p>}

                    {step === step2 && <ExampleProject ex={copy.example} />}

                    {step === step4 && step.statsCaption && (
                      <figure className="!mt-10">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {copy.stats.slice(0, 2).map((s, k) => (
                            <div key={k} className="gradient-border p-6 md:p-7">
                              <StatFigure
                                figure={s.figures[0]}
                                className="block font-heading font-light text-primary text-5xl md:text-6xl leading-none tracking-tight"
                              />
                              <p className="mt-3 text-sm font-light text-muted-foreground leading-relaxed">{s.label}</p>
                            </div>
                          ))}
                        </div>
                        <figcaption className="mt-4 text-sm font-light text-muted-foreground leading-relaxed">{step.statsCaption}</figcaption>
                      </figure>
                    )}
                  </JourneyStep>
                );
              })}

              {/* Fim da viagem: a linha do tempo fica completa */}
              <div id={JOURNEY_END_ID} className="flex items-center gap-4 pb-8" aria-hidden>
                <motion.span
                  initial={{ scale: 0.6, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, ease: EASE }}
                  className="flex items-center justify-center w-10 h-10 rounded-full bg-accent text-accent-foreground shadow-[var(--shadow-gold)]"
                >
                  <Check className="w-5 h-5" strokeWidth={2.5} />
                </motion.span>
                <motion.span
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.4, delay: 0.2, ease: EASE }}
                  className="h-px flex-1 bg-gradient-to-r from-accent to-transparent origin-left"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Como somos pagos */}
      <section id={FEES_ID} aria-labelledby="fees-title" className="relative py-20 md:py-28 bg-secondary/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...reveal} className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
            <div className="lg:col-span-6">
              <span className="eyebrow">{fees.eyebrow}</span>
              <h2 id="fees-title" className="mt-6 text-3xl md:text-4xl lg:text-[2.75rem] font-heading font-light text-primary tracking-tight leading-tight">
                <AccentTitle text={fees.title} />
              </h2>
            </div>
            <p className="lg:col-span-6 lg:pt-14 text-lg md:text-xl text-muted-foreground font-body font-light leading-relaxed">{fees.body}</p>
          </motion.div>
        </div>
      </section>

      {/* Quem conduz o seu processo */}
      <section aria-labelledby="partners-title" className="relative py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...reveal} className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
            <div className="lg:col-span-6">
              <span className="eyebrow">{partners.eyebrow}</span>
              <h2 id="partners-title" className="mt-6 text-3xl md:text-4xl lg:text-[2.75rem] font-heading font-light text-primary tracking-tight leading-tight">
                <AccentTitle text={partners.title} />
              </h2>
            </div>
            <div className="lg:col-span-6 lg:pt-14">
              <p className="text-lg text-muted-foreground font-body font-light leading-relaxed">{partners.body}</p>
              <dl className="mt-8 space-y-4">
                {partners.tracks.map((t) => (
                  <div key={t.sector} className="flex flex-col sm:flex-row sm:items-center gap-3 border-t border-primary/10 pt-4">
                    <dt className="sm:w-44 flex-none text-sm font-medium text-primary">{t.sector}</dt>
                    <dd className="flex flex-wrap gap-2">
                      {t.places.map((p) => (
                        <span key={p} className="rounded-full border border-accent/30 bg-background px-3 py-1 text-sm font-light text-foreground">
                          {p}
                        </span>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
              <Link
                to={teamPath}
                className="group mt-10 inline-flex items-center gap-3 text-primary font-heading font-semibold text-base tracking-wide link-underline"
              >
                {partners.cta}
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* As perguntas que mais ouvimos — <details> para as respostas ficarem no HTML pré-gerado */}
      <section aria-labelledby="faq-title" className="relative py-20 md:py-28 bg-secondary/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <motion.div {...reveal} className="lg:col-span-4">
            <span className="eyebrow">{faq.eyebrow}</span>
            <h2 id="faq-title" className="mt-6 text-3xl md:text-4xl lg:text-[2.75rem] font-heading font-light text-primary tracking-tight leading-tight">
              <AccentTitle text={faq.title} accent="tail" />
            </h2>
          </motion.div>
          <div className="lg:col-span-8 space-y-3">
            {faq.items.map((item, i) => (
              <motion.details
                key={item.q}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: Math.min(i, 5) * 0.05 }}
                className="group gradient-border px-6"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left [&::-webkit-details-marker]:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-md">
                  <span className="flex items-baseline gap-4">
                    <span className="text-xs text-accent tracking-[0.2em] tabular-nums" aria-hidden>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-base md:text-lg font-heading font-light text-primary group-hover:text-accent transition-colors">{item.q}</h3>
                  </span>
                  <ChevronDown className="h-4 w-4 flex-none text-muted-foreground transition-transform duration-300 group-open:rotate-180" aria-hidden />
                </summary>
                <p className="pb-6 pl-9 text-muted-foreground font-body font-light leading-relaxed">{item.a}</p>
              </motion.details>
            ))}
          </div>
        </div>
      </section>

      {/* Fecho da página */}
      <section className="relative overflow-hidden py-24 md:py-32" style={{ background: "var(--gradient-dark)" }}>
        <FloatingOrb className="-top-20 left-1/4 w-[400px] h-[400px]" alpha="0.18" />
        <FloatingOrb className="-bottom-32 right-0 w-[400px] h-[400px]" alpha="0.12" animationDelay="4s" />
        <motion.div {...reveal} className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-light text-primary-foreground tracking-tight mb-6 leading-tight">
            <AccentTitle text={final.title} />
          </h2>
          <p className="text-lg md:text-xl text-primary-foreground/70 font-body font-light leading-relaxed mb-12 max-w-2xl mx-auto">{final.body}</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Magnetic>
              <Link to={valuationPath} className="btn-gold group">
                {final.ctaValuation}
                <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Magnetic>
            <a className="btn-outline group" {...calendlyLinkProps}>
              {final.ctaPartner}
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </motion.div>
      </section>
    </>
  );
};

export default SellSide;
