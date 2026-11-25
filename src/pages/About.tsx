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
import { PendingText } from "@/components/PendingText";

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

const About = () => {
  const { t, language } = useLanguage();

  return (
    <>
      <SEOHead slug="about" />

      {/* Editorial Hero */}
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
        <p className="text-lg md:text-xl text-muted-foreground font-body leading-relaxed font-light max-w-3xl">
          {t("about.intro")}
        </p>
      </PageHero>

      {/* Faixa de números da Lealia (diferentes dos 50+/300 M€ dos sócios). Valores entre [ ] são placeholders. */}
      <section aria-label={t("about.title")} className="relative border-y border-border/60">
        <dl className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 md:divide-x divide-border/60">
          {[1, 2, 3].map((n, index) => (
            <motion.div
              key={n}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="flex flex-col-reverse gap-3 py-10 md:py-14 md:px-10 first:md:pl-0 last:md:pr-0 border-b md:border-b-0 border-border/60 last:border-b-0"
            >
              <dt className="text-sm font-body font-light text-muted-foreground leading-relaxed max-w-xs">
                {t(`about.stats.${n}.label`)}
              </dt>
              <dd className="font-heading font-light text-primary text-5xl md:text-6xl leading-none tracking-tight whitespace-nowrap">
                <PendingText text={t(`about.stats.${n}.value`)} />
              </dd>
            </motion.div>
          ))}
        </dl>
      </section>

      {/* Porquê a Lealia: diferenciadores sempre visíveis, cada um com a sua prova */}
      <section className="relative py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-14 md:mb-16"
          >
            <span className="eyebrow mb-6">01 — Approach</span>
            <h2 className="section-title mt-4 max-w-3xl">
              <AccentTitle text={t("about.whyus.title")} accent="tail" />
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
            {DIFFERENTIATORS.map((key, index) => (
              <motion.article
                key={key}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                className="gradient-border flex flex-col p-7 md:p-9"
              >
                <span className="text-xs text-accent tracking-[0.2em] font-heading">0{index + 1}</span>
                <h3 className="mt-4 text-2xl md:text-[1.7rem] font-heading font-light text-primary leading-snug">
                  {t(`about.whyus.${key}`)}
                </h3>
                <p className="mt-4 text-muted-foreground font-body font-light leading-relaxed">
                  {t(`about.whyus.${key}.desc`)}
                </p>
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
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5"
          >
            <span className="eyebrow mb-6">02 — Clients</span>
            <h2 className="section-title mt-4">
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
                <Link
                  to={buildPath(language, path)}
                  className="group flex items-center justify-between gap-6 py-6 md:py-7"
                >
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

      {/* Story */}
      <section className="relative py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-16"
          >
            <span className="eyebrow mb-6">03 — Origin</span>
            <h2 className="section-title mt-4 max-w-3xl">
              <AccentTitle text={t("about.story.title")} />
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-5 relative"
            >
              <div className="absolute -inset-4 rounded-2xl bg-gradient-to-br from-accent/20 to-transparent blur-2xl" />
              <img
                src={aboutStory}
                alt="Lealia Advisory Partners Team"
                width={1200}
                height={800}
                loading="lazy"
                decoding="async"
                className="relative rounded-2xl shadow-[var(--shadow-elegant)] w-full"
              />
            </motion.div>

            <div className="lg:col-span-7 space-y-6 font-body font-light text-muted-foreground leading-relaxed text-lg">
              <p>{t("about.story.p1")}</p>
              <p>{t("about.story.p2")}</p>
              <p>{t("about.story.p3")}</p>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="pt-6"
              >
                <Link
                  to={buildPath(language, "/team")}
                  className="group inline-flex items-center gap-3 text-primary font-heading font-semibold text-base tracking-wide link-underline"
                >
                  {t("nav.team")}
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </motion.div>
            </div>
          </div>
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
