import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { buildPath } from "@/lib/routing";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Topo da página inicial: frase principal à esquerda, números do percurso dos sócios à direita.
 * Os números são os aprovados (50+ transações, 400 M€+, 11 países).
 */
const HeroSection = () => {
  const { t, language } = useLanguage();
  const facts = [
    { value: t("home.facts.deals.value"), label: t("home.facts.deals.label") },
    { value: t("home.facts.amount.value"), label: t("home.facts.amount.label") },
    { value: t("home.facts.countries.value"), label: t("home.facts.countries.label") },
  ];

  return (
    <section className="border-b border-border">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-4 pb-20 pt-20 sm:px-6 md:pt-28 lg:grid-cols-12 lg:gap-16 lg:px-8 lg:pb-28 lg:pt-36">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="lg:col-span-8"
        >
          <p className="eyebrow">{t("hero.services")}</p>
          <h1 className="mt-8 font-heading text-[2.5rem] leading-[1.05] tracking-[-0.03em] text-primary sm:text-6xl lg:text-[4.75rem]">
            {t("home.hero.tagline")}
            <span className="sr-only"> — {t("hero.seo")}</span>
          </h1>
          <div className="mt-12 flex flex-col gap-3 sm:flex-row">
            <Link to={buildPath(language, "/sell-side")} className="btn-primary group">
              {t("home.hero.ctaSell")}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </Link>
            <Link to={buildPath(language, "/valuation")} className="btn-outline">
              {t("home.hero.ctaValuation")}
            </Link>
          </div>
        </motion.div>

        <motion.dl
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.25, ease: EASE }}
          className="grid grid-cols-3 gap-4 self-end border-t border-border pt-8 sm:gap-6 lg:col-span-4 lg:grid-cols-1 lg:gap-0 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0"
        >
          {facts.map((f) => (
            <div key={f.label} className="flex flex-col-reverse gap-1 lg:border-b lg:border-border lg:py-6 lg:last:border-b-0">
              <dt className="text-xs text-muted-foreground sm:text-sm">{f.label}</dt>
              <dd className="whitespace-nowrap font-heading text-2xl tabular-nums tracking-tight text-primary sm:text-3xl md:text-4xl">{f.value}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
};

export default HeroSection;
