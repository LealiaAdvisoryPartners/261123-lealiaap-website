import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Linkedin, Mail } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { buildPath } from "@/lib/routing";
import { InlineText } from "@/components/home/InlineText";
import { TEAM, linkedinUrl } from "@/lib/team";

/** Os dois sócios: retrato, nome, cargo e contactos, sem sobreposições nem efeitos. */
const TeamSection = () => {
  const { t, language } = useLanguage();

  return (
    <section className="border-b border-border">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 py-20 sm:px-6 md:py-28 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <p className="eyebrow">{t("team.title")}</p>
          <h2 className="section-title mt-6">
            <InlineText text={t("home.team.heading")} />
          </h2>
          <p className="mt-5 max-w-md text-muted-foreground leading-relaxed">{t("team.subtitle")}</p>
          <Link
            to={buildPath(language, "/team")}
            className="group mt-10 inline-flex items-center gap-2 text-sm font-medium text-primary"
          >
            <span className="link-underline">{t("team.cta")}</span>
            <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <ul className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-7">
          {TEAM.map((m, i) => (
            <motion.li
              key={m.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link to={`${buildPath(language, "/team")}#${m.id}`} className="group block">
                <div className="overflow-hidden rounded-sm bg-secondary">
                  <img
                    src={m.image}
                    alt={m.name}
                    width={1206}
                    height={1206}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/5] w-full object-cover grayscale-[15%] transition-[filter] duration-500 group-hover:grayscale-0"
                  />
                </div>
                <p className="mt-5 font-heading text-xl text-primary transition-colors group-hover:text-accent">{m.name}</p>
              </Link>
              <p className="mt-1 text-sm text-muted-foreground">{t("teampage.role")}</p>
              <div className="mt-4 flex gap-5 text-sm">
                <a href={`mailto:${m.email}`} className="inline-flex items-center gap-2 text-primary hover:text-accent" aria-label={`Email ${m.name}`}>
                  <Mail aria-hidden className="h-4 w-4" strokeWidth={1.5} />
                  Email
                </a>
                <a
                  href={linkedinUrl(m)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-primary hover:text-accent"
                  aria-label={`LinkedIn ${m.name}`}
                >
                  <Linkedin aria-hidden className="h-4 w-4" strokeWidth={1.5} />
                  LinkedIn
                </a>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default TeamSection;
