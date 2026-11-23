import * as React from "npm:react@18.3.1";
import type { TemplateEntry } from "./registry.ts";
import { dict, type Lang } from "./confirmacao-submissao.copy.ts";
import {
  CALENDLY_URL,
  ClientFooter,
  CtaCard,
  EditorialBlock,
  EmailShell,
  SupportNote,
  EmailHeader,
  Link,
  Text,
  assuntoPorEmpresa,
  bodyText,
  reportLink,
} from "./ui.tsx";

interface Props {
  nome: string;
  empresa?: string;
  calculoPossivel?: boolean;
  calendlyUrl?: string;
  upgradeUrl?: string | null;
  lang?: Lang;
}

const Email = ({
  nome,
  empresa,
  calculoPossivel = true,
  upgradeUrl,
  calendlyUrl = CALENDLY_URL,
  lang = "pt",
}: Props) => {
  const t = dict[lang] ?? dict.pt;

  return (
    <EmailShell lang={lang} preview={t.preview} footer={<ClientFooter disclaimer={t.disclaimer} />}>
      <EmailHeader
        eyebrowText={t.eyebrow}
        heading={t.heading}
        description={
          <>
            {t.greeting(nome)}
            {empresa ? t.receivedFrom : "."}
            {empresa && <strong>{empresa}</strong>}
            {empresa && "."}
          </>
        }
      />

      {/* Corpo */}
      {calculoPossivel ? (
        <Text style={bodyText}>{t.bodyPossivel}</Text>
      ) : (
        <>
          <Text style={bodyText}>{t.bodyImpossivel1}</Text>
          <Text style={bodyText}>{t.bodyImpossivel2}</Text>
        </>
      )}

      <Text style={bodyText}>
        {t.contactPrefix}{" "}
        <Link href="mailto:valuations@lealiaap.com" style={reportLink}>
          valuations@lealiaap.com
        </Link>
        .
      </Text>

      {calculoPossivel && upgradeUrl && (
        <EditorialBlock
          eyebrowText={t.upgradeEyebrow}
          title={t.upgradeTitle}
          body={t.upgradeBody}
          href={upgradeUrl}
          linkLabel={t.upgradeButton}
        />
      )}

      {calculoPossivel ? (
        <SupportNote text={t.meetingNote} href={calendlyUrl} linkLabel={t.meetingLink} />
      ) : (
        <CtaCard
          eyebrowText={t.ctaEyebrow}
          title={t.ctaTitleImpossivel}
          href={calendlyUrl}
          buttonLabel={t.ctaButtonImpossivel}
        />
      )}
    </EmailShell>
  );
};

export const template = {
  component: Email,

  subject: assuntoPorEmpresa(dict),

  displayName: "Confirmação de submissão",

  previewData: {
    nome: "Duarte Pereira",
    empresa: "Empresa Exemplo, Lda.",
    calculoPossivel: true,
    upgradeUrl: "https://www.lealiaap.com/pt/upgrade?ref=empresa-exemplo-abcd",
    lang: "pt",
  },
} satisfies TemplateEntry;
