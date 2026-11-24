import type { ReactNode } from "react";
import { CalendarClock, MessageSquare } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { contactCopy } from "@/translations/contact";
import MessageForm from "./MessageForm";
import MeetingForm from "./MeetingForm";

function ContactCard({
  icon,
  title,
  text,
  headingLevel,
  children,
}: {
  icon: ReactNode;
  title: string;
  text: string;
  headingLevel: "h2" | "h3";
  children: ReactNode;
}) {
  const Heading = headingLevel;
  return (
    <div className="gradient-border relative flex min-w-0 flex-col rounded-2xl p-6 sm:p-8 md:p-10" style={{ boxShadow: "var(--shadow-elegant)" }}>
      <div className="mb-8 flex items-start gap-4">
        <span aria-hidden className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-accent/15 text-accent">
          {icon}
        </span>
        <div className="min-w-0">
          <Heading className="font-heading text-xl font-medium text-primary md:text-2xl">{title}</Heading>
          <p className="mt-1.5 text-sm font-light leading-relaxed text-muted-foreground">{text}</p>
        </div>
      </div>
      {children}
    </div>
  );
}

/** Email e telefone gerais da Lealia. */
export function ContactDetails({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex flex-col gap-2 text-sm text-muted-foreground sm:flex-row sm:gap-6 ${className}`}
      style={{ letterSpacing: "0.12em" }}
    >
      <a href="mailto:geral@lealiaap.com" className="link-underline transition-colors hover:text-accent">
        GERAL@LEALIAAP.COM
      </a>
      <span aria-hidden className="hidden text-border sm:inline">
        ·
      </span>
      <a href="tel:+351935882323" className="link-underline transition-colors hover:text-accent">
        +351 935 882 323
      </a>
    </div>
  );
}

/** Os dois formulários lado a lado (empilhados em ecrãs estreitos): mensagem e pedido de reunião. */
const ContactForms = ({ headingLevel = "h2" }: { headingLevel?: "h2" | "h3" }) => {
  const { language } = useLanguage();
  const c = contactCopy[language];
  return (
    <div className="grid items-stretch gap-6 lg:grid-cols-2 lg:gap-8">
      <ContactCard icon={<MessageSquare className="h-5 w-5" />} title={c.message.title} text={c.message.text} headingLevel={headingLevel}>
        <MessageForm />
      </ContactCard>
      <ContactCard icon={<CalendarClock className="h-5 w-5" />} title={c.meeting.title} text={c.meeting.text} headingLevel={headingLevel}>
        <MeetingForm />
      </ContactCard>
    </div>
  );
};

export default ContactForms;
