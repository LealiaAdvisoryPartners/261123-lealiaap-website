import * as React from "npm:react@18.3.1";
import type { TemplateEntry } from "./registry.ts";
import { dict, type Lang } from "./relatorio-completo.copy.ts";
import {
  CALENDLY_URL,
  ClientFooter,
  EmailHeader,
  EmailShell,
  PrimaryAction,
  SupportNote,
  Text,
  assuntoPorEmpresa,
  bodyText,
  MUTED,
  FONT,
} from "./ui.tsx";

interface Props {
  nome: string;
  empresa?: string;
  relatorioUrl?: string | null;
  valor?: string;
  referencia?: string;
  calendlyUrl?: string;
  lang?: Lang;
}

const Email = ({
  nome,
  empresa,
  relatorioUrl,
  valor,
  referencia,
  calendlyUrl = CALENDLY_URL,
  lang = "pt",
}: Props) => {
  const t = dict[lang] ?? dict.pt;

  return (
    <EmailShell lang={lang} preview={t.preview(nome)} footer={<ClientFooter disclaimer={t.disclaimer} />}>
      <EmailHeader eyebrowText={t.eyebrow} heading={t.heading} description={t.greeting(nome)} />

      <Text style={bodyText}>
        {t.intro}
        {empresa && <>{t.of}<strong>{empresa}</strong></>}
        {t.ready}
      </Text>

      {relatorioUrl && <PrimaryAction href={relatorioUrl} label={t.reportLinkLabel} />}

      {valor && (
        <Text style={{ margin: "10px 32px 0 32px", textAlign: "center" as const, color: MUTED, fontSize: "12px", lineHeight: "18px", fontFamily: FONT }}>
          {t.recibo(valor, referencia)}
        </Text>
      )}

      <SupportNote text={t.meetingNote} href={calendlyUrl} linkLabel={t.meetingLink} />
    </EmailShell>
  );
};

export const template = {
  component: Email,
  subject: assuntoPorEmpresa(dict),
  displayName: "Relatório completo (pago)",
  previewData: {
    nome: "Duarte Pereira",
    empresa: "Empresa Exemplo, Lda.",
    relatorioUrl: "https://lealiaap.com/empresa-exemplo-abcd?k=token",
    valor: "299,00 €",
    referencia: "LP7KQ2M4X9AB",
    lang: "pt",
  },
} satisfies TemplateEntry;
