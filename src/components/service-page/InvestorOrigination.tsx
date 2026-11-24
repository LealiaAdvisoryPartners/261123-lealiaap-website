import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Building2, Check, Compass, Landmark, Users } from "lucide-react";
import { AccentTitle } from "@/components/AccentTitle";
import { FloatingOrb } from "@/components/PageHero";
import { Field, LABEL_CLASS } from "@/components/contact/Field";
import { useLanguage } from "@/contexts/LanguageContext";
import { buildPath } from "@/lib/routing";
import { registarInvestidor } from "@/lib/investor";
import { pushEvent, pushGenerateLead } from "@/lib/tracking/datalayer";
import { investorOriginationCopy } from "@/translations/investor-origination";
import {
  INVESTOR_GEOGRAPHIES,
  INVESTOR_LIMITS,
  INVESTOR_SECTORS,
  INVESTOR_SIZES,
  INVESTOR_STAKES,
  INVESTOR_TYPES,
  isInvestorEmail,
  isInvestorName,
  isInvestorPhone,
  type InvestorGeography,
  type InvestorSector,
  type InvestorSize,
  type InvestorStake,
  type InvestorType,
} from "@core/investor-profile";

const EASE = [0.16, 1, 0.3, 1] as const;
const FORM_NAME = "investor";
const H2 = "mt-6 text-3xl md:text-4xl lg:text-[2.75rem] font-heading font-light text-primary tracking-tight leading-tight";

const TYPE_ICONS: Record<InvestorType, typeof Landmark> = {
  private_equity: Landmark,
  search_fund: Compass,
  family_office: Users,
  strategic: Building2,
};

type Values = {
  tipo: InvestorType | "";
  nome: string;
  entidade: string;
  email: string;
  telefone: string;
  setores: InvestorSector[];
  setorOutro: string;
  dimensoes: InvestorSize[];
  geografia: InvestorGeography | "";
  participacao: InvestorStake | "";
  contexto: string;
};
type Validated = "tipo" | "nome" | "email" | "telefone";
type Errors = Partial<Record<Validated, string>>;
type Status = "idle" | "sending" | "sent" | "error";

/** Ordem do foco no primeiro erro. */
const VALIDATED: Validated[] = ["tipo", "nome", "email", "telefone"];
const EMPTY: Values = {
  tipo: "",
  nome: "",
  entidade: "",
  email: "",
  telefone: "",
  setores: [],
  setorOutro: "",
  dimensoes: [],
  geografia: "",
  participacao: "",
  contexto: "",
};

type ErrorCopy = { type: string; name: string; email: string; phone: string };

function fieldError(name: Validated, v: Values, e: ErrorCopy): string | undefined {
  if (name === "tipo" && !v.tipo) return e.type;
  if (name === "nome" && !isInvestorName(v.nome)) return e.name;
  if (name === "email" && !isInvestorEmail(v.email)) return e.email;
  if (name === "telefone" && !isInvestorPhone(v.telefone.trim())) return e.phone;
  return undefined;
}

/** Grupo de escolhas (fieldset + legend) com ajuda e erro ligados por aria-describedby. */
function ChoiceGroup({
  id,
  legend,
  hint,
  error,
  className = "",
  children,
}: {
  id: string;
  legend: ReactNode;
  hint?: string;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
  return (
    <fieldset aria-describedby={describedBy} className={`min-w-0 ${className}`}>
      <legend className={`${LABEL_CLASS} mb-3 ${error ? "text-destructive" : "text-muted-foreground"}`}>{legend}</legend>
      {children}
      {hint && (
        <p id={`${id}-hint`} className="mt-2 text-xs font-light text-muted-foreground">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm font-medium text-destructive">
          {error}
        </p>
      )}
    </fieldset>
  );
}

/** Pastilha selecionável: input nativo (checkbox ou radio) escondido, com o aspeto na pastilha ao lado. */
function Chip({
  type,
  name,
  value,
  label,
  checked,
  onChange,
  onClick,
}: {
  type: "checkbox" | "radio";
  name: string;
  value: string;
  label: string;
  checked: boolean;
  onChange: () => void;
  onClick?: () => void;
}) {
  return (
    <label className="relative inline-flex cursor-pointer">
      <input
        type={type}
        name={name}
        value={value}
        checked={checked}
        onChange={onChange}
        onClick={onClick}
        className="peer sr-only"
      />
      <span
        className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-sm font-light leading-none transition-colors duration-300 peer-focus-visible:ring-2 peer-focus-visible:ring-accent peer-focus-visible:ring-offset-2 ${
          checked
            ? "border-accent bg-accent/15 text-primary"
            : "border-input bg-card text-foreground/80 hover:border-accent/50 hover:text-primary"
        }`}
      >
        {checked && <Check className="h-3.5 w-3.5 text-accent" aria-hidden />}
        {label}
      </span>
    </label>
  );
}

/**
 * Secção "Para investidores" (página M&A Buy-side): os quatro tipos de investidor são
 * o primeiro passo de um formulário curto de perfil, enviado para a edge function
 * registo-investidor (e-mail interno à equipa; nada é gravado na base de dados).
 */
export function InvestorOrigination({ className = "" }: { className?: string }) {
  const { language } = useLanguage();
  const c = investorOriginationCopy[language];
  const f = c.form;
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;

  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [hp, setHp] = useState("");
  const controls = useRef<Partial<Record<Validated, HTMLInputElement | null>>>({});
  const sucessoRef = useRef<HTMLHeadingElement>(null);
  const submetido = useRef(false);
  const iniciado = useRef(false);

  useEffect(() => {
    if (status === "sent") sucessoRef.current?.focus();
  }, [status]);

  const onStart = () => {
    if (iniciado.current) return;
    iniciado.current = true;
    pushEvent("form_start", { form_name: FORM_NAME });
  };

  const update = (patch: Partial<Values>) => {
    const next = { ...values, ...patch };
    setValues(next);
    // Depois da primeira tentativa de envio, cada alteração volta a validar os campos obrigatórios.
    if (submetido.current) {
      setErrors((errs) => {
        const out = { ...errs };
        for (const k of Object.keys(patch) as (keyof Values)[]) {
          if ((VALIDATED as string[]).includes(k)) out[k as Validated] = fieldError(k as Validated, next, f.errors);
        }
        return out;
      });
    }
    if (status === "error") setStatus("idle");
  };

  const toggle = <T extends string>(key: "setores" | "dimensoes", value: T) => {
    const atual = values[key] as T[];
    update({ [key]: atual.includes(value) ? atual.filter((x) => x !== value) : [...atual, value] } as Partial<Values>);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    submetido.current = true;
    const next: Errors = {};
    for (const name of VALIDATED) {
      const erro = fieldError(name, values, f.errors);
      if (erro) next[name] = erro;
    }
    setErrors(next);
    const primeiro = VALIDATED.find((name) => next[name]);
    if (primeiro || !values.tipo) {
      pushEvent("form_error", { form_name: FORM_NAME });
      if (primeiro) controls.current[primeiro]?.focus();
      return;
    }

    setStatus("sending");
    try {
      const r = await registarInvestidor({
        tipo: values.tipo,
        nome: values.nome.trim(),
        entidade: values.entidade.trim(),
        email: values.email.trim(),
        telefone: values.telefone.trim(),
        setores: values.setores,
        setorOutro: values.setores.includes("outro") ? values.setorOutro.trim() : "",
        dimensoes: values.dimensoes,
        geografia: values.geografia,
        participacao: values.participacao,
        contexto: values.contexto.trim(),
        idioma: language,
        hp,
      });
      if (!r?.ok) throw new Error(r?.error ?? "request_failed");
      pushEvent("form_submit", { form_name: FORM_NAME });
      pushGenerateLead("investor_form");
      setStatus("sent");
    } catch {
      pushEvent("form_error", { form_name: FORM_NAME });
      setStatus("error");
    }
  };

  const tipoEscolhido = values.tipo ? c.types[values.tipo].title : null;

  return (
    <section aria-labelledby="investor-origination-title" className={`relative overflow-hidden py-20 md:py-28 ${className}`}>
      <FloatingOrb className="-top-40 -right-40 w-[460px] h-[460px]" alpha="0.12" />
      <FloatingOrb className="bottom-0 -left-48 w-[420px] h-[420px]" color="primary" alpha="0.05" animationDelay="3s" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Abertura */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: EASE }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start"
        >
          <div className="lg:col-span-5">
            <span className="eyebrow">{c.eyebrow}</span>
            <h2 id="investor-origination-title" className={H2}>
              <AccentTitle text={c.title} />
            </h2>
          </div>
          <div className="lg:col-span-7 lg:pt-14">
            <div className="space-y-4 text-lg text-muted-foreground font-body font-light leading-relaxed">
              {c.intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <ol className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
              {c.how.map((passo, i) => (
                <li key={passo} className="flex items-baseline gap-3 border-t border-accent/30 pt-4 sm:block">
                  <span className="serif-accent text-2xl text-accent leading-none" aria-hidden>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm font-body text-primary/90 leading-snug sm:mt-3 sm:block">{passo}</span>
                </li>
              ))}
            </ol>
          </div>
        </motion.div>

        {status === "sent" ? (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            role="status"
            className="gradient-border mt-12 md:mt-16 rounded-2xl p-8 md:p-12 text-center"
            style={{ boxShadow: "var(--shadow-elegant)" }}
          >
            <span aria-hidden className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-accent/15 text-accent">
              <Check className="h-6 w-6" />
            </span>
            <h3 ref={sucessoRef} tabIndex={-1} className="mt-6 font-heading text-2xl md:text-3xl font-light text-primary outline-none">
              {f.successTitle}
            </h3>
            <p className="mt-3 mx-auto max-w-xl text-base md:text-lg font-light leading-relaxed text-muted-foreground">{f.successText}</p>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} onFocusCapture={onStart} noValidate className="mt-12 md:mt-16">
            {/* Passo 1: tipo de investidor */}
            <fieldset
              aria-describedby={errors.tipo ? id("tipo-error") : undefined}
              className="min-w-0"
            >
              <legend className={`${LABEL_CLASS} mb-5 ${errors.tipo ? "text-destructive" : "text-muted-foreground"}`}>
                {c.typeLegend} *
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
                {INVESTOR_TYPES.map((tipo, i) => {
                  const Icon = TYPE_ICONS[tipo];
                  const ativo = values.tipo === tipo;
                  return (
                    <motion.label
                      key={tipo}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: i * 0.07, ease: EASE }}
                      className="relative block h-full cursor-pointer"
                    >
                      <input
                        ref={
                          i === 0
                            ? (el) => {
                                controls.current.tipo = el;
                              }
                            : undefined
                        }
                        type="radio"
                        name="tipo"
                        value={tipo}
                        checked={ativo}
                        onChange={() => update({ tipo })}
                        className="peer sr-only"
                      />
                      <span
                        className={`group flex h-full flex-col rounded-[var(--radius)] border p-6 transition-all duration-500 peer-focus-visible:ring-2 peer-focus-visible:ring-accent peer-focus-visible:ring-offset-2 ${
                          ativo
                            ? "border-accent bg-card shadow-[var(--shadow-gold)] -translate-y-1"
                            : `bg-card/70 hover:bg-card hover:-translate-y-1 hover:border-accent/40 hover:shadow-[var(--shadow-soft)] ${
                                errors.tipo ? "border-destructive/50" : "border-border/70"
                              }`
                        }`}
                      >
                        <span className="flex items-start justify-between gap-4">
                          <span
                            aria-hidden
                            className={`grid h-11 w-11 shrink-0 place-items-center rounded-full transition-colors duration-500 ${
                              ativo ? "bg-accent text-accent-foreground" : "bg-accent/15 text-accent"
                            }`}
                          >
                            <Icon className="h-5 w-5" />
                          </span>
                          <span
                            aria-hidden
                            className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border transition-colors duration-300 ${
                              ativo ? "border-accent bg-accent text-accent-foreground" : "border-input"
                            }`}
                          >
                            {ativo && <Check className="h-3.5 w-3.5" />}
                          </span>
                        </span>
                        <span className="mt-5 font-heading text-lg md:text-xl font-light text-primary leading-snug">
                          {c.types[tipo].title}
                        </span>
                        <span className="mt-2 text-sm font-body font-light text-muted-foreground leading-relaxed">
                          {c.types[tipo].text}
                        </span>
                      </span>
                    </motion.label>
                  );
                })}
              </div>
              {errors.tipo && (
                <p id={id("tipo-error")} className="mt-3 text-sm font-medium text-destructive">
                  {errors.tipo}
                </p>
              )}
            </fieldset>

            {/* Passo 2: perfil */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, ease: EASE }}
              className="gradient-border mt-8 md:mt-10 rounded-2xl p-6 sm:p-8 md:p-10"
              style={{ boxShadow: "var(--shadow-elegant)" }}
            >
              <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between md:gap-10">
                <div className="min-w-0 max-w-2xl">
                  <h3 className="font-heading text-xl md:text-2xl font-medium text-primary">{f.title}</h3>
                  <p className="mt-1.5 text-sm font-light leading-relaxed text-muted-foreground">{f.text}</p>
                </div>
                <p
                  aria-live="polite"
                  className={`inline-flex max-w-full shrink-0 items-center gap-2 self-start rounded-full border px-4 py-1.5 text-xs uppercase tracking-[0.18em] md:self-auto ${
                    tipoEscolhido ? "border-accent/50 bg-accent/10 text-primary" : "border-dashed border-input text-muted-foreground"
                  }`}
                >
                  {tipoEscolhido ? (
                    <>
                      <Check className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden />
                      <span className="truncate">{tipoEscolhido}</span>
                    </>
                  ) : (
                    <span className="truncate">{f.noType}</span>
                  )}
                </p>
              </div>

              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                <Field id={id("nome")} label={`${f.nameLabel} *`} error={errors.nome}>
                  {(d) => (
                    <input
                      id={id("nome")}
                      ref={(el) => {
                        controls.current.nome = el;
                      }}
                      name="nome"
                      autoComplete="name"
                      maxLength={INVESTOR_LIMITS.nameMax}
                      className="field-input min-w-0"
                      value={values.nome}
                      onChange={(e) => update({ nome: e.target.value })}
                      required
                      aria-invalid={!!errors.nome}
                      aria-describedby={d}
                    />
                  )}
                </Field>
                <Field id={id("entidade")} label={f.companyLabel} hint={f.companyHint}>
                  {(d) => (
                    <input
                      id={id("entidade")}
                      name="entidade"
                      autoComplete="organization"
                      maxLength={INVESTOR_LIMITS.companyMax}
                      className="field-input min-w-0"
                      value={values.entidade}
                      onChange={(e) => update({ entidade: e.target.value })}
                      aria-describedby={d}
                    />
                  )}
                </Field>
                <Field id={id("email")} label={`${f.emailLabel} *`} error={errors.email}>
                  {(d) => (
                    <input
                      id={id("email")}
                      ref={(el) => {
                        controls.current.email = el;
                      }}
                      type="email"
                      name="email"
                      autoComplete="email"
                      inputMode="email"
                      maxLength={254}
                      className="field-input min-w-0"
                      value={values.email}
                      onChange={(e) => update({ email: e.target.value })}
                      required
                      aria-invalid={!!errors.email}
                      aria-describedby={d}
                    />
                  )}
                </Field>
                <Field id={id("telefone")} label={f.phoneLabel} hint={f.phoneHint} error={errors.telefone}>
                  {(d) => (
                    <input
                      id={id("telefone")}
                      ref={(el) => {
                        controls.current.telefone = el;
                      }}
                      type="tel"
                      name="telefone"
                      autoComplete="tel"
                      inputMode="tel"
                      maxLength={24}
                      className="field-input min-w-0"
                      value={values.telefone}
                      onChange={(e) => update({ telefone: e.target.value })}
                      aria-invalid={!!errors.telefone}
                      aria-describedby={d}
                    />
                  )}
                </Field>
              </div>

              <div className="mt-8 border-t border-border/70 pt-8 space-y-8">
                <ChoiceGroup id={id("setores")} legend={f.sectorsLabel} hint={f.sectorsHint}>
                  <div className="flex flex-wrap gap-2">
                    {INVESTOR_SECTORS.map((s) => (
                      <Chip
                        key={s}
                        type="checkbox"
                        name="setores"
                        value={s}
                        label={f.sectors[s]}
                        checked={values.setores.includes(s)}
                        onChange={() => toggle("setores", s)}
                      />
                    ))}
                  </div>
                  {values.setores.includes("outro") && (
                    <div className="mt-4 max-w-md">
                      <Field id={id("setorOutro")} label={f.sectorOtherLabel}>
                        {(d) => (
                          <input
                            id={id("setorOutro")}
                            name="setorOutro"
                            maxLength={INVESTOR_LIMITS.sectorOtherMax}
                            className="field-input min-w-0"
                            value={values.setorOutro}
                            onChange={(e) => update({ setorOutro: e.target.value })}
                            aria-describedby={d}
                          />
                        )}
                      </Field>
                    </div>
                  )}
                </ChoiceGroup>

                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                  <ChoiceGroup id={id("dimensoes")} legend={f.sizeLabel} hint={f.sizeHint}>
                    <div className="flex flex-wrap gap-2">
                      {INVESTOR_SIZES.map((s) => (
                        <Chip
                          key={s}
                          type="checkbox"
                          name="dimensoes"
                          value={s}
                          label={f.sizes[s]}
                          checked={values.dimensoes.includes(s)}
                          onChange={() => toggle("dimensoes", s)}
                        />
                      ))}
                    </div>
                  </ChoiceGroup>
                  <ChoiceGroup id={id("geografia")} legend={f.geographyLabel}>
                    <div className="flex flex-wrap gap-2">
                      {INVESTOR_GEOGRAPHIES.map((g) => (
                        <Chip
                          key={g}
                          type="radio"
                          name="geografia"
                          value={g}
                          label={f.geographies[g]}
                          checked={values.geografia === g}
                          onChange={() => update({ geografia: g })}
                          // Opcional: voltar a carregar na opção escolhida limpa a escolha.
                          onClick={() => {
                            if (values.geografia === g) update({ geografia: "" });
                          }}
                        />
                      ))}
                    </div>
                  </ChoiceGroup>
                  <ChoiceGroup id={id("participacao")} legend={f.stakeLabel}>
                    <div className="flex flex-wrap gap-2">
                      {INVESTOR_STAKES.map((s) => (
                        <Chip
                          key={s}
                          type="radio"
                          name="participacao"
                          value={s}
                          label={f.stakes[s]}
                          checked={values.participacao === s}
                          onChange={() => update({ participacao: s })}
                          onClick={() => {
                            if (values.participacao === s) update({ participacao: "" });
                          }}
                        />
                      ))}
                    </div>
                  </ChoiceGroup>
                </div>

                <Field id={id("contexto")} label={f.contextLabel}>
                  {(d) => (
                    <textarea
                      id={id("contexto")}
                      name="contexto"
                      maxLength={INVESTOR_LIMITS.contextMax}
                      placeholder={f.contextPlaceholder}
                      className="field-input min-h-[120px] min-w-0 resize-y"
                      value={values.contexto}
                      onChange={(e) => update({ contexto: e.target.value })}
                      aria-describedby={d}
                    />
                  )}
                </Field>
              </div>

              {/* honeypot anti-bot */}
              <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
                <label htmlFor={id("hp")}>Website</label>
                <input id={id("hp")} name="website" tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} />
              </div>

              {status === "error" && (
                <div role="alert" className="mt-8 rounded-md border border-destructive/40 bg-destructive/5 p-4">
                  <p className="text-sm font-medium text-destructive">{f.errorTitle}</p>
                  <p className="mt-1 text-sm font-light text-foreground/80">
                    {f.errorText}{" "}
                    <a href="mailto:geral@lealiaap.com" className="font-medium text-primary underline hover:text-accent">
                      geral@lealiaap.com
                    </a>
                    .
                  </p>
                </div>
              )}

              <div className="mt-8 flex flex-col gap-5 border-t border-border/70 pt-8 md:flex-row md:items-center md:justify-between md:gap-10">
                <p className="max-w-xl text-xs font-light leading-relaxed text-muted-foreground">
                  {f.consent}{" "}
                  <Link to={buildPath(language, "/privacy")} className="underline transition-colors hover:text-accent">
                    {f.privacyLink}
                  </Link>
                  .
                </p>
                <button type="submit" className="btn-primary group h-12 w-full shrink-0 md:w-auto" disabled={status === "sending"}>
                  {status === "sending" ? f.sending : f.submit}
                  {status !== "sending" && <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />}
                </button>
              </div>
            </motion.div>
          </form>
        )}
      </div>
    </section>
  );
}
