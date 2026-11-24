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

const Team = () => {
  const { t, language } = useLanguage();
  const mapCopy = teamMapCopy[language];
  const teamMembers = TEAM.map((m) => ({
    ...m,
    role: t("teampage.role"),
    linkedin: linkedinUrl(m),
    linkedinPath: `/${m.linkedinHandle}`,
    bio: [1, 2, 3, 4].map((p) => t(`${m.bioKey}.p${p}`)),
  }));

  return (
    <>
      <SEOHead slug="team" />

      {/* Editorial Hero */}
      <PageHero
        eyebrow={t("nav.team")}
        title={t("teampage.title")}
        orbs={<FloatingOrb className="-top-32 -left-20 w-[460px] h-[460px]" alpha="0.16" />}
      >
        <p className="text-lg md:text-xl text-muted-foreground font-body font-light leading-relaxed max-w-3xl">
          {t("teampage.intro")}
        </p>
      </PageHero>

      {/* Team Members */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-28 md:space-y-40">
          {teamMembers.map((member, index) => {
            const isEven = index % 2 === 0;

            const imageBlock = (
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9 }}
                className="relative group"
              >
                <div
                  className={`absolute -inset-4 rounded-2xl blur-2xl transition-opacity duration-700 group-hover:opacity-100 opacity-60 ${
                    isEven
                      ? "bg-gradient-to-br from-accent/25 to-transparent"
                      : "bg-gradient-to-bl from-primary/15 to-accent/15"
                  }`}
                />
                <div className="relative overflow-hidden rounded-2xl shadow-[var(--shadow-elegant)]">
                  <img
                    src={member.image}
                    alt={member.name}
                    width={1206}
                    height={1206}
                    loading="lazy"
                    decoding="async"
                    className="w-full aspect-[4/5] object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent" />
                </div>
              </motion.div>
            );

            const contactsBlock = (
              <div className="flex flex-col gap-6 pt-6 border-t border-border/60">
                <a
                  href={`mailto:${member.email}`}
                  className="group flex items-center gap-3 text-sm text-foreground hover:text-accent transition-colors"
                >
                  <Mail className="w-4 h-4 text-accent" />
                  <span className="font-body link-underline break-all">{member.email}</span>
                </a>
                <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 text-sm text-foreground hover:text-accent transition-colors"
                >
                  <Linkedin className="w-4 h-4 text-accent" />
                  <span className="font-body link-underline">{member.linkedinPath}</span>
                </a>
              </div>
            );

            const nameBlock = (
              <>
                <span className="eyebrow mb-5">{t("teampage.role")}</span>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-light text-primary tracking-tight mt-4 mb-3 leading-tight">
                  {member.name}
                </h2>
                <p className="serif-accent text-lg md:text-xl text-accent">{member.role}</p>
              </>
            );

            const bioBlock = (
              <div className="space-y-5 font-body font-light text-muted-foreground leading-relaxed">
                {member.bio.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            );

            return (
              <motion.article
                id={member.id}
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
              >
                {/* Small screens: name/role -> image -> contacts -> bio */}
                <div className="sm:hidden flex flex-col gap-8">
                  <div>{nameBlock}</div>
                  <div>{imageBlock}</div>
                  {contactsBlock}
                  {bioBlock}
                </div>

                {/* sm+ alternating two-column layout */}
                <div className="hidden sm:grid sm:grid-cols-12 sm:gap-8 lg:gap-16 sm:items-center">
                  {isEven ? (
                    <>
                      <div className="sm:col-span-5 flex flex-col gap-8">
                        {imageBlock}
                        {contactsBlock}
                      </div>
                      <div className="sm:col-span-7">
                        {nameBlock}
                        <div className="mt-8">{bioBlock}</div>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="sm:col-span-7">
                        {nameBlock}
                        <div className="mt-8">{bioBlock}</div>
                      </div>
                      <div className="sm:col-span-5 flex flex-col gap-8">
                        {imageBlock}
                        {contactsBlock}
                      </div>
                    </>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* Onde os sócios já conduziram transações */}
      <section aria-labelledby="track-record-title" className="relative pb-20 md:pb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start pt-16 md:pt-20 border-t border-border/60"
          >
            <div className="lg:col-span-6">
              <span className="eyebrow">{mapCopy.eyebrow}</span>
              <h2 id="track-record-title" className="mt-6 text-3xl md:text-4xl lg:text-[2.75rem] font-heading font-light text-primary tracking-tight leading-tight">
                <AccentTitle text={mapCopy.title} />
              </h2>
            </div>
            <p className="lg:col-span-6 lg:pt-14 text-lg text-muted-foreground font-body font-light leading-relaxed">{mapCopy.body}</p>
          </motion.div>
          {/* Mapa a toda a largura do contentor */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8 }}
            className="mt-12 md:mt-16"
          >
            <TrackRecordMap copy={mapCopy} />
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <ContactCTA
        title={t("teampage.cta")}
        desc={t("teampage.cta.desc")}
        orbs={<FloatingOrb className="-top-20 right-1/4 w-[400px] h-[400px]" alpha="0.18" />}
      />
    </>
  );
};

export default Team;
