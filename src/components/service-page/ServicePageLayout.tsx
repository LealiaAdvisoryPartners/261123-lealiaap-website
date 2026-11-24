import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Clock } from "lucide-react";
import SEOHead from "@/components/SEOHead";
import { AccentTitle } from "@/components/AccentTitle";
import { FloatingOrb } from "@/components/PageHero";
import { SplitText } from "@/components/motion/SplitText";
import { Magnetic } from "@/components/motion/MagneticButton";
import { useLanguage } from "@/contexts/LanguageContext";
import { buildPath } from "@/lib/routing";
import { servicePagesCopy, type ServicePageSlug } from "@/translations/service-pages";

const EASE = [0.16, 1, 0.3, 1] as const;

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.8, ease: EASE },
};

const H2 = "mt-6 text-3xl md:text-4xl lg:text-[2.75rem] font-heading font-light text-primary tracking-tight leading-tight";

const Points = ({ points }: { points: string[] }) => (
  <ul className="mt-4 space-y-2">
    {points.map((p) => (
      <li key={p} className="flex gap-3 text-sm md:text-base font-body font-light text-foreground/80 leading-relaxed">
        <span className="mt-[0.6em] w-1.5 h-1.5 rounded-full bg-accent flex-none" aria-hidden />
        <span>{p}</span>
      </li>
    ))}
  </ul>
);

const TextLink = ({ to, label }: { to: string; label: string }) => (
  <Link
    to={to}
    className="group mt-8 inline-flex items-center gap-2 text-sm md:text-base font-body text-primary link-underline hover:text-accent transition-colors"
  >
    {label}
    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden />
  </Link>
);

/**
 * Página de serviço (buy-side, corporate finance, performance): versão leve da página de sell-side.
 * `replaceRelated` substitui a secção "Serviços relacionados" por outra (recebe a classe do fundo alternado).
 */
export const ServicePageLayout = ({
  slug,
  replaceRelated,
}: {
  slug: ServicePageSlug;
  replaceRelated?: (toneClass: string) => ReactNode;
}) => {
  const { language } = useLanguage();
  const { hero, steps, offer, context, how, related, final } = servicePagesCopy[language].pages[slug];
  const path = (p: string) => buildPath(language, p);

  // Secções alternam entre fundo claro e cinzento, conforme as que existem nesta página.
  const order = [steps && "steps", offer && "offer", context && "context", "how", "related"].filter(Boolean);
  const tone = (key: string) => (order.indexOf(key) % 2 === 1 ? "bg-secondary/40" : "");

  return (
    <>
      <SEOHead slug={slug} />

      {/* Abertura */}
      <section className="relative overflow-hidden grain" style={{ background: "var(--gradient-hero)" }}>
        <FloatingOrb className="-top-32 -right-32 w-[480px] h-[480px]" alpha="0.18" />
        <FloatingOrb className="-bottom-48 -left-32 w-[420px] h-[420px]" color="primary" alpha="0.08" animationDelay="3s" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 md:pt-32 pb-16 md:pb-20 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE }}
            className="max-w-4xl"
          >
            <span className="eyebrow mb-8">{hero.eyebrow}</span>
            <SplitText
              as="h1"
              className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-heading text-primary tracking-tight leading-[1.08] mt-6 mb-8"
              highlightLast={hero.highlightLast}
            >
              {hero.title}
            </SplitText>
            <div className="space-y-5 max-w-3xl text-lg md:text-xl text-muted-foreground font-body font-light leading-relaxed">
              {hero.intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="mt-10 flex flex-col sm:flex-row sm:items-center gap-4">
              <Magnetic>
                <Link to={path("/contact")} className="btn-gold group">
                  {hero.ctaPartner}
                  <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Magnetic>
              {hero.secondary && (
                <Link to={path(hero.secondary.path)} className="btn-outline group">
                  {hero.secondary.label}
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Passos / fases */}
      {steps && (
        <section aria-labelledby="service-steps-title" className="relative py-20 md:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            <motion.div {...reveal} className="lg:col-span-4 lg:sticky lg:top-28 self-start">
              <span className="eyebrow">{steps.eyebrow}</span>
              <h2 id="service-steps-title" className={H2}>
                <AccentTitle text={steps.title} />
              </h2>
              {steps.duration && (
                <p className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-accent font-medium">
                  <Clock className="w-3.5 h-3.5" aria-hidden />
                  {steps.duration}
                </p>
              )}
            </motion.div>
            <ol className="lg:col-span-8 border-t border-primary/10">
              {steps.items.map((step, i) => (
                <motion.li
                  key={step.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.6, delay: Math.min(i, 4) * 0.05, ease: EASE }}
                  className="grid grid-cols-[3rem_minmax(0,1fr)] md:grid-cols-[4.5rem_minmax(0,1fr)] gap-4 py-8 md:py-10 border-b border-primary/10"
                >
                  <span className="serif-accent text-accent text-3xl md:text-4xl leading-none" aria-hidden>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-xl md:text-2xl font-heading font-light text-primary tracking-tight leading-snug">
                      <span className="sr-only">{i + 1}. </span>
                      {step.title}
                    </h3>
                    <p className="mt-3 text-base md:text-lg font-body font-light text-muted-foreground leading-relaxed">{step.text}</p>
                    {step.points && <Points points={step.points} />}
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* Serviços / apoio */}
      {offer && (
        <section aria-labelledby="service-offer-title" className={`relative py-20 md:py-28 ${tone("offer")}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div {...reveal} className="max-w-3xl mb-12">
              <span className="eyebrow">{offer.eyebrow}</span>
              <h2 id="service-offer-title" className={H2}>
                <AccentTitle text={offer.title} />
              </h2>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {offer.items.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: Math.min(i, 5) * 0.06 }}
                  className="gradient-border p-7"
                >
                  <span className="serif-accent text-2xl text-accent" aria-hidden>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 font-heading font-light text-xl text-primary">{item.title}</h3>
                  <p className="mt-2 text-sm md:text-base text-muted-foreground font-body font-light leading-relaxed">{item.text}</p>
                  {item.points && <Points points={item.points} />}
                </motion.div>
              ))}
              {offer.linkCard && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  <Link
                    to={path(offer.linkCard.path)}
                    className="group card-elegant h-full flex flex-col p-7 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                  >
                    <h3 className="font-heading font-light text-xl text-primary group-hover:text-accent transition-colors">
                      {offer.linkCard.title}
                    </h3>
                    <p className="mt-2 text-sm md:text-base text-muted-foreground font-body font-light leading-relaxed">{offer.linkCard.text}</p>
                    <span className="mt-auto pt-6 inline-flex items-center gap-2 text-sm font-body text-primary group-hover:text-accent transition-colors">
                      {offer.linkCard.label}
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden />
                    </span>
                  </Link>
                </motion.div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Contexto (onde se aplica / antes de uma venda) */}
      {context && (
        <section aria-labelledby="service-context-title" className={`relative py-20 md:py-28 ${tone("context")}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div {...reveal} className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
              <div className="lg:col-span-5">
                <span className="eyebrow">{context.eyebrow}</span>
                <h2 id="service-context-title" className={H2}>
                  <AccentTitle text={context.title} />
                </h2>
              </div>
              <div className="lg:col-span-7 lg:mt-14 rounded-2xl border-l-2 border-accent bg-accent/[0.07] p-6 md:p-8">
                <div className="space-y-4 text-lg text-foreground/85 font-body font-light leading-relaxed">
                  {context.body.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                {context.link && <TextLink to={path(context.link.path)} label={context.link.label} />}
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Como trabalhamos */}
      <section aria-labelledby="service-how-title" className={`relative py-20 md:py-28 ${tone("how")}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...reveal} className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
            <div className="lg:col-span-6">
              <span className="eyebrow">{how.eyebrow}</span>
              <h2 id="service-how-title" className={H2}>
                <AccentTitle text={how.title} />
              </h2>
            </div>
            <div className="lg:col-span-6 lg:pt-14 space-y-5 text-lg md:text-xl text-muted-foreground font-body font-light leading-relaxed">
              {how.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Serviços relacionados (ou a secção que os substitui) */}
      {replaceRelated ? (
        replaceRelated(tone("related"))
      ) : (
        <section aria-labelledby="service-related-title" className={`relative py-20 md:py-28 ${tone("related")}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div {...reveal} className="mb-10">
              <span className="eyebrow">{related.eyebrow}</span>
              <h2 id="service-related-title" className={H2}>
                <AccentTitle text={related.title} />
              </h2>
            </motion.div>
            <ul className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
              {related.items.map((item, i) => (
                <motion.li
                  key={item.path}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.08, ease: EASE }}
                >
                  <Link
                    to={path(item.path)}
                    className="group card-elegant h-full flex flex-col items-start p-7 md:p-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                  >
                    <span className="text-xl md:text-2xl font-heading font-light text-primary tracking-tight leading-snug group-hover:text-accent transition-colors">
                      {item.label}
                    </span>
                    <span className="mt-3 block text-sm font-body font-light text-muted-foreground leading-relaxed">{item.text}</span>
                    <span className="mt-auto pt-8">
                      <span className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-accent/40 text-accent transition-all duration-500 group-hover:bg-accent group-hover:text-accent-foreground group-hover:border-accent">
                        <ArrowRight className="w-4 h-4" aria-hidden />
                      </span>
                    </span>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Fecho da página */}
      <section className="on-dark relative overflow-hidden py-24 md:py-32" style={{ background: "var(--gradient-dark)" }}>
        <FloatingOrb className="-top-20 left-1/4 w-[400px] h-[400px]" alpha="0.18" />
        <FloatingOrb className="-bottom-32 right-0 w-[400px] h-[400px]" alpha="0.12" animationDelay="4s" />
        <motion.div {...reveal} className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-light text-primary-foreground tracking-tight mb-6 leading-tight">
            <AccentTitle text={final.title} />
          </h2>
          <p className="text-lg md:text-xl text-primary-foreground/70 font-body font-light leading-relaxed mb-12 max-w-2xl mx-auto">{final.body}</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Magnetic>
              <Link to={path("/contact")} className="btn-gold group">
                {final.ctaPartner}
                <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Magnetic>
            <Link to={path(final.secondary.path)} className="btn-outline group">
              {final.secondary.label}
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </motion.div>
      </section>
    </>
  );
};
