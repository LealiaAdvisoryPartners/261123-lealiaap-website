// Notificação interna: um investidor deixou o seu perfil (secção "Para investidores" da página M&A Buy-side).
import * as React from "npm:react@18.3.1";
import type { TemplateEntry } from "./registry.ts";
import {
  BORDER,
  FONT,
  GOLD,
  NAVY,
  EmailHeader,
  EmailShell,
  InternalFooter,
  Link,
  RowValue,
  Section,
  SectionTitle,
  Text,
  row,
  rowLabel,
  rowValue,
  sectionInner,
} from "./ui.tsx";

interface Props {
  /** Rótulos já em PT (ver INVESTOR_LABELS_PT). */
  tipo?: string;
  nome?: string;
  entidade?: string;
  email?: string;
  telefone?: string;
  setores?: string[];
  dimensoes?: string[];
  geografia?: string;
  participacao?: string;
  contexto?: string;
  idioma?: string;
  /** Página do site de onde veio o visitante (caminho, sem query). */
  origem?: string | null;
}

const IDIOMAS: Record<string, string> = { pt: "Português", en: "Inglês", es: "Espanhol" };
const NADA = "— (não indicado)";

/** Linha label/valor com o valor clicável (mailto:/tel:). */
const RowLink = ({ label, href, value }: { label: string; href: string; value: string }) => (
  <Text style={row}>
    <span style={rowLabel}>{label}</span>
    <br />
    <Link href={href} style={{ ...rowValue, color: GOLD, textDecoration: "underline" }}>
      {value}
    </Link>
  </Text>
);

/** Linha com várias escolhas em "etiquetas" (setores, dimensão). */
const RowTags = ({ label, values }: { label: string; values?: string[] }) => (
  <Text style={row}>
    <span style={rowLabel}>{label}</span>
    <br />
    {values && values.length > 0 ? (
      values.map((v) => (
        <span
          key={v}
          style={{
            display: "inline-block",
            margin: "6px 6px 0 0",
            padding: "3px 10px",
            border: `1px solid ${BORDER}`,
            borderRadius: "999px",
            color: NAVY,
            fontSize: "13px",
            lineHeight: "20px",
            fontFamily: FONT,
          }}
        >
          {v}
        </span>
      ))
    ) : (
      <span style={rowValue}>{NADA}</span>
    )}
  </Text>
);

const Email = ({ tipo, nome, entidade, email, telefone, setores, dimensoes, geografia, participacao, contexto, idioma, origem }: Props) => (
  <EmailShell
    lang="pt"
    preview={`Novo investidor: ${nome ?? "—"}${entidade ? ` (${entidade})` : ""} · ${tipo ?? "—"}`}
    footer={<InternalFooter source="pelo formulário de investidores da página M&A Buy-side" />}
  >
    <EmailHeader
      eyebrowText="LEALIA — INTERNO"
      heading="Novo perfil de investidor"
      description="Um investidor deixou o seu perfil para receber oportunidades. Responder a este email responde diretamente ao investidor."
    />

    <Section style={sectionInner}>
      <SectionTitle>Investidor</SectionTitle>
      <RowValue label="Tipo" value={tipo ?? "—"} />
      <RowValue label="Nome" value={nome ?? "—"} />
      <RowValue label="Empresa ou fundo" value={entidade || NADA} />
    </Section>

    <Section style={sectionInner}>
      <SectionTitle>Contacto</SectionTitle>
      {email ? <RowLink label="Email" href={`mailto:${email}`} value={email} /> : <RowValue label="Email" value="—" />}
      {telefone ? (
        <RowLink label="Telefone" href={`tel:${telefone.replace(/\s+/g, "")}`} value={telefone} />
      ) : (
        <RowValue label="Telefone" value={NADA} />
      )}
    </Section>

    <Section style={sectionInner}>
      <SectionTitle>O que procura</SectionTitle>
      <RowTags label="Setores" values={setores} />
      <RowTags label="EBITDA da empresa-alvo" values={dimensoes} />
      <RowValue label="Geografia" value={geografia || NADA} />
      <RowValue label="Participação" value={participacao || NADA} />
    </Section>

    <Section style={sectionInner}>
      <SectionTitle>Mais contexto</SectionTitle>
      <Text style={{ ...rowValue, display: "block", margin: "0 0 12px 0", whiteSpace: "pre-wrap" as const, lineHeight: "22px" }}>
        {contexto || NADA}
      </Text>
    </Section>

    <Section style={sectionInner}>
      <SectionTitle>Origem</SectionTitle>
      <RowValue label="Idioma do site" value={IDIOMAS[idioma ?? ""] ?? idioma ?? "—"} />
      <RowValue label="Página" value={origem || "—"} />
    </Section>
  </EmailShell>
);

export const template = {
  component: Email,

  subject: (data: Record<string, unknown>) =>
    `Novo investidor — ${String(data["nome"] ?? "")}${data["entidade"] ? ` (${String(data["entidade"])})` : ""}${
      data["tipo"] ? ` · ${String(data["tipo"])}` : ""
    }`,

  displayName: "Notificação interna de registo de investidor",

  previewData: {
    tipo: "Search fund",
    nome: "Ana Exemplo",
    entidade: "Exemplo Capital",
    email: "ana@exemplo.com",
    telefone: "+351 912 345 678",
    setores: ["Serviços a empresas", "Tecnologia e software", "Outro: educação"],
    dimensoes: ["1–3 M€", "3–10 M€"],
    geografia: "Península Ibérica",
    participacao: "Maioria",
    contexto: "Procuramos uma empresa com receitas recorrentes e um fundador a preparar a sucessão.",
    idioma: "pt",
    origem: "/pt/buy-side/",
  },
} satisfies TemplateEntry;
