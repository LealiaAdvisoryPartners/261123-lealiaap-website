import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import SEOHead from "@/components/SEOHead";
import { LegalHero } from "@/components/PageHero";

const Privacy = () => {
  const { t } = useLanguage();

  const sections = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];

  // Render a paragraph only if the translation key exists (t() returns the
  // key itself when missing).
  const para = (key: string) => {
    const value = t(key);
    return value === key ? null : value;
  };

  const items = (n: number) => {
    const list: string[] = [];
    for (let j = 1; j <= 10; j++) {
      const value = para(`privacy.section${n}.item${j}`);
      if (value) list.push(value);
    }
    return list;
  };

  return (
    <>
      <SEOHead slug="privacy" />

      {/* Hero */}
      <LegalHero eyebrow="Legal" title={t("privacy.title")} lastUpdated={t("privacy.lastUpdated")} />

      {/* Content */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-14">
            {sections.map((n, i) => (
              <motion.section
                key={n}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.04 }}
                className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 pb-14 border-b border-border/60 last:border-0"
              >
                <div className="md:col-span-3">
                  <span className="serif-accent text-3xl text-accent">
                    {String(n).padStart(2, "0")}
                  </span>
                  <h2 className="text-xl md:text-2xl font-heading font-light text-primary tracking-tight mt-2">
                    {t(`privacy.section${n}.title`)}
                  </h2>
                </div>
                <div className="md:col-span-9 space-y-4 text-foreground/75 font-body font-light leading-relaxed">
                  {para(`privacy.section${n}.p1`) && (
                    <p>{para(`privacy.section${n}.p1`)}</p>
                  )}
                  {items(n).length > 0 && (
                    <ul className="list-none space-y-2 pl-0 mt-4">
                      {items(n).map((item, j) => (
                        <li key={j} className="flex items-start gap-3">
                          <span className="text-accent mt-2 w-2 h-px bg-accent shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {para(`privacy.section${n}.p2`) && (
                    <p>{para(`privacy.section${n}.p2`)}</p>
                  )}
                  {para(`privacy.section${n}.p3`) && (
                    <p>{para(`privacy.section${n}.p3`)}</p>
                  )}
                </div>
              </motion.section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Privacy;
