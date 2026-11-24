import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import SEOHead from "@/components/SEOHead";
import { useLanguage } from "@/contexts/LanguageContext";
import { meetingCopy, type MeetingCopy } from "@/translations/meeting";
import { pedirReuniao } from "@/lib/meeting";
import { pushEvent, pushGenerateLead } from "@/lib/tracking/datalayer";
import {
  MEETING_TIMES,
  earliestMeetingDate,
  isMeetingEmail,
  isMeetingPhone,
  isMeetingTime,
  latestMeetingDate,
  meetingDateError,
} from "@core/meeting-slots";

type Values = { data: string; hora: string; email: string; telefone: string };
type FieldName = keyof Values;
type Errors = Partial<Record<FieldName, string>>;
type Status = "idle" | "sending" | "sent" | "error";

/** Ordem dos campos: é a ordem do foco no primeiro erro. */
const FIELDS: FieldName[] = ["data", "hora", "email", "telefone"];
const EMPTY: Values = { data: "", hora: "", email: "", telefone: "" };
const FORM_NAME = "meeting";

function fieldError(name: FieldName, v: Values, e: MeetingCopy["errors"]): string | undefined {
  if (name === "data") {
    if (!v.data) return e.dateRequired;
    const erro = meetingDateError(v.data);
    if (erro === "invalid") return e.dateRequired;
    if (erro === "too_soon") return e.dateTooSoon;
    if (erro === "too_far") return e.dateTooFar;
    if (erro === "not_business_day") return e.dateNotBusinessDay;
  }
  if (name === "hora" && !isMeetingTime(v.hora)) return e.timeRequired;
  if (name === "email" && !isMeetingEmail(v.email)) return e.email;
  if (name === "telefone" && !isMeetingPhone(v.telefone)) return e.phone;
  return undefined;
}

/** Rótulo, controlo, ajuda e erro ligados por id/aria-describedby. */
function Field({
  id,
  label,
  hint,
  error,
  children,
}: {
  id: string;
  label: ReactNode;
  hint?: string;
  error?: string;
  children: (describedBy: string | undefined) => ReactNode;
}) {
  const ids = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
  return (
    <div className="min-w-0 space-y-2">
      <label htmlFor={id} className={`block text-xs font-medium uppercase tracking-[0.2em] ${error ? "text-destructive" : "text-muted-foreground"}`}>
        {label}
      </label>
      {children(ids)}
      {hint && (
        <p id={`${id}-hint`} className="text-xs font-light text-muted-foreground">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="text-sm font-medium text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

const Meeting = () => {
  const { language } = useLanguage();
  const c = meetingCopy[language];
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;

  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [hp, setHp] = useState("");
  // Calculados só no browser: o HTML pré-gerado não pode fixar uma data mínima antiga.
  const [limites, setLimites] = useState<{ min: string; max: string } | null>(null);
  const controls = useRef<Partial<Record<FieldName, HTMLInputElement | HTMLSelectElement | null>>>({});
  const sucessoRef = useRef<HTMLHeadingElement>(null);
  const submetido = useRef(false);
  const iniciado = useRef(false);

  useEffect(() => {
    setLimites({ min: earliestMeetingDate(), max: latestMeetingDate() });
  }, []);

  useEffect(() => {
    if (status === "sent") sucessoRef.current?.focus();
  }, [status]);

  const onStart = () => {
    if (iniciado.current) return;
    iniciado.current = true;
    pushEvent("form_start", { form_name: FORM_NAME });
  };

  const set = (name: FieldName) => (e: { target: { value: string } }) => {
    const next = { ...values, [name]: e.target.value };
    setValues(next);
    // Depois da primeira tentativa de envio, cada alteração volta a validar o campo.
    if (submetido.current) setErrors((errs) => ({ ...errs, [name]: fieldError(name, next, c.errors) }));
    if (status === "error") setStatus("idle");
  };

  const ref = (name: FieldName) => (el: HTMLInputElement | HTMLSelectElement | null) => {
    controls.current[name] = el;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    submetido.current = true;
    const next: Errors = {};
    for (const name of FIELDS) {
      const erro = fieldError(name, values, c.errors);
      if (erro) next[name] = erro;
    }
    setErrors(next);
    const primeiro = FIELDS.find((name) => next[name]);
    if (primeiro) {
      pushEvent("form_error", { form_name: FORM_NAME });
      controls.current[primeiro]?.focus();
      return;
    }

    setStatus("sending");
    try {
      const r = await pedirReuniao({
        data: values.data,
        hora: values.hora,
        email: values.email.trim(),
        telefone: values.telefone.trim(),
        idioma: language,
        hp,
      });
      if (!r?.ok) throw new Error(r?.error ?? "request_failed");
      pushEvent("form_submit", { form_name: FORM_NAME });
      pushGenerateLead("meeting_form");
      setStatus("sent");
    } catch {
      pushEvent("form_error", { form_name: FORM_NAME });
      setStatus("error");
    }
  };

  return (
    <>
      <SEOHead slug="meeting" />

      <section className="relative overflow-hidden" style={{ background: "var(--gradient-hero)" }}>
        <div className="mx-auto max-w-3xl px-4 pb-20 pt-28 sm:px-6 md:pb-28 md:pt-36 lg:px-8">
          <span className="eyebrow">{c.eyebrow}</span>
          <h1 className="section-title mt-6 text-4xl leading-[1.08] md:text-6xl">{c.title}</h1>
          <p className="mt-6 max-w-2xl text-base font-light leading-relaxed text-muted-foreground md:text-lg">{c.lead}</p>

          <div className="card-elegant mt-10 p-6 sm:p-10">
            {status === "sent" ? (
              <div role="status">
                <h2 ref={sucessoRef} tabIndex={-1} className="font-heading text-2xl text-primary outline-none md:text-3xl">
                  {c.successTitle}
                </h2>
                <p className="mt-4 text-base font-light leading-relaxed text-muted-foreground">{c.successText}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} onFocusCapture={onStart} noValidate className="space-y-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <Field id={id("data")} label={c.dateLabel} hint={c.dateHint} error={errors.data}>
                    {(describedBy) => (
                      <input
                        id={id("data")}
                        ref={ref("data")}
                        type="date"
                        name="data"
                        className="field-input min-w-0"
                        value={values.data}
                        onChange={set("data")}
                        min={limites?.min}
                        max={limites?.max}
                        required
                        aria-invalid={!!errors.data}
                        aria-describedby={describedBy}
                      />
                    )}
                  </Field>
                  <Field
                    id={id("hora")}
                    label={
                      <>
                        {c.timeLabel} <span className="normal-case tracking-normal">({c.timeZoneNote})</span>
                      </>
                    }
                    error={errors.hora}
                  >
                    {(describedBy) => (
                      <select
                        id={id("hora")}
                        ref={ref("hora")}
                        name="hora"
                        className="field-input min-w-0"
                        value={values.hora}
                        onChange={set("hora")}
                        required
                        aria-invalid={!!errors.hora}
                        aria-describedby={describedBy}
                      >
                        <option value="" disabled>
                          {c.timePlaceholder}
                        </option>
                        {MEETING_TIMES.map((h) => (
                          <option key={h} value={h}>
                            {h}
                          </option>
                        ))}
                      </select>
                    )}
                  </Field>
                  <Field id={id("email")} label={c.emailLabel} error={errors.email}>
                    {(describedBy) => (
                      <input
                        id={id("email")}
                        ref={ref("email")}
                        type="email"
                        name="email"
                        autoComplete="email"
                        inputMode="email"
                        className="field-input min-w-0"
                        value={values.email}
                        onChange={set("email")}
                        required
                        aria-invalid={!!errors.email}
                        aria-describedby={describedBy}
                      />
                    )}
                  </Field>
                  <Field id={id("telefone")} label={c.phoneLabel} hint={c.phoneHint} error={errors.telefone}>
                    {(describedBy) => (
                      <input
                        id={id("telefone")}
                        ref={ref("telefone")}
                        type="tel"
                        name="telefone"
                        autoComplete="tel"
                        inputMode="tel"
                        className="field-input min-w-0"
                        value={values.telefone}
                        onChange={set("telefone")}
                        required
                        aria-invalid={!!errors.telefone}
                        aria-describedby={describedBy}
                      />
                    )}
                  </Field>
                </div>

                {/* honeypot anti-bot */}
                <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
                  <label htmlFor={id("hp")}>Website</label>
                  <input
                    id={id("hp")}
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={hp}
                    onChange={(e) => setHp(e.target.value)}
                  />
                </div>

                {status === "error" && (
                  <div role="alert" className="rounded-md border border-destructive/40 bg-destructive/5 p-4">
                    <p className="text-sm font-medium text-destructive">{c.errorTitle}</p>
                    <p className="mt-1 text-sm font-light text-foreground/80">{c.errorText}</p>
                  </div>
                )}

                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs font-light text-muted-foreground">{c.privacy}</p>
                  <button type="submit" className="btn-primary w-full sm:w-auto" disabled={status === "sending"}>
                    {status === "sending" ? c.sending : c.submit}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default Meeting;
