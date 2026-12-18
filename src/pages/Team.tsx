import { motion } from "framer-motion";
import { Mail, Linkedin } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import SEOHead from "@/components/SEOHead";
import { PageHero, FloatingOrb } from "@/components/PageHero";
import { ContactCTA } from "@/components/ContactCTA";
import { AccentTitle } from "@/components/AccentTitle";
import { TrackRecordMap } from "@/components/team/TrackRecordMap";
import { TEAM, linkedinUrl } from "@/lib/team";
import { teamMapCopy } from "@/translations/team-map";
import { teamProfileCopy } from "@/translations/team-profile";

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.7, delay },
});

const label = "text-[11px] tracking-[0.2em] uppercase font-heading";

/**
 * Página Equipa: um perfil por sócio, lado a lado e com a mesma estrutura (fotografia, apresentação,
 * percurso, contactos). O percurso fica dentro do perfil, em lista compacta.
 */
const Team = () => {
  const { t, language } = useLanguage();
  const mapCopy = teamMapCopy[language];
  const profile = teamProfileCopy[language];
  const partners = TEAM.map((m) => ({
    ...m,
    linkedin: linkedinUrl(m),
    linkedinPath: `/${m.linkedinHandle}`,
    intro: t(`${m.bioKey}.p1`),
    profile: profile.partners[m.id],
  }));
  // Os dois perfis partilham as mesmas 4 linhas (CSS subgrid): cada bloco começa à mesma altura
  // nos dois, mesmo que um nome ou uma apresentação ocupe mais linhas.
  return (
    <>
      <SEOHead slug="team" />

      <PageHero
        eyebrow={t("nav.team")}
        title={t("teampage.title")}
        orbs={<FloatingOrb className="-top-32 -left-20 w-[460px] h-[460px]" alpha="0.16" />}
      >
        <p className="text-lg md:text-xl text-muted-foreground font-body font-light leading-relaxed max-w-3xl">
          {t("teampage.intro")}
        </p>
      </PageHero>

      {/* Perfis dos sócios */}
      <section className="py-16 md:py-24">
        <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-y-20 md:gap-y-0 md:gap-x-10 lg:gap-x-16 md:grid-rows-[repeat(4,auto)]`}>
          {partners.map((p, index) => (
            <motion.article key={p.id} id={p.id} {...reveal(index * 0.12)} className={`flex flex-col md:grid md:grid-rows-subgrid md:row-span-4 scroll-mt-28`}>
              {/* Fotografia e apresentação */}
              <div className="flex flex-col gap-6 sm:flex-row sm:items-end lg:gap-8">
                <div className="relative group w-40 shrink-0 sm:w-44 lg:w-48">
                  <div className="absolute -inset-3 rounded-2xl blur-2xl opacity-60 bg-gradient-to-br from-accent/20 to-transparent" />
                  <div className="relative overflow-hidden rounded-2xl shadow-[var(--shadow-elegant)]">
                    <img
                      src={p.image}
                      alt={p.name}
                      width={1206}
                      height={1206}
                      loading="lazy"
                      decoding="async"
                      className="w-full aspect-[4/5] object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                </div>
                <div>
                  <span className="eyebrow">{t("teampage.role")}</span>
                  <h2 className="mt-3 text-3xl lg:text-[2.4rem] font-heading font-light text-primary tracking-tight leading-tight">
                    {p.name}
                  </h2>
                </div>
              </div>
              <p className="mt-6 font-body font-light text-muted-foreground leading-relaxed text-lg">{p.intro}</p>

              {/* Percurso, compacto */}
              <div className="mt-10 border-t border-border/60 pt-8">
                <div>
                  <p className={`${label} text-muted-foreground`}>{profile.pathEyebrow}</p>
                  <ol className="mt-4 space-y-4">
                    {p.profile.timeline.map((step, i) => (
                      <li key={step.org} className="flex gap-3">
                        <span
                          aria-hidden="true"
                          className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${i === p.profile.timeline.length - 1 ? "bg-accent" : "bg-accent/40"}`}
                        />
                        <span className="text-sm leading-snug">
                          <span className="font-heading text-primary">{step.org}</span>
                          <span className="block font-light text-muted-foreground">{step.role}</span>
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              {/* Contactos, alinhados pela base nos dois perfis */}
              <div className="mt-auto pt-8 md:self-end">
                <div className="flex flex-wrap gap-x-8 gap-y-3 border-t border-border/60 pt-6">
                  <a
                    href={`mailto:${p.email}`}
                    className="flex items-center gap-2.5 text-sm text-foreground hover:text-accent transition-colors"
                  >
                    <Mail aria-hidden className="w-4 h-4 text-accent" />
                    <span className="font-body link-underline break-all">{p.email}</span>
                  </a>
                  <a
                    href={p.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 text-sm text-foreground hover:text-accent transition-colors"
                  >
                    <Linkedin aria-hidden className="w-4 h-4 text-accent" />
                    <span className="font-body link-underline">LinkedIn</span>
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Onde os sócios já conduziram transações */}
      <section aria-labelledby="track-record-title" className="relative py-20 md:py-28 border-t border-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...reveal()} className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
            <div className="lg:col-span-6">
              <span className="eyebrow">{mapCopy.eyebrow}</span>
              <h2 id="track-record-title" className="mt-6 text-3xl md:text-4xl lg:text-[2.75rem] font-heading font-light text-primary tracking-tight leading-tight">
                <AccentTitle text={mapCopy.title} />
              </h2>
            </div>
            <p className="lg:col-span-6 lg:pt-14 text-lg text-muted-foreground font-body font-light leading-relaxed">{mapCopy.body}</p>
          </motion.div>
          <motion.div {...reveal()} className="mt-12 md:mt-16">
            <TrackRecordMap copy={mapCopy} />
          </motion.div>
        </div>
      </section>

      <ContactCTA
        title={t("teampage.cta")}
        desc={t("teampage.cta.desc")}
        orbs={<FloatingOrb className="-top-20 right-1/4 w-[400px] h-[400px]" alpha="0.18" />}
      />
    </>
  );
};

export default Team;
