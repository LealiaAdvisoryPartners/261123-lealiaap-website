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

/**
 * Rubricas: basta pôr src/assets/signatures/<id do sócio>.png (ou .svg/.webp), com fundo transparente,
 * por exemplo ricardo-nascimento-ferreira.png. Aparecem por baixo do texto na primeira pessoa.
 */
const SIGNATURES = import.meta.glob("../assets/signatures/*.{png,svg,webp}", {
  eager: true,
  import: "default",
}) as Record<string, string>;
const signatureFor = (id: string) =>
  Object.entries(SIGNATURES).find(([path]) => path.includes(`/${id}.`))?.[1];

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.7, delay },
});

const label = "text-[11px] tracking-[0.2em] uppercase font-heading";

/**
 * Página Equipa: um perfil por sócio, lado a lado e com a mesma estrutura, onde cada um fala de si
 * (texto na primeira pessoa e rubrica). O percurso fica dentro do perfil, em lista compacta, para o
 * passado não pesar mais do que o presente.
 *
 * Conteúdo por preencher (placeholders [ ] em translations/team-profile.ts) só aparece em dev.
 * Em produção, cada bloco com placeholders esconde-se para os DOIS sócios ao mesmo tempo.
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
    signature: signatureFor(m.id),
  }));
  const all = partners.map((p) => p.profile);

  // Cada bloco aparece para os dois sócios ou para nenhum.
  const showStatements = showContent(...all.map((p) => p.statement));
  const showStats = showContent(...all.flatMap((p) => p.stats.map((s) => s.value)));
  const showYears = showContent(...all.flatMap((p) => p.timeline.map((s) => s.period)));
  const showDeals = showContent(...all.flatMap((p) => [p.deal.meta, p.deal.challenge, p.deal.outcome]));
  const education = (p: (typeof all)[number]) => p.education.filter((e) => showContent(e.degree, e.school));

  // Os dois perfis partilham as mesmas linhas (CSS subgrid): cada bloco começa à mesma altura nos dois,
  // mesmo que um nome ou uma apresentação ocupe mais linhas. 4 blocos fixos + os opcionais.
  const rows = 4 + (showStatements ? 1 : 0) + (showStats ? 1 : 0);
  const gridRows = { 4: "md:grid-rows-[repeat(4,auto)]", 5: "md:grid-rows-[repeat(5,auto)]", 6: "md:grid-rows-[repeat(6,auto)]" }[rows];
  const rowSpan = { 4: "md:row-span-4", 5: "md:row-span-5", 6: "md:row-span-6" }[rows];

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
        <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-y-20 md:gap-y-0 md:gap-x-10 lg:gap-x-16 ${gridRows}`}>
          {partners.map((p, index) => (
            <motion.article key={p.id} id={p.id} {...reveal(index * 0.12)} className={`flex flex-col md:grid md:grid-rows-subgrid ${rowSpan} scroll-mt-28`}>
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

              {/* Nas minhas palavras + rubrica */}
              {showStatements && (
                <figure className="mt-8 rounded-2xl bg-secondary/50 p-6 md:p-8">
                  <p className={`${label} text-accent`}>{profile.statementLabel}</p>
                  <blockquote className="mt-4 font-heading font-light italic text-xl md:text-[1.35rem] leading-relaxed text-primary">
                    <PendingText text={p.profile.statement} />
                  </blockquote>
                  <figcaption className="mt-6">
                    {p.signature ? (
                      <img src={p.signature} alt={p.name} className="h-12 w-auto opacity-90 dark:invert" loading="lazy" />
                    ) : (
                      <span className="font-heading text-sm text-muted-foreground">— {p.name.split(" ")[0]}</span>
                    )}
                  </figcaption>
                </figure>
              )}

              {showStats && (
                <dl className="mt-8 grid grid-cols-2 gap-4">
                  {p.profile.stats.map((s) => (
                    <div key={s.label} className="gradient-border flex flex-col-reverse gap-2 p-5">
                      <dt className="text-sm font-body font-light text-muted-foreground">{s.label}</dt>
                      <dd className="font-heading font-light text-primary text-4xl leading-none tracking-tight">
                        <PendingText text={s.value} />
                      </dd>
                    </div>
                  ))}
                </dl>
              )}

              {/* Percurso e formação, compactos */}
              <div className="mt-10 grid grid-cols-1 gap-8 border-t border-border/60 pt-8 lg:grid-cols-5">
                <div className="lg:col-span-3">
                  <p className={`${label} text-muted-foreground`}>{profile.pathEyebrow}</p>
                  <ol className="mt-4 space-y-3">
                    {p.profile.timeline.map((step, i) => (
                      <li key={step.org} className="flex gap-3">
                        <span
                          aria-hidden="true"
                          className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${i === p.profile.timeline.length - 1 ? "bg-accent" : "bg-accent/40"}`}
                        />
                        <span className="text-sm leading-snug">
                          {showYears && (
                            <span className="mr-2 font-heading text-accent">
                              <PendingText text={step.period} />
                            </span>
                          )}
                          <span className="font-heading text-primary">{step.org}</span>
                          <span className="block font-light text-muted-foreground">{step.role}</span>
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
                <div className="lg:col-span-2">
                  <p className={`${label} text-muted-foreground`}>{profile.educationLabel}</p>
                  <ul className="mt-4 space-y-3">
                    {education(p.profile).map((e) => (
                      <li key={e.degree} className="flex gap-3 text-sm leading-snug">
                        <GraduationCap aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                        <span>
                          <span className="block font-heading text-primary">
                            <PendingText text={e.degree} />
                          </span>
                          <span className="block font-light text-muted-foreground">
                            <PendingText text={e.school} />
                          </span>
                        </span>
                      </li>
                    ))}
                  </ul>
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

      {/* Transação marcante (sem setor nem nomes); só aparece quando as duas estiverem escritas */}
      {showDeals && (
        <section aria-labelledby="team-deal-title" className="py-20 md:py-28 bg-secondary/40">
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
