import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Building2, Check, Handshake, Search, Shuffle, Sparkles, Users } from "lucide-react";
import { ValuationForm, type FormState } from "@/components/lealia/form";
import { ThankYouCard } from "@/components/lealia/ThankYouCard";
import { UpgradeCheckout } from "@/components/lealia/checkout/UpgradeCheckout";
import { SampleReport } from "@/components/lealia/SampleReport";
import { ContactCTA } from "@/components/ContactCTA";
import { FloatingOrb } from "@/components/PageHero";
import { AccentTitle } from "@/components/AccentTitle";
import { buildPath } from "@/lib/routing";
import { calcularValuation, type ValuationResult } from "@core/valuation";
import { registarLead } from "@/lib/leads";
import { leadDoFormulario, valuationInputDoFormulario } from "@/components/lealia/submeter-avaliacao";
import { useLanguage } from "@/contexts/LanguageContext";
import { pageCopy } from "@/translations/valuation-page";
import { valuationLandingCopy } from "@/translations/valuation-landing";
import { pushEvent, pushGenerateLead } from "@/lib/tracking/datalayer";
import { getAttribution } from "@/lib/tracking/attribution";

/** Ícones das utilizações, pela ordem de valuation-landing.ts. */
const USE_ICONS = [Handshake, Sparkles, Users, Building2, Shuffle, Search];

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.6, delay },
});

/**
 * Página Avaliação. Abre com as avaliações à medida (sob orçamento, pela equipa); o relatório
 * preliminar online gratuito é a segunda porta de entrada, com o formulário mais abaixo.
 */
export function AvaliacaoTool() {
  const { language } = useLanguage();
  const copy = pageCopy[language];
  const landing = valuationLandingCopy[language];
  const contactPath = buildPath(language, "/contact");
  const [result, setResult] = useState<ValuationResult | null>(null);
  const [empresa, setEmpresa] = useState("");
  const [referencia, setReferencia] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const scrollTo = (ref: React.RefObject<HTMLDivElement | null>) =>
    ref.current?.scrollIntoView({ behavior: "smooth", block: "start" });

  useEffect(() => {
    if (result) scrollTo(resultRef);
  }, [result]);

  const handleSubmit = (data: FormState) => {
    setEmpresa(data.empresa);
    setReferencia(null);
    setLoading(true);
    setResult(null);
    setTimeout(() => {
      const r = calcularValuation(valuationInputDoFormulario(data));
      setResult(r);
      setLoading(false);
      pushEvent("valuation_complete", { form_name: "valuation" });

      void registarLead({ ...leadDoFormulario(data, r), atribuicao: getAttribution() })
        .then((resposta) => {
          setReferencia(resposta?.ref ?? null);
          if (resposta?.ok) {
            pushEvent("report_request", { form_name: "valuation" });
            pushGenerateLead("valuation_form");
          }
        })
        .catch((e) => {
          pushEvent("form_error", { form_name: "valuation" });
          console.error("Falha ao registar lead", e);
        });
    }, 1400);
  };

  return (
    <div>
      {/* Topo */}
      <section className="relative overflow-hidden" style={{ background: "var(--gradient-hero)" }}>
        <FloatingOrb className="-top-32 -right-24 w-[460px] h-[460px]" alpha="0.16" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
          <span className="eyebrow">{landing.hero.eyebrow}</span>
          <h1 className="section-title mt-6 max-w-4xl text-4xl leading-[1.08] md:text-6xl lg:text-7xl">
            {landing.hero.title}
            <span className="serif-accent text-accent">{landing.hero.titleAccent}</span>
          </h1>
          <p className="mt-8 max-w-2xl text-base leading-relaxed font-light text-muted-foreground md:text-lg">
            {landing.hero.lead}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link className="btn-primary inline-flex items-center" to={contactPath}>
              {landing.hero.ctaPrimary}
              <ArrowRight aria-hidden className="ml-2 h-4 w-4" />
            </Link>
            <button className="btn-outline" onClick={() => scrollTo(formRef)}>
              {landing.hero.ctaSecondary}
            </button>
          </div>
        </div>
      </section>

      {/* Duas formas de começar */}
      <section aria-labelledby="valuation-paths" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
        <motion.h2 {...reveal()} id="valuation-paths" className="section-title text-3xl md:text-5xl">
          <AccentTitle text={landing.paths.heading} accent="tail" />
        </motion.h2>
        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {/* À medida: em destaque */}
          <motion.article
            {...reveal(0.05)}
            className="on-dark relative flex flex-col overflow-hidden rounded-2xl p-8 md:p-10 lg:col-span-7"
            style={{ background: "var(--gradient-dark)" }}
          >
            <span className="w-fit rounded-full border border-accent/60 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-accent">
              {landing.paths.bespoke.tag}
            </span>
            <h3 className="mt-6 font-heading text-3xl font-light text-primary-foreground md:text-4xl">
              {landing.paths.bespoke.title}
            </h3>
            <p className="mt-4 max-w-xl font-light leading-relaxed text-primary-foreground/75">{landing.paths.bespoke.text}</p>
            <ul className="mt-8 space-y-4">
              {landing.paths.bespoke.bullets.map((b) => (
                <li key={b} className="flex gap-3 font-light leading-relaxed text-primary-foreground/85">
                  <Check aria-hidden className="mt-1 h-4 w-4 shrink-0 text-accent" />
                  {b}
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-10">
              <Link to={contactPath} className="btn-gold group inline-flex items-center">
                {landing.paths.bespoke.cta}
                <ArrowRight aria-hidden className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.article>

          {/* Online gratuito */}
          <motion.article {...reveal(0.12)} className="gradient-border flex flex-col p-8 md:p-10 lg:col-span-5">
            <span className="w-fit rounded-full border border-border px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-accent">
              {landing.paths.online.tag}
            </span>
            <h3 className="mt-6 font-heading text-3xl font-light text-primary md:text-4xl">{landing.paths.online.title}</h3>
            <p className="mt-4 font-light leading-relaxed text-muted-foreground">{landing.paths.online.text}</p>
            <ul className="mt-8 space-y-4">
              {landing.paths.online.bullets.map((b) => (
                <li key={b} className="flex gap-3 font-light leading-relaxed text-foreground/85">
                  <Check aria-hidden className="mt-1 h-4 w-4 shrink-0 text-accent" />
                  {b}
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-10">
              <button onClick={() => scrollTo(formRef)} className="btn-outline group inline-flex items-center">
                {landing.paths.online.cta}
                <ArrowRight aria-hidden className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </motion.article>
        </div>
      </section>

      {/* Para que serve uma avaliação */}
      <section aria-labelledby="valuation-uses" className="border-y border-border bg-secondary/40">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
          <motion.div {...reveal()}>
            <p className="eyebrow">{landing.uses.eyebrow}</p>
            <h2 id="valuation-uses" className="section-title mt-5 text-3xl md:text-5xl">
              <AccentTitle text={landing.uses.heading} accent="tail" />
            </h2>
          </motion.div>
          <div className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {landing.uses.items.map((u, i) => {
              const Icon = USE_ICONS[i] ?? Check;
              return (
                <motion.div key={u.t} {...reveal(i * 0.05)} className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-accent/40 text-accent">
                    <Icon aria-hidden className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-heading text-xl text-primary">{u.t}</h3>
                    <p className="mt-2 text-sm font-light leading-relaxed text-muted-foreground">{u.d}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Como trabalhamos (à medida) */}
      <section aria-labelledby="valuation-process" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
        <motion.div {...reveal()}>
          <p className="eyebrow">{landing.process.eyebrow}</p>
          <h2 id="valuation-process" className="section-title mt-5 text-3xl md:text-5xl">
            <AccentTitle text={landing.process.heading} accent="tail" />
          </h2>
        </motion.div>
        <ol className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {landing.process.steps.map((s, i) => (
            <motion.li key={s.n} {...reveal(i * 0.08)} className="relative border-t border-accent/50 pt-6">
              <span className="num-index">{s.n}</span>
              <h3 className="mt-3 font-heading text-2xl text-primary">{s.t}</h3>
              <p className="mt-3 text-sm font-light leading-relaxed text-muted-foreground">{s.d}</p>
            </motion.li>
          ))}
        </ol>
        <motion.div {...reveal(0.2)} className="mt-14">
          <Link to={contactPath} className="btn-primary inline-flex items-center">
            {landing.paths.bespoke.cta}
            <ArrowRight aria-hidden className="ml-2 h-4 w-4" />
          </Link>
        </motion.div>
      </section>

      {/* Relatório preliminar online: passos e formulário */}
      <section ref={formRef} className="scroll-mt-24 border-y border-border bg-secondary/50">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow justify-center">{landing.online.eyebrow}</p>
            <h2 className="section-title mt-5 text-3xl md:text-5xl">{landing.online.heading}</h2>
            <p className="mt-6 text-base font-light leading-relaxed text-muted-foreground md:text-lg">{landing.online.lead}</p>
          </div>
          <ol className="mx-auto mt-12 grid max-w-5xl gap-4 md:grid-cols-3">
            {copy.howItWorks.steps.map((s) => (
              <li key={s.n} className="rounded-xl border border-border bg-background/70 p-5">
                <span className="num-index">{s.n}</span>
                <p className="mt-2 font-heading text-lg text-primary">{s.t}</p>
              </li>
            ))}
          </ol>
          <div className="mt-16">
            <ValuationForm onSubmit={handleSubmit} />
          </div>
        </div>
      </section>

      {/* Confirmação */}
      {(loading || result) && (
        <section ref={resultRef} className="scroll-mt-24">
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
            {loading ? (
              <p className="serif-accent text-center text-2xl text-muted-foreground">{copy.loading}</p>
            ) : (
              result &&
              (result.ok ? (
                <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
                  <ThankYouCard empresa={empresa} calculoPossivel />
                  <div className="lg:border-l lg:border-border lg:pl-16">
                    <UpgradeCheckout
                      referencia={referencia}
                      reportUrl={referencia ? `/${referencia}` : null}
                      layout="stacked"
                    />
                  </div>
                </div>
              ) : (
                <div className="mx-auto max-w-2xl">
                  <ThankYouCard empresa={empresa} calculoPossivel={result.ok} />
                </div>
              ))
            )}
          </div>
        </section>
      )}

      {/* Exemplo do relatório completo */}
      <section className="scroll-mt-24">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
          <p className="eyebrow">{copy.sampleSection.eyebrow}</p>
          <h2 className="section-title mt-5 max-w-2xl text-3xl md:text-5xl">{copy.sampleSection.heading}</h2>
          <div className="mt-12">
            <SampleReport />
          </div>
        </div>
      </section>

      <ContactCTA
        title={landing.final.title}
        desc={landing.final.desc}
        orbs={<FloatingOrb className="-top-20 left-1/3 w-[400px] h-[400px]" alpha="0.18" />}
      />
    </div>
  );
}
