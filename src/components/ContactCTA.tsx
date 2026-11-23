import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { buildPath } from "@/lib/routing";
import { Magnetic } from "@/components/motion/MagneticButton";
import { AccentTitle } from "@/components/AccentTitle";

interface ContactCTAProps {
  title: string;
  desc: string;
  /** Orbs decorativos (FloatingOrb) por trás do conteúdo. */
  orbs: ReactNode;
}

/** Faixa escura de fecho com botão para o formulário de contacto da página inicial. */
export const ContactCTA = ({ title, desc, orbs }: ContactCTAProps) => {
  const { t, language } = useLanguage();

  return (
    <section className="on-dark relative overflow-hidden py-24 md:py-32" style={{ background: "var(--gradient-dark)" }}>
      {orbs}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10"
      >
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-light text-primary-foreground tracking-tight mb-6 leading-tight">
          <AccentTitle text={title} />
        </h2>
        <p className="text-lg md:text-xl text-primary-foreground/70 font-body font-light leading-relaxed mb-12 max-w-2xl mx-auto">
          {desc}
        </p>
        <Magnetic>
          <button onClick={() => (window.location.href = `${buildPath(language, "/")}#contact`)} className="btn-gold group">
            {t("nav.contact")}
            <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </Magnetic>
      </motion.div>
    </section>
  );
};
