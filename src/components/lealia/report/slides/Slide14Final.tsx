import logo from "@/assets/lealia-logo.png";
import type { ReportData } from "@core/report-data";
import { type ReportLang, t } from "@core/report-i18n";
import { CALENDLY_URL } from "@/lib/calendly";
import { TEAM } from "@/lib/team";
import { Page } from "../primitives";

export function Slide14Final({ d, lang }: { d: ReportData; lang: ReportLang }) {
  const dict = t(lang).doc;
  return (
    <Page numero={14} titulo={dict.p14.titulo} id="agendar" lang={lang}>
      <div className="report-final">
        <div className="report-final-left">
          <h2 className="report-closing-title">{dict.p14.obrigado}</h2>
          <p className="report-closing-lead">{dict.p14.lead}</p>

          <div className="report-next-step-card report-final-card">
            <strong>{dict.p14.proximoPassoTitulo}</strong>
            <p>{dict.p14.proximoPassoDesc}</p>
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noreferrer"
              className="report-next-step-btn"
            >
              {dict.p14.agendarReuniao}
            </a>
          </div>

          <div className="report-final-brand">
            <img src={logo} alt="Lealia Advisory Partners" className="report-contacts-logo" />
            <ul className="report-contact-list">
              <li>
                <a href="https://lealiaap.com" target="_blank" rel="noreferrer">
                  lealiaap.com
                </a>
              </li>
              <li>
                <a href="https://www.linkedin.com/company/lealia-ap" target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href="mailto:geral@lealiaap.com">geral@lealiaap.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="report-final-right">
          <span className="report-final-eyebrow">{dict.p14.contactos}</span>

          {TEAM.map((m) => (
            <div key={m.id} className="report-contact-card">
              <strong>{m.name}</strong>
              <span>{dict.p14.managingPartner}</span>
              <ul className="report-contact-list">
                <li>
                  <a href={`mailto:${m.email}`}>{m.email}</a>
                </li>
                <li>
                  <a href={`tel:${m.phone}`}>{m.phoneDisplay}</a>
                </li>
                <li>
                  <a href={`https://www.linkedin.com/in/${m.linkedinHandle}`} target="_blank" rel="noreferrer">
                    {`linkedin.com/in/${m.linkedinHandle}`}
                  </a>
                </li>
              </ul>
            </div>
          ))}

          <p className="report-closing-note">{dict.p14.notaFinal(d.empresa)}</p>
        </div>
      </div>
    </Page>
  );
}
