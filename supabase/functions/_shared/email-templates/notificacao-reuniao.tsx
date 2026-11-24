// Notificação interna: um visitante pediu uma reunião (formulário /<idioma>/meeting/).
import * as React from "npm:react@18.3.1";
import type { TemplateEntry } from "./registry.ts";
import {
  GOLD,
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
  /** Data já formatada em PT (ex.: "quarta-feira, 25 de novembro de 2026"). */
  dataFormatada?: string;
  hora?: string;
  email?: string;
  telefone?: string;
  idioma?: string;
  /** Página do site de onde veio o visitante (caminho, sem query). */
  origem?: string | null;
}

const IDIOMAS: Record<string, string> = { pt: "Português", en: "Inglês", es: "Espanhol" };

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

const Email = ({ dataFormatada, hora, email, telefone, idioma, origem }: Props) => (
  <EmailShell
    lang="pt"
    preview={`Pedido de reunião: ${dataFormatada ?? "—"} às ${hora ?? "—"}`}
    footer={<InternalFooter source="pelo formulário de pedido de reunião do site" />}
  >
    <EmailHeader
      eyebrowText="LEALIA — INTERNO"
      heading="Pedido de reunião"
      description="Um visitante pediu uma conversa. Contactar para confirmar o dia e a hora."
    />

    <Section style={sectionInner}>
      <SectionTitle>Preferência</SectionTitle>
      <RowValue label="Dia" value={dataFormatada ?? "—"} />
      <RowValue label="Hora" value={hora ? `${hora} (hora de Lisboa)` : "—"} />
    </Section>

    <Section style={sectionInner}>
      <SectionTitle>Contacto</SectionTitle>
      {email ? <RowLink label="Email" href={`mailto:${email}`} value={email} /> : <RowValue label="Email" value="—" />}
      {telefone ? (
        <RowLink label="Telefone" href={`tel:${telefone.replace(/\s+/g, "")}`} value={telefone} />
      ) : (
        <RowValue label="Telefone" value="—" />
      )}
    </Section>

    <Section style={sectionInner}>
      <SectionTitle>Origem</SectionTitle>
      <RowValue label="Idioma do site" value={IDIOMAS[idioma ?? ""] ?? idioma ?? "—"} />
      <RowValue label="Página anterior" value={origem || "— (acesso direto ou externo)"} />
    </Section>
  </EmailShell>
);

export const template = {
  component: Email,

  subject: (data: Record<string, unknown>) =>
    `Pedido de reunião — ${String(data["dataFormatada"] ?? "")}${data["hora"] ? `, ${String(data["hora"])}` : ""}`,

  displayName: "Notificação interna de pedido de reunião",

  previewData: {
    dataFormatada: "quarta-feira, 25 de novembro de 2026",
    hora: "10:30",
    email: "cliente@exemplo.com",
    telefone: "+351 912 345 678",
    idioma: "pt",
    origem: "/pt/sell-side/",
  },
} satisfies TemplateEntry;
