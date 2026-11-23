import * as React from "npm:react@18.3.1";
import type { TemplateEntry } from "./registry.ts";
import { dict, type Lang } from "./pagamento-confirmado.copy.ts";
import {
  ClientFooter,
  EmailHeader,
  EmailShell,
  Text,
  assuntoPorEmpresa,
  bodyText,
  MUTED,
} from "./ui.tsx";

interface Props {
  nome: string;
  empresa?: string;
  valor?: string;
  referencia?: string;
  relatorioDisponivel?: boolean;
  lang?: Lang;
}

const Email = ({ nome, empresa, valor = "299,00 €", referencia, relatorioDisponivel = false, lang = "pt" }: Props) => {
  const t = dict[lang] ?? dict.pt;

  return (
    <EmailShell
      lang={lang}
      preview={relatorioDisponivel ? t.previewReady : t.preview}
      footer={<ClientFooter disclaimer={t.disclaimer} />}
    >
      <EmailHeader eyebrowText={t.eyebrow} heading={t.heading} description={t.greeting(nome)} />

      <Text style={bodyText}>
        {t.confirm(valor, referencia)}
        {empresa ? <>{t.of}<strong>{empresa}</strong>.</> : "."}
      </Text>

      <Text style={bodyText}>{relatorioDisponivel ? t.nextReady : t.next}</Text>

      <Text style={bodyText}>{t.invoice}</Text>

      <Text style={{ ...bodyText, color: MUTED, fontSize: "13px", lineHeight: "21px", margin: "20px 32px 24px 32px" }}>
        {relatorioDisponivel ? t.noteReady : t.note}
      </Text>
    </EmailShell>
  );
};

export const template = {
  component: Email,
  subject: assuntoPorEmpresa(dict),
  displayName: "Pagamento confirmado",
  previewData: {
    nome: "Duarte Pereira",
    empresa: "Empresa Exemplo, Lda.",
    valor: "299,00 €",
    referencia: "LP7KQ2M4X9AB",
    lang: "pt",
  },
} satisfies TemplateEntry;
