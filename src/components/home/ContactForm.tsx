import { useId, useRef, useState, type ChangeEvent, type FormEvent, type MouseEvent } from "react";
import { motion } from "framer-motion";
import { pushEvent, pushGenerateLead } from "@/lib/tracking/datalayer";
import { getAttribution } from "@/lib/tracking/attribution";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/LanguageContext";
import { cn } from "@/lib/utils";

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

const LABEL_CLASS = "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70";
const LABEL_EXTRA = "text-xs uppercase tracking-[0.2em] text-muted-foreground font-medium";
const INPUT_CLASS = cn(
  "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
  "rounded-lg border-border/70 h-12",
);
const TEXTAREA_CLASS = cn(
  "flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
  "min-h-[140px] rounded-lg border-border/70",
);

/** Duplo clique no rótulo não seleciona texto (comportamento do Radix Label). */
const noDoubleClickSelect = (event: MouseEvent<HTMLLabelElement>) => {
  if ((event.target as HTMLElement).closest("button, input, select, textarea")) return;
  if (!event.defaultPrevented && event.detail > 1) event.preventDefault();
};

function ContactField({
  name,
  label,
  required,
  placeholder,
  multiline,
  value,
  error,
  onChange,
  controlRef,
}: {
  name: FieldName;
  label: string;
  required?: boolean;
  placeholder: string;
  multiline?: boolean;
  value: string;
  error: string | undefined;
  onChange: (e: ChangeEvent<Control>) => void;
  controlRef: (el: Control | null) => void;
}) {
  const formItemId = `${useId()}-form-item`;
  const control = {
    placeholder,
    name,
    value,
    onChange,
    id: formItemId,
    "aria-describedby": error ? `${formItemId}-description ${formItemId}-message` : `${formItemId}-description`,
    "aria-invalid": !!error,
  };

  return (
    <div className="space-y-2">
      <label
        className={cn(LABEL_CLASS, cn(error && "text-destructive", LABEL_EXTRA))}
        htmlFor={formItemId}
        onMouseDown={noDoubleClickSelect}
      >
        {label}
        {required && " *"}
      </label>
      {multiline ? (
        <textarea className={TEXTAREA_CLASS} ref={controlRef} {...control} />
      ) : (
        <input className={INPUT_CLASS} ref={controlRef} {...control} />
      )}
      {error && (
        <p id={`${formItemId}-message`} className="text-sm font-medium text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

const ContactForm = () => {
  const { toast } = useToast();
  const { t } = useLanguage();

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
    formData.append('form-name', 'contact');
    Object.entries(values).forEach(([key, value]) => {
      formData.append(key, String(value));
    });
    // Origem da visita (campo escondido, só campos autorizados, sem dados pessoais).
    const atribuicao = getAttribution();
    formData.append('attribution', atribuicao ? JSON.stringify(atribuicao) : '');

    try {
      const response = await fetch(window.location.pathname || '/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(formData as unknown as Record<string, string>),
      });

      if (response.ok) {
        pushEvent("form_submit", { form_name: "contact" });
        pushGenerateLead();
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
    } catch (error) {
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

  const field = (name: FieldName) => ({
    name,
    value: values[name],
    error: errors[name],
    onChange: onChange(name),
    controlRef: (el: Control | null) => {
      controls.current[name] = el;
    },
  });

  return (
    <section id="contact" className="relative overflow-hidden">
      {/* soft top divider */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div
        aria-hidden
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[40rem] h-[40rem] rounded-full"
        style={{ background: "radial-gradient(circle, hsl(var(--accent) / 0.10), transparent 70%)" }}
      />

      <div className="section-container relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mx-auto"
        >
          <div className="text-center mb-12">
            <span className="eyebrow mb-6">{t("contact.title")}</span>
            <h2 className="section-title mt-6">
              {t("contact.heading.lead")}<span className="serif-accent text-accent">{t("contact.heading.accent")}</span>.
            </h2>

            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-6 text-sm text-muted-foreground" style={{ letterSpacing: "0.12em" }}>
              <a href="mailto:geral@lealiaap.com" className="hover:text-accent transition-colors link-underline">
                GERAL@LEALIAAP.COM
              </a>
              <span className="hidden sm:inline text-border">·</span>
              <a href="tel:+351935882323" className="hover:text-accent transition-colors link-underline">
                +351 935 882 323
              </a>
            </div>
          </div>

          <div className="relative gradient-border p-8 md:p-10" style={{ boxShadow: "var(--shadow-elegant)" }}>
            <form onSubmit={handleSubmit} onFocusCapture={onStart} className="space-y-6">
              <ContactField {...field("name")} label={t("contact.name")} required placeholder={t("contact.name.placeholder")} />
              <ContactField {...field("email")} label={t("contact.email")} required placeholder={t("contact.email.placeholder")} />
              <ContactField {...field("company")} label={t("contact.company")} placeholder={t("contact.company.placeholder")} />
              <ContactField
                {...field("message")}
                label={t("contact.message")}
                required
                multiline
                placeholder={t("contact.message.placeholder")}
              />
              <Button type="submit" className="btn-gold w-full h-12">
                {t("contact.submit")}
              </Button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactForm;
