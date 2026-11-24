import { useId, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { pushEvent, pushGenerateLead } from "@/lib/tracking/datalayer";
import { getAttribution } from "@/lib/tracking/attribution";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/LanguageContext";
import { Field } from "./Field";

type Values = { name: string; email: string; company: string; message: string };
type FieldName = keyof Values;
type Errors = Partial<Record<FieldName, string>>;
type Control = HTMLInputElement | HTMLTextAreaElement;

/** Ordem dos campos: é a ordem do envio e a do foco no primeiro erro. */
const FIELDS: FieldName[] = ["name", "email", "company", "message"];
const EMPTY: Values = { name: "", email: "", company: "", message: "" };

// Mesma expressão que z.string().email() (zod 3).
const EMAIL_RE = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9-]*\.)+[A-Z]{2,}$/i;

const fieldError = (name: FieldName, value: string, t: (key: string) => string): string | undefined => {
  if (name === "name" && value.length < 2) return t("contact.name.error");
  if (name === "email" && !EMAIL_RE.test(value)) return t("contact.email.error");
  if (name === "message" && value.length < 10) return t("contact.message.error");
  return undefined;
};

/**
 * Mensagem geral (Netlify Forms, form-name=contact). O POST vai para a própria
 * página (qualquer caminho pré-gerado serve); o formulário escondido em index.html
 * é o que o Netlify deteta.
 */
const MessageForm = () => {
  const { toast } = useToast();
  const { t } = useLanguage();
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;

  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const controls = useRef<Partial<Record<FieldName, Control | null>>>({});
  // Depois da primeira tentativa de envio, cada alteração volta a validar o campo.
  const submetido = useRef(false);

  const iniciado = useRef(false);
  const onStart = () => {
    if (iniciado.current) return;
    iniciado.current = true;
    pushEvent("form_start", { form_name: "contact" });
  };

  const onChange = (name: FieldName) => (e: ChangeEvent<Control>) => {
    const value = e.target.value;
    setValues((v) => ({ ...v, [name]: value }));
    if (submetido.current) setErrors((errs) => ({ ...errs, [name]: fieldError(name, value, t) }));
  };

  const onSubmit = async (values: Values) => {
    const formData = new FormData();
    formData.append("form-name", "contact");
    Object.entries(values).forEach(([key, value]) => {
      formData.append(key, String(value));
    });
    // Origem da visita (campo escondido, só campos autorizados, sem dados pessoais).
    const atribuicao = getAttribution();
    formData.append("attribution", atribuicao ? JSON.stringify(atribuicao) : "");

    try {
      const response = await fetch(window.location.pathname || "/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(formData as unknown as Record<string, string>),
      });

      if (response.ok) {
        pushEvent("form_submit", { form_name: "contact" });
        pushGenerateLead("contact_form");
        toast({
          title: t("contact.success.title"),
          description: t("contact.success.desc"),
        });
        setValues(EMPTY);
        setErrors({});
        iniciado.current = false;
      } else {
        pushEvent("form_error", { form_name: "contact" });
        toast({
          title: t("contact.error.title"),
          description: t("contact.error.generic"),
          variant: "destructive",
        });
      }
    } catch {
      pushEvent("form_error", { form_name: "contact" });
      toast({
        title: t("contact.error.title"),
        description: t("contact.error.network"),
        variant: "destructive",
      });
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const next: Errors = {};
    for (const name of FIELDS) {
      const error = fieldError(name, values[name], t);
      if (error) next[name] = error;
    }
    setErrors(next);
    const first = FIELDS.find((name) => next[name]);
    if (first) {
      pushEvent("form_error", { form_name: "contact" });
      controls.current[first]?.focus();
    } else {
      await onSubmit(values);
    }
    submetido.current = true;
  };

  const control = (name: FieldName, placeholder: string, describedBy: string | undefined) => ({
    id: id(name),
    name,
    placeholder,
    value: values[name],
    onChange: onChange(name),
    ref: (el: Control | null) => {
      controls.current[name] = el;
    },
    "aria-invalid": !!errors[name],
    "aria-describedby": describedBy,
  });

  const label = (key: string, required?: boolean) => `${t(key)}${required ? " *" : ""}`;

  return (
    <form onSubmit={handleSubmit} onFocusCapture={onStart} className="flex flex-1 flex-col gap-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id={id("name")} label={label("contact.name", true)} error={errors.name}>
          {(d) => <input className="field-input min-w-0" autoComplete="name" {...control("name", t("contact.name.placeholder"), d)} />}
        </Field>
        <Field id={id("email")} label={label("contact.email", true)} error={errors.email}>
          {(d) => (
            <input
              className="field-input min-w-0"
              autoComplete="email"
              inputMode="email"
              {...control("email", t("contact.email.placeholder"), d)}
            />
          )}
        </Field>
      </div>
      <Field id={id("company")} label={label("contact.company")} error={errors.company}>
        {(d) => (
          <input className="field-input min-w-0" autoComplete="organization" {...control("company", t("contact.company.placeholder"), d)} />
        )}
      </Field>
      <Field id={id("message")} label={label("contact.message", true)} error={errors.message}>
        {(d) => (
          <textarea className="field-input min-h-[140px] min-w-0 resize-y" {...control("message", t("contact.message.placeholder"), d)} />
        )}
      </Field>
      <button type="submit" className="btn-gold mt-auto h-12 w-full">
        {t("contact.submit")}
      </button>
    </form>
  );
};

export default MessageForm;
