import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { AccentTitle } from "@/components/AccentTitle";

interface ServicesStepsProps {
  /** Âncora da secção (usada pela sidebar e por links /services#id). */
  id: string;
  eyebrow: string;
  /** Prefixo das chaves de tradução (`${keyPrefix}.title`, `.desc`, `.step1`…). */
  keyPrefix: string;
  /** Um ícone por passo, pela ordem dos passos. */
  icons: LucideIcon[];
  /** Link discreto no fim da secção (ex.: página completa do processo). */
  more?: { to: string; label: string };
}

/** Secção de serviço com processo em passos numerados (buy-side, sell-side). */
export const ServicesSteps = ({ id, eyebrow, keyPrefix, icons, more }: ServicesStepsProps) => {
  const { t } = useLanguage();
  const steps = icons.map((icon, i) => ({ icon, label: t(`${keyPrefix}.step${i + 1}`) }));

  return (
    <section id={id} className="my-20 scroll-mt-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <span className="eyebrow mb-6">{eyebrow}</span>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-light text-primary tracking-tight mt-6 mb-6 leading-tight">
          <AccentTitle text={t(`${keyPrefix}.title`)} />
        </h2>

        <p className="text-lg text-muted-foreground font-body font-light leading-relaxed mb-12">
          {t(`${keyPrefix}.desc`)}
        </p>

        <div className="relative">
          {/* Connecting line on desktop */}
          <div
            className="hidden md:block absolute top-7 left-[10%] right-[10%] h-px"
            style={{
              background:
                "linear-gradient(90deg, transparent, hsl(var(--accent) / 0.4), transparent)",
            }}
          />
          <div className="relative grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-4">
            {steps.map((step, index) => (
              <motion.div
                key={step.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="flex md:flex-col items-center md:text-center gap-4 md:gap-3 group"
              >
                <div className="relative w-14 h-14 rounded-full flex items-center justify-center bg-background border border-border group-hover:border-accent/50 transition-colors">
                  <step.icon className="w-6 h-6 text-accent" />
                  <span className="absolute -top-2 -right-2 text-[10px] tracking-widest text-muted-foreground font-medium">
                    0{index + 1}
                  </span>
                </div>
                <p className="font-body font-light text-sm text-foreground">{step.label}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {more && <ServicesMoreLink {...more} />}
      </motion.div>
    </section>
  );
};

/** Link discreto "saber mais" no fim de uma secção da página de Serviços. */
export const ServicesMoreLink = ({ to, label }: { to: string; label: string }) => (
  <Link
    to={to}
    className="group mt-10 inline-flex items-center gap-2 text-sm font-body text-primary link-underline hover:text-accent transition-colors"
  >
    {label}
    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
  </Link>
);
