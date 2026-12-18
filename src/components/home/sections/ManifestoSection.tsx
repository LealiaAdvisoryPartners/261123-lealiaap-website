import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import { InlineText } from "@/components/home/InlineText";

/** Frase de posicionamento, grande e alinhada à esquerda. */
const ManifestoSection = () => {
  const { t } = useLanguage();

  return (
    <section className="border-b border-border">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-20 sm:px-6 md:py-28 lg:grid-cols-12 lg:px-8"
      >
        <p className="eyebrow lg:col-span-3 lg:pt-3">{t("home.manifesto.eyebrow")}</p>
        <p className="font-heading text-3xl leading-[1.2] tracking-[-0.02em] text-primary md:text-[2.75rem] lg:col-span-9">
          <InlineText text={t("home.manifesto.words")} />
        </p>
      </motion.div>
    </section>
  );
};

export default ManifestoSection;
