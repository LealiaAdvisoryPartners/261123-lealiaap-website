import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { buildPath } from "@/lib/routing";
import SEOHead from "@/components/SEOHead";
import aboutStory from "@/assets/about-story.jpg";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PageHero, FloatingOrb } from "@/components/PageHero";
import { AccentTitle } from "@/components/AccentTitle";
import { ContactCTA } from "@/components/ContactCTA";
import { PendingText, showContent } from "@/components/PendingText";
import { aboutPageCopy } from "@/translations/about-page";

/** Diferenciadores, por ordem: o rigor na execução vem primeiro. */
const DIFFERENTIATORS = ["rigor", "partners", "confidential", "network"] as const;

/** Situações de entrada, cada uma ligada ao serviço que lhe responde. */
const MOMENTS = [
  { key: "sell", path: "/sell-side" },
  { key: "buy", path: "/buy-side" },
  { key: "invest", path: "/buy-side#investor-origination-title" },
  { key: "value", path: "/valuation" },
  { key: "finance", path: "/corporate-finance" },
] as const;

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.7, delay },
});

/**
 * Página Sobre. Ordem: topo curto → história (logo a abrir, como pedido) → números da Lealia →
 * porquê a Lealia → em que momento nos procuram → contacto.
 * A faixa de números e o ano de fundação têm placeholders: só aparecem em produção quando preenchidos.
 */
const About = () => {
  const { t, language } = useLanguage();
  const copy = aboutPageCopy[language];
  const showStats = showContent(...copy.stats.map((s) => s.value));
  const showFounded = showContent(copy.story.founded);

  return (
    <>
      <SEOHead slug="about" />

      {/* Topo: título e subtítulo curto; a apresentação longa passou a ser a história */}
      <PageHero
        eyebrow={t("nav.about")}
        title={t("about.title")}
        parallax={120}
        fade
        orbs={
          <>
            <FloatingOrb className="-top-32 -right-32 w-[480px] h-[480px]" alpha="0.18" />
            <FloatingOrb className="-bottom-40 -left-32 w-[420px] h-[420px]" color="primary" alpha="0.10" animationDelay="3s" />
          </>
        }
      >
        <p className="text-lg md:text-xl text-muted-foreground font-body leading-relaxed font-light max-w-2xl">{copy.lead}</p>
      </PageHero>

      {/* A nossa história */}
      <section aria-labelledby="about-story-title" className="relative py-20 md:py-28 bg-secondary/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <motion.div {...reveal()} className="lg:col-span-5">
            <h2 id="about-story-title" className="section-title">
              <AccentTitle text={t("about.story.title")} />
            </h2>
            <blockquote className="mt-8 border-l-2 border-accent pl-6 font-heading font-light italic text-2xl md:text-[1.7rem] leading-snug text-primary">
              {copy.story.quote}
            </blockquote>
            {showFounded && (
              <p className="mt-6 text-xs tracking-[0.2em] uppercase font-heading text-accent">
                <PendingText text={copy.story.founded} />
              </p>
            )}
            <div className="relative mt-10 hidden lg:block">
              <div className="absolute -inset-4 rounded-2xl bg-gradient-to-br from-accent/20 to-transparent blur-2xl" />
              <img
                src={aboutStory}
                alt="Lealia Advisory Partners"
                width={1200}
                height={800}
                loading="lazy"
                decoding="async"
                className="relative rounded-2xl shadow-[var(--shadow-elegant)] w-full"
              />
            </div>
          </motion.div>

          <motion.div
            {...reveal(0.1)}
            className="lg:col-span-7 lg:pt-28 space-y-6 font-body font-light text-muted-foreground leading-relaxed text-lg"
          >
            <p className="first-letter:float-left first-letter:mr-3 first-letter:font-heading first-letter:text-6xl first-letter:leading-[0.85] first-letter:text-accent">
              {t("about.story.p1")}
            </p>
            <p>{t("about.story.p2")}</p>
            <p>{t("about.story.p3")}</p>
            <div className="pt-4">
              <Link
                to={buildPath(language, "/team")}
                className="group inline-flex items-center gap-3 text-primary font-heading font-semibold text-base tracking-wide link-underline"
              >
                {t("nav.team")}
                <ArrowRight aria-hidden className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Números da Lealia (só em produção quando preenchidos) */}
      {showStats && (
        <section aria-label={t("about.title")} className="relative border-b border-border/60">
          <dl className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 md:divide-x divide-border/60">
            {copy.stats.map((s, index) => (
              <motion.div
                key={s.label}
                {...reveal(index * 0.1)}
                className="flex flex-col-reverse gap-3 py-10 md:py-14 md:px-10 first:md:pl-0 last:md:pr-0 border-b md:border-b-0 border-border/60 last:border-b-0"
              >
                <dt className="text-sm font-body font-light text-muted-foreground leading-relaxed max-w-xs">{s.label}</dt>
                <dd className="font-heading font-light text-primary text-5xl md:text-[3.25rem] leading-none tracking-tight whitespace-nowrap">
                  <PendingText text={s.value} />
                </dd>
              </motion.div>
            ))}
          </dl>
        </section>
      )}

      {/* Porquê a Lealia: diferenciadores sempre visíveis, cada um com a sua prova */}
      <section className="relative py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...reveal()} className="mb-14 md:mb-16">
            <h2 className="section-title max-w-3xl">
              <AccentTitle text={t("about.whyus.title")} accent="tail" />
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
            {DIFFERENTIATORS.map((key, index) => (
              <motion.article key={key} {...reveal(index * 0.08)} className="gradient-border flex flex-col p-7 md:p-9">
                <span className="text-xs text-accent tracking-[0.2em] font-heading">0{index + 1}</span>
                <h3 className="mt-4 text-2xl md:text-[1.7rem] font-heading font-light text-primary leading-snug">
                  {t(`about.whyus.${key}`)}
                </h3>
                <p className="mt-4 text-muted-foreground font-body font-light leading-relaxed">{t(`about.whyus.${key}.desc`)}</p>
                <p className="mt-auto pt-6">
                  <span className="block border-t border-border pt-4 text-sm font-heading text-accent tracking-wide">
                    {t(`about.whyus.${key}.proof`)}
                  </span>
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Em que momento nos procuram: a pessoa reconhece-se na situação e segue para o serviço certo */}
      <section className="relative py-24 md:py-32 bg-secondary/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <motion.div {...reveal()} className="lg:col-span-5">
            <h2 className="section-title">
              <AccentTitle text={t("about.moments.title")} accent="tail" />
            </h2>
            <p className="mt-6 text-lg text-muted-foreground font-body font-light leading-relaxed max-w-md">
              {t("about.moments.intro")}
            </p>
          </motion.div>

          <ul className="lg:col-span-7 border-t border-border">
            {MOMENTS.map(({ key, path }, index) => (
              <motion.li
                key={key}
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.06 }}
                className="border-b border-border"
              >
                <Link to={buildPath(language, path)} className="group flex items-center justify-between gap-6 py-6 md:py-7">
                  <span className="text-lg md:text-xl font-heading font-light text-primary transition-colors group-hover:text-accent">
                    {t(`about.moments.${key}`)}
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="w-5 h-5 shrink-0 text-accent transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </Link>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      <ContactCTA
        title={t("about.cta")}
        desc={t("about.cta.desc")}
        orbs={<FloatingOrb className="-top-20 left-1/4 w-[400px] h-[400px]" alpha="0.18" />}
      />
    </>
  );
};

export default About;
