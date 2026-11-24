import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Building2, Compass, Landmark, Users } from "lucide-react";
import { AccentTitle } from "@/components/AccentTitle";
import { FloatingOrb } from "@/components/PageHero";
import { useLanguage } from "@/contexts/LanguageContext";
import { buildPath } from "@/lib/routing";
import { INVESTOR_TYPES, investorOriginationCopy, type InvestorType } from "@/translations/investor-origination";

const EASE = [0.16, 1, 0.3, 1] as const;

const TYPE_ICONS: Record<InvestorType, typeof Landmark> = {
  private_equity: Landmark,
  search_fund: Compass,
  family_office: Users,
  strategic: Building2,
};

/** "Para investidores" (Buy-side): quem procura empresas deixa o perfil através da página de contacto. */
export const InvestorOrigination = ({ className = "" }: { className?: string }) => {
  const { language } = useLanguage();
  const c = investorOriginationCopy[language];

  return (
    <section aria-labelledby="investor-origination-title" className={`relative overflow-hidden py-20 md:py-28 ${className}`}>
      <FloatingOrb className="-top-40 -right-40 w-[460px] h-[460px]" alpha="0.12" />
      <FloatingOrb className="bottom-0 -left-48 w-[420px] h-[420px]" color="primary" alpha="0.05" animationDelay="3s" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: EASE }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start"
        >
          <div className="lg:col-span-5">
            <span className="eyebrow">{c.eyebrow}</span>
            <h2
              id="investor-origination-title"
              className="mt-6 text-3xl md:text-4xl lg:text-[2.75rem] font-heading font-light text-primary tracking-tight leading-tight"
            >
              <AccentTitle text={c.title} />
            </h2>
          </div>
          <div className="lg:col-span-7 lg:pt-14">
            <div className="space-y-4 text-lg text-muted-foreground font-body font-light leading-relaxed">
              {c.intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <ol className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
              {c.how.map((passo, i) => (
                <li key={passo} className="flex items-baseline gap-3 border-t border-accent/30 pt-4 sm:block">
                  <span className="serif-accent text-2xl text-accent leading-none" aria-hidden>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm font-body text-primary/90 leading-snug sm:mt-3 sm:block">{passo}</span>
                </li>
              ))}
            </ol>
          </div>
        </motion.div>

        <ul className="mt-12 md:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {INVESTOR_TYPES.map((tipo, i) => {
            const Icon = TYPE_ICONS[tipo];
            return (
              <motion.li
                key={tipo}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.07, ease: EASE }}
                className="flex h-full flex-col rounded-[var(--radius)] border border-border/70 bg-card/70 p-6"
              >
                <span aria-hidden className="grid h-11 w-11 place-items-center rounded-full bg-accent/15 text-accent">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="mt-5 font-heading text-lg md:text-xl font-light text-primary leading-snug">{c.types[tipo].title}</span>
                <span className="mt-2 text-sm font-body font-light text-muted-foreground leading-relaxed">{c.types[tipo].text}</span>
              </motion.li>
            );
          })}
        </ul>

        <div className="mt-10 md:mt-12 flex justify-center">
          <Link to={buildPath(language, "/contact")} className="btn-gold group">
            {c.cta}
            <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
};
