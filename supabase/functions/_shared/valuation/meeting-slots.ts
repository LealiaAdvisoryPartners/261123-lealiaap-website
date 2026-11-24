// Regras do pedido de reunião, partilhadas pelo browser (@core/meeting-slots) e
// pela edge function pedido-reuniao (fonte de verdade). Sem dependências: corre
// em Deno, Node e no browser. Datas como "AAAA-MM-DD" no fuso de Lisboa.

/** Dias úteis completos entre o pedido e a reunião (seg → qua; qui → seg; sex → ter; fim de semana → qua). */
export const MEETING_MIN_BUSINESS_DAYS = 2;
/** Janela máxima, em dias de calendário a partir de hoje (Lisboa). */
export const MEETING_MAX_DAYS_AHEAD = 60;

/** Horas possíveis (hora de Lisboa): 09:00 a 20:00, de 30 em 30 minutos (23 horas). */
export const MEETING_TIMES: readonly string[] = Array.from({ length: 23 }, (_, i) => {
  const minutos = 9 * 60 + i * 30;
  return `${String(Math.floor(minutos / 60)).padStart(2, "0")}:${minutos % 60 === 0 ? "00" : "30"}`;
});

/**
 * Feriados nacionais fixos (MM-DD). Os móveis (Sexta-feira Santa, Páscoa,
 * Corpo de Deus, Carnaval) e os municipais não são considerados.
 */
const FERIADOS_FIXOS = new Set(["01-01", "04-25", "05-01", "06-10", "08-15", "10-05", "11-01", "12-01", "12-08", "12-25"]);

const ISO_RE = /^(\d{4})-(\d{2})-(\d{2})$/;

/** Converte "AAAA-MM-DD" numa data UTC ao meio-dia; null se não for uma data real. */
function parseIso(iso: string): Date | null {
  const m = ISO_RE.exec(iso);
  if (!m) return null;
  const d = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 12));
  return d.toISOString().slice(0, 10) === iso ? d : null;
}

const toIso = (d: Date) => d.toISOString().slice(0, 10);

/** Soma (ou subtrai) dias de calendário a uma data "AAAA-MM-DD" válida. */
export function addDays(iso: string, dias: number): string {
  const d = parseIso(iso) as Date;
  d.setUTCDate(d.getUTCDate() + dias);
  return toIso(d);
}

/** Data de hoje em Lisboa ("AAAA-MM-DD"). */
export function lisbonToday(now: Date = new Date()): string {
  // en-CA formata como AAAA-MM-DD.
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Lisbon",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

export const isWeekend = (iso: string) => {
  const dia = (parseIso(iso) as Date).getUTCDay();
  return dia === 0 || dia === 6;
};

export const isFixedHoliday = (iso: string) => FERIADOS_FIXOS.has(iso.slice(5));

/** Dia útil: segunda a sexta e não feriado nacional fixo. */
export function isBusinessDay(iso: string): boolean {
  return parseIso(iso) !== null && !isWeekend(iso) && !isFixedHoliday(iso);
}

/**
 * Primeira data possível: um pedido feito num dia não útil conta como feito no
 * dia útil seguinte; depois somam-se MEETING_MIN_BUSINESS_DAYS dias úteis.
 */
export function earliestMeetingDate(now: Date = new Date()): string {
  let dia = lisbonToday(now);
  while (!isBusinessDay(dia)) dia = addDays(dia, 1);
  for (let uteis = 0; uteis < MEETING_MIN_BUSINESS_DAYS; ) {
    dia = addDays(dia, 1);
    if (isBusinessDay(dia)) uteis++;
  }
  return dia;
}

/** Última data possível (inclusive). */
export function latestMeetingDate(now: Date = new Date()): string {
  return addDays(lisbonToday(now), MEETING_MAX_DAYS_AHEAD);
}

export type MeetingDateError = "invalid" | "too_soon" | "too_far" | "not_business_day";

/** Primeira e última data possíveis (inclusive). */
export type MeetingDateBounds = { min: string; max: string };

export function meetingDateBounds(now: Date = new Date()): MeetingDateBounds {
  return { min: earliestMeetingDate(now), max: latestMeetingDate(now) };
}

/** Valida a data contra limites já calculados (útil para validar muitas datas); null quando é aceite. */
export function meetingDateErrorWithin(iso: string, { min, max }: MeetingDateBounds): MeetingDateError | null {
  if (typeof iso !== "string" || !parseIso(iso)) return "invalid";
  // Comparação lexicográfica: as datas ISO ordenam como texto.
  if (iso < min) return "too_soon";
  if (iso > max) return "too_far";
  if (!isBusinessDay(iso)) return "not_business_day";
  return null;
}

/** Valida a data pedida; null quando é aceite. */
export function meetingDateError(iso: string, now: Date = new Date()): MeetingDateError | null {
  return meetingDateErrorWithin(iso, meetingDateBounds(now));
}

/** A data pode ser escolhida no calendário: a mesma regra que o servidor aplica. */
export const isSelectableMeetingDate = (iso: string, bounds: MeetingDateBounds): boolean =>
  meetingDateErrorWithin(iso, bounds) === null;

export const isMeetingTime = (v: unknown): v is string => typeof v === "string" && MEETING_TIMES.includes(v);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
export const isMeetingEmail = (v: unknown): v is string =>
  typeof v === "string" && v.trim().length <= 254 && EMAIL_RE.test(v.trim());

/** Telefone: "+" opcional no início, algarismos e espaços, 9 a 15 algarismos. */
export function isMeetingPhone(v: unknown): v is string {
  if (typeof v !== "string") return false;
  const limpo = v.trim();
  if (!/^\+?[0-9 ]+$/.test(limpo)) return false;
  const algarismos = limpo.replace(/\D/g, "").length;
  return algarismos >= 9 && algarismos <= 15;
}

/** "quarta-feira, 26 de novembro de 2026" (ou equivalente no locale dado). */
export function formatMeetingDate(iso: string, locale = "pt-PT"): string {
  const d = parseIso(iso);
  if (!d) return iso;
  return new Intl.DateTimeFormat(locale, {
    timeZone: "UTC",
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(d);
}
