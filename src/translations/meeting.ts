import type { Language } from "@/contexts/language-context";

export type MeetingCopy = {
  eyebrow: string;
  title: string;
  lead: string;
  dateLabel: string;
  dateHint: string;
  timeLabel: string;
  timePlaceholder: string;
  timeZoneNote: string;
  emailLabel: string;
  phoneLabel: string;
  phoneHint: string;
  submit: string;
  sending: string;
  privacy: string;
  successTitle: string;
  successText: string;
  errorTitle: string;
  errorText: string;
  errors: {
    dateRequired: string;
    dateTooSoon: string;
    dateTooFar: string;
    dateNotBusinessDay: string;
    timeRequired: string;
    email: string;
    phone: string;
  };
};

export const meetingCopy: Record<Language, MeetingCopy> = {
  pt: {
    eyebrow: "Conversa com um sócio",
    title: "Marcar uma conversa",
    lead: "Indique o dia e a hora que lhe dão mais jeito. Entramos em contacto por telefone ou email para confirmar.",
    dateLabel: "Dia preferido",
    dateHint: "Dias úteis, a partir de dois dias úteis.",
    timeLabel: "Hora preferida",
    timePlaceholder: "Escolha uma hora",
    timeZoneNote: "hora de Lisboa",
    emailLabel: "Email",
    phoneLabel: "Telefone",
    phoneHint: "Com indicativo, se não for português.",
    submit: "Enviar pedido",
    sending: "A enviar…",
    privacy: "Usamos estes dados apenas para combinar a conversa.",
    successTitle: "Pedido recebido",
    successText: "Recebemos o seu pedido. Vamos contactá-lo para confirmar.",
    errorTitle: "Não foi possível enviar",
    errorText: "Tente de novo dentro de instantes, ou escreva para geral@lealiaap.com.",
    errors: {
      dateRequired: "Escolha um dia.",
      dateTooSoon: "Escolha um dia a partir de dois dias úteis.",
      dateTooFar: "Escolha um dia nos próximos 60 dias.",
      dateNotBusinessDay: "Escolha um dia útil (segunda a sexta, sem feriados).",
      timeRequired: "Escolha uma hora.",
      email: "Indique um email válido.",
      phone: "Indique um telefone válido (9 a 15 algarismos).",
    },
  },
  en: {
    eyebrow: "Talk to a partner",
    title: "Book a call",
    lead: "Choose the day and time that suit you best. We will get in touch by phone or email to confirm.",
    dateLabel: "Preferred day",
    dateHint: "Weekdays, at least two working days from today.",
    timeLabel: "Preferred time",
    timePlaceholder: "Choose a time",
    timeZoneNote: "Lisbon time",
    emailLabel: "Email",
    phoneLabel: "Phone",
    phoneHint: "Please include the country code.",
    submit: "Send request",
    sending: "Sending…",
    privacy: "We only use these details to arrange the call.",
    successTitle: "Request received",
    successText: "We have received your request. We will contact you to confirm.",
    errorTitle: "The request could not be sent",
    errorText: "Please try again in a moment, or write to geral@lealiaap.com.",
    errors: {
      dateRequired: "Choose a day.",
      dateTooSoon: "Choose a day at least two working days from today.",
      dateTooFar: "Choose a day within the next 60 days.",
      dateNotBusinessDay: "Choose a working day (Monday to Friday, excluding public holidays).",
      timeRequired: "Choose a time.",
      email: "Enter a valid email address.",
      phone: "Enter a valid phone number (9 to 15 digits).",
    },
  },
  es: {
    eyebrow: "Hablar con un socio",
    title: "Reservar una conversación",
    lead: "Indique el día y la hora que mejor le vengan. Le contactaremos por teléfono o email para confirmar.",
    dateLabel: "Día preferido",
    dateHint: "Días laborables, a partir de dos días laborables.",
    timeLabel: "Hora preferida",
    timePlaceholder: "Elija una hora",
    timeZoneNote: "hora de Lisboa",
    emailLabel: "Email",
    phoneLabel: "Teléfono",
    phoneHint: "Con prefijo internacional.",
    submit: "Enviar solicitud",
    sending: "Enviando…",
    privacy: "Solo usamos estos datos para organizar la conversación.",
    successTitle: "Solicitud recibida",
    successText: "Hemos recibido su solicitud. Le contactaremos para confirmar.",
    errorTitle: "No se ha podido enviar",
    errorText: "Inténtelo de nuevo en unos instantes, o escriba a geral@lealiaap.com.",
    errors: {
      dateRequired: "Elija un día.",
      dateTooSoon: "Elija un día a partir de dos días laborables.",
      dateTooFar: "Elija un día dentro de los próximos 60 días.",
      dateNotBusinessDay: "Elija un día laborable (lunes a viernes, sin festivos).",
      timeRequired: "Elija una hora.",
      email: "Indique un email válido.",
      phone: "Indique un teléfono válido (de 9 a 15 dígitos).",
    },
  },
};
