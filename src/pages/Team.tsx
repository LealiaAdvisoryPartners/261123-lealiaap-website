import { motion } from "framer-motion";
import { Mail, Linkedin, GraduationCap } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import SEOHead from "@/components/SEOHead";
import { PageHero, FloatingOrb } from "@/components/PageHero";
import { ContactCTA } from "@/components/ContactCTA";
import { AccentTitle } from "@/components/AccentTitle";
import { PendingText, showContent } from "@/components/PendingText";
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

const label = "text-xs tracking-[0.2em] uppercase font-heading";

/**
 * Página Equipa, desenhada para os dois sócios terem o mesmo peso: cada secção põe-nos lado a lado
 * (empilhados no telemóvel), com a mesma estrutura e o mesmo número de elementos.
 *
 * Conteúdo por preencher (placeholders [ ] em translations/team-profile.ts) só aparece em dev.
 * Em produção, cada bloco com placeholders esconde-se para os DOIS sócios ao mesmo tempo,
 * para a página nunca ficar desequilibrada.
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
  const all = partners.map((p) => p.profile);

  // Cada bloco aparece para os dois sócios ou para nenhum.
  const showStats = showContent(...all.flatMap((p) => p.stats.map((s) => s.value)));
  const showYears = showContent(...all.flatMap((p) => p.timeline.map((s) => s.period)));
  const showDeals = showContent(...all.flatMap((p) => [p.deal.meta, p.deal.challenge, p.deal.outcome]));
  const education = (p: (typeof all)[number]) => p.education.filter((e) => showContent(e.degree, e.school));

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

      {/* 1. Cartões dos sócios */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-10 lg:gap-16">
          {partners.map((p, index) => (
            <motion.article key={p.id} id={p.id} {...reveal(index * 0.12)} className="flex flex-col scroll-mt-28">
              <div className="relative group w-full max-w-[18rem] lg:max-w-[20rem]">
                <div className="absolute -inset-4 rounded-2xl blur-2xl opacity-60 transition-opacity duration-700 group-hover:opacity-100 bg-gradient-to-br from-accent/20 to-transparent" />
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
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent" />
                </div>
              </div>

              <span className="eyebrow mt-10">{t("teampage.role")}</span>
              <h2 className="mt-4 text-3xl md:text-4xl lg:text-[2.6rem] font-heading font-light text-primary tracking-tight leading-tight">
                {p.name}
              </h2>
              <p className="mt-5 font-body font-light text-muted-foreground leading-relaxed text-lg">{p.intro}</p>

              {/* mt-auto: números e contactos alinham pela base nos dois cartões */}
              {showStats ? (
                <dl className="mt-auto pt-8 grid grid-cols-2 gap-4">
                  {p.profile.stats.map((s) => (
                    <div key={s.label} className="gradient-border flex flex-col-reverse gap-2 p-5 md:p-6">
                      <dt className="text-sm font-body font-light text-muted-foreground">{s.label}</dt>
                      <dd className="font-heading font-light text-primary text-4xl md:text-5xl leading-none tracking-tight">
                        <PendingText text={s.value} />
                      </dd>
                    </div>
                  ))}
                </dl>
              ) : (
                <div className="mt-auto" />
              )}

              <div className="pt-8">
                <div className="flex flex-col gap-4 pt-6 border-t border-border/60">
                  <a
                    href={`mailto:${p.email}`}
                    className="flex items-center gap-3 text-sm text-foreground hover:text-accent transition-colors"
                  >
                    <Mail aria-hidden className="w-4 h-4 text-accent" />
                    <span className="font-body link-underline break-all">{p.email}</span>
                  </a>
                  <a
                    href={p.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-sm text-foreground hover:text-accent transition-colors"
                  >
                    <Linkedin aria-hidden className="w-4 h-4 text-accent" />
                    <span className="font-body link-underline">{p.linkedinPath}</span>
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* 2. Percurso: linha do tempo e formação */}
      <section aria-labelledby="team-path-title" className="py-20 md:py-28 bg-secondary/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...reveal()} className="mb-14 md:mb-16">
            <span className="eyebrow">{profile.pathEyebrow}</span>
            <h2 id="team-path-title" className="section-title mt-4 max-w-3xl">
              <AccentTitle text={profile.pathTitle} accent="tail" />
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-10 lg:gap-16">
            {partners.map((p, index) => (
              <motion.div key={p.id} {...reveal(index * 0.12)} className="flex flex-col">
                <h3 className="font-heading text-xl text-primary">{p.name}</h3>

                <ol className="mt-8 relative border-l border-accent/40 ml-1.5 space-y-8">
                  {p.profile.timeline.map((step, i) => {
                    const isLast = i === p.profile.timeline.length - 1;
                    return (
                      <li key={step.org} className="relative pl-8">
                        <span
                          aria-hidden="true"
                          className={`absolute -left-[7px] top-1.5 h-3 w-3 rounded-full ring-4 ring-secondary ${
                            isLast ? "bg-accent" : "bg-background border border-accent"
                          }`}
                        />
                        {showYears && (
                          <p className={`${label} text-accent mb-1.5`}>
                            <PendingText text={step.period} />
                          </p>
                        )}
                        <p className="font-heading text-lg text-primary">{step.org}</p>
                        <p className="mt-1 text-sm font-body font-light text-muted-foreground leading-relaxed">{step.role}</p>
                      </li>
                    );
                  })}
                </ol>

                <div className="mt-auto pt-10">
                  <p className={`${label} text-muted-foreground`}>{profile.educationLabel}</p>
                  <ul className="mt-4 grid grid-cols-1 gap-3">
                    {education(p.profile).map((e) => (
                      <li key={e.degree} className="flex gap-3 rounded-xl border border-border bg-background/70 p-4">
                        <GraduationCap aria-hidden="true" className="w-5 h-5 shrink-0 text-accent mt-0.5" />
                        <span>
                          <span className="block font-heading text-sm text-primary">
                            <PendingText text={e.degree} />
                          </span>
                          <span className="block mt-1 text-xs font-body font-light text-muted-foreground leading-snug">
                            <PendingText text={e.school} />
                          </span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Transação marcante (sem setor nem nomes); só aparece quando as duas estiverem escritas */}
      {showDeals && (
        <section aria-labelledby="team-deal-title" className="py-20 md:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div {...reveal()} className="mb-14 md:mb-16">
              <span className="eyebrow">{profile.dealEyebrow}</span>
              <h2 id="team-deal-title" className="section-title mt-4 max-w-3xl">
                <AccentTitle text={profile.dealTitle} accent="tail" />
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10">
              {partners.map((p, index) => (
                <motion.article key={p.id} {...reveal(index * 0.12)} className="gradient-border flex flex-col p-7 md:p-9">
                  <p className="font-heading text-primary text-lg">{p.name}</p>
                  <p className="mt-2 text-sm font-heading text-accent tracking-wide">
                    <PendingText text={p.profile.deal.meta} />
                  </p>
                  <div className="mt-6 pt-6 border-t border-border space-y-5">
                    <div>
                      <p className={`${label} text-muted-foreground`}>{profile.dealChallenge}</p>
                      <p className="mt-2 font-body font-light text-foreground leading-relaxed">
                        <PendingText text={p.profile.deal.challenge} />
                      </p>
                    </div>
                    <div>
                      <p className={`${label} text-muted-foreground`}>{profile.dealOutcome}</p>
                      <p className="mt-2 font-body font-light text-foreground leading-relaxed">
                        <PendingText text={p.profile.deal.outcome} />
                      </p>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4. Onde os sócios já conduziram transações */}
      <section aria-labelledby="track-record-title" className={`relative pb-20 md:pb-28 ${showDeals ? "" : "pt-20 md:pt-28"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            {...reveal()}
            className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start ${showDeals ? "pt-16 md:pt-20 border-t border-border/60" : ""}`}
          >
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
