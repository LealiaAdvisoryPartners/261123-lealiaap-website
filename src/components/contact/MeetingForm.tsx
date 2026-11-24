import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { DATE_LOCALE, contactCopy, type MeetingCopy } from "@/translations/contact";
import { pedirReuniao } from "@/lib/meeting";
import { pushEvent, pushGenerateLead } from "@/lib/tracking/datalayer";
import {
  MEETING_TIMES,
  isMeetingEmail,
  isMeetingPhone,
  isMeetingTime,
  lisbonToday,
  meetingDateBounds,
  meetingDateError,
  type MeetingDateBounds,
} from "@core/meeting-slots";
import { Field } from "./Field";
import { DatePicker } from "./DatePicker";
import { TimePicker } from "./TimePicker";

type Values = { data: string; hora: string; email: string; telefone: string };
type FieldName = keyof Values;
type Errors = Partial<Record<FieldName, string>>;
type Status = "idle" | "sending" | "sent" | "error";
type Control = HTMLInputElement | HTMLButtonElement;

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

/** Pedido de reunião (edge function pedido-reuniao): dia, hora, email e telefone. */
const MeetingForm = () => {
  const { language } = useLanguage();
  const c = contactCopy[language].meeting;
  const locale = DATE_LOCALE[language];
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;

  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [hp, setHp] = useState("");
  // Calculados só no browser: o HTML pré-gerado não pode fixar datas antigas.
  const [dias, setDias] = useState<{ bounds: MeetingDateBounds; today: string } | null>(null);
  const controls = useRef<Partial<Record<FieldName, Control | null>>>({});
  const sucessoRef = useRef<HTMLHeadingElement>(null);
  const submetido = useRef(false);
  const iniciado = useRef(false);

  useEffect(() => {
    setDias({ bounds: meetingDateBounds(), today: lisbonToday() });
  }, []);

  useEffect(() => {
    if (status === "sent") sucessoRef.current?.focus();
  }, [status]);

  const onStart = () => {
    if (iniciado.current) return;
    iniciado.current = true;
    pushEvent("form_start", { form_name: FORM_NAME });
  };

  const setValue = (name: FieldName, value: string) => {
    const next = { ...values, [name]: value };
    setValues(next);
    // Depois da primeira tentativa de envio, cada alteração volta a validar o campo.
    if (submetido.current) setErrors((errs) => ({ ...errs, [name]: fieldError(name, next, c.errors) }));
    if (status === "error") setStatus("idle");
  };

  const ref = (name: FieldName) => (el: Control | null) => {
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

  if (status === "sent") {
    return (
      <div role="status">
        <h3 ref={sucessoRef} tabIndex={-1} className="font-heading text-2xl text-primary outline-none">
          {c.successTitle}
        </h3>
        <p className="mt-4 text-base font-light leading-relaxed text-muted-foreground">{c.successText}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} onFocusCapture={onStart} noValidate className="flex flex-1 flex-col gap-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id={id("data")} label={c.dateLabel} hint={c.dateHint} error={errors.data}>
          {(describedBy) => (
            <DatePicker
              id={id("data")}
              ref={ref("data")}
              value={values.data}
              bounds={dias?.bounds ?? null}
              today={dias?.today ?? null}
              locale={locale}
              copy={{
                placeholder: c.datePlaceholder,
                prevMonth: c.prevMonth,
                nextMonth: c.nextMonth,
                today: c.today,
                unavailable: c.unavailable,
              }}
              invalid={!!errors.data}
              describedBy={describedBy}
              onChange={(v) => setValue("data", v)}
            />
          )}
        </Field>
        <Field
          id={id("hora")}
          label={c.timeLabel}
          hint={`${c.timeZoneNote.charAt(0).toUpperCase()}${c.timeZoneNote.slice(1)}.`}
          error={errors.hora}
        >
          {(describedBy) => (
            <TimePicker
              id={id("hora")}
              ref={ref("hora")}
              value={values.hora}
              options={MEETING_TIMES}
              placeholder={c.timePlaceholder}
              listLabel={`${c.timeLabel} (${c.timeZoneNote})`}
              invalid={!!errors.hora}
              describedBy={describedBy}
              onChange={(v) => setValue("hora", v)}
            />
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
              onChange={(e) => setValue("email", e.target.value)}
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
              onChange={(e) => setValue("telefone", e.target.value)}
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
        <input id={id("hp")} name="website" tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} />
      </div>

      {status === "error" && (
        <div role="alert" className="rounded-md border border-destructive/40 bg-destructive/5 p-4">
          <p className="text-sm font-medium text-destructive">{c.errorTitle}</p>
          <p className="mt-1 text-sm font-light text-foreground/80">{c.errorText}</p>
        </div>
      )}

      <div className="mt-auto space-y-3">
        <button type="submit" className="btn-primary h-12 w-full" disabled={status === "sending"}>
          {status === "sending" ? c.sending : c.submit}
        </button>
        <p className="text-center text-xs font-light text-muted-foreground">{c.privacy}</p>
      </div>
    </form>
  );
};

export default MeetingForm;
