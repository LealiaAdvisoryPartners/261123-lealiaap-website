import * as React from "react";
import logo from "@/assets/lealia-logo.png";
import { t, type ReportLang, groupThousandsLang } from "@core/report-i18n";

export const EmpresaContext = React.createContext<string>("");

export function Page({
  numero,
  titulo,
  id,
  className,
  children,
  lang,
}: {
  numero: number;
  titulo?: string;
  id?: string;
  className?: string;
  children: React.ReactNode;
  lang: ReportLang;
}) {
  const empresa = React.useContext(EmpresaContext);
  return (
    <section className={`report-page${className ? ` ${className}` : ""}`} id={id}>
      <header className="report-head">
        <img src={logo} alt="Lealia Advisory Partners" className="h-6 w-auto" />
        {titulo ? <span className="report-head-title">{titulo}</span> : null}
      </header>
      <div className="report-body">{children}</div>
      <footer className="report-foot">
        <span>{t(lang).doc.footer(empresa)}</span>
        <span>{numero}</span>
      </footer>
    </section>
  );
}

/** Formatador de valores em milhares de euros (sem sufixo), agrupados conforme o idioma. */
export const kEurFmt = (lang: ReportLang) => (v: number) => groupThousandsLang(v / 1000, lang);

/** Texto com a última frase (depois do último ". ") a negrito. */
export function BoldLastSentence({ text }: { text: string }) {
  const i = text.lastIndexOf(". ");
  return i < 0 ? <>{text}</> : <>{text.slice(0, i + 1)} <strong>{text.slice(i + 2)}</strong></>;
}

export const H = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <h2 className={`report-h2${className ? ` ${className}` : ""}`}>
    {children}
  </h2>
);

export const Kv = ({ label, value }: { label: React.ReactNode; value: React.ReactNode }) => (
  <div className="report-kv">
    <span>{label}</span>
    <span className="report-kv-value">{value}</span>
  </div>
);
