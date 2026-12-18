import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { buildPath } from "@/lib/routing";
import { InlineText } from "@/components/home/InlineText";

/** Princípios: a única faixa azul-marinho da página inicial, em grelha de quatro. */
const ValuesSection = () => {
  const { t, language } = useLanguage();
  const values = [
    { title: t("values.integrity"), desc: t("values.integrity.desc") },
    { title: t("values.excellence"), desc: t("values.excellence.desc") },
    { title: t("values.partnership"), desc: t("values.partnership.desc") },
    { title: t("values.innovation"), desc: t("values.innovation.desc") },
  ];

  return (
    <section className="on-dark bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <p className="eyebrow lg:col-span-3 lg:pt-3">{t("values.title")}</p>
          <h2 className="font-heading text-3xl leading-[1.15] tracking-[-0.02em] text-primary-foreground md:text-4xl lg:col-span-9">
            <InlineText text={t("home.values.heading")} />
          </h2>
        </div>

        <ol className="mt-14 grid grid-cols-1 border-t border-primary-foreground/15 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <motion.li
              key={v.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="border-b border-primary-foreground/15 py-8 sm:pr-8 lg:border-b-0 lg:border-r lg:px-8 lg:first:pl-0 lg:last:border-r-0"
            >
              <span className="num-index">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-4 font-heading text-xl text-primary-foreground">{v.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-primary-foreground/70">{v.desc}</p>
            </motion.li>
          ))}
        </ol>

        <Link
          to={buildPath(language, "/about")}
          className="group mt-12 inline-flex items-center gap-2 text-sm font-medium text-primary-foreground"
        >
          <span className="link-underline">{t("values.cta")}</span>
          <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </section>
  );
};

export default ValuesSection;
