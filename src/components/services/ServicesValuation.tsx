import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import { AccentTitle } from "@/components/AccentTitle";
import { buildPath } from "@/lib/routing";
import { servicePagesCopy } from "@/translations/service-pages";
import { ServicesMoreLink } from "./ServicesSteps";

/** Avaliação de empresas: relatório online (preliminar gratuito e completo) e trabalhos à medida. */
export const ServicesValuation = () => {
  const { language } = useLanguage();
  const { valuation, more } = servicePagesCopy[language];

  return (
    <section id="valuation" className="my-20 scroll-mt-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <span className="eyebrow mb-6">03 — Valuation</span>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-light text-primary tracking-tight mt-6 mb-6 leading-tight">
          <AccentTitle text={valuation.title} />
        </h2>

        <p className="text-lg text-muted-foreground font-body font-light leading-relaxed mb-12">{valuation.desc}</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {valuation.items.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="gradient-border p-7"
            >
              <span className="text-[10px] uppercase tracking-[0.3em] text-accent font-medium">{item.tag}</span>
              <h3 className="mt-3 font-heading font-light text-lg text-primary mb-2">{item.title}</h3>
              <p className="text-muted-foreground font-body font-light text-sm leading-relaxed">{item.text}</p>
            </motion.div>
          ))}
        </div>

        <ServicesMoreLink to={buildPath(language, "/valuation")} label={more.valuation} />
      </motion.div>
    </section>
  );
};
