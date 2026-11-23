import { useLanguage } from "@/contexts/LanguageContext";
import { pageCopy } from "@/translations/valuation-page";
import { calendlyLinkProps } from "@/lib/calendly";

export function ThankYouCard({
  empresa,
  calculoPossivel,
}: {
  empresa: string;
  calculoPossivel: boolean;
}) {
  const { language } = useLanguage();
  const c = pageCopy[language].thankYou;
  // Os dois desfechos partilham a estrutura; só o segundo parágrafo muda.
  const v = calculoPossivel ? c.ok : c.notOk;

  return (
    <div className="w-full">
      <p className="flex">
        <span className="eyebrow">{c.eyebrow}</span>
      </p>
      <h2 className="section-title mt-4 text-3xl md:text-5xl">{c.heading}</h2>

      <div className="card-elegant mt-8 p-8 text-left sm:p-10">
        <p className="body-justified text-sm leading-relaxed font-light text-muted-foreground">
          {v.p1Prefix}
          {empresa ? (
            <>
              {v.p1CompanyPrefix}
              <strong className="font-normal text-foreground">{empresa}</strong>
            </>
          ) : null}
          {v.p1Suffix}
        </p>
        <p className="body-justified mt-5 text-sm leading-relaxed font-light text-muted-foreground">
          {calculoPossivel ? (
            <>
              {c.ok.p2Prefix}{" "}
              <a href={`mailto:${c.ok.email}`} className="text-accent underline">
                {c.ok.email}
              </a>
              .
            </>
          ) : (
            c.notOk.p2
          )}
        </p>

        <div className="mt-8 border-t border-border pt-8">
          <p className="eyebrow">{v.nextStepEyebrow}</p>
          <p className="body-justified mt-3 text-sm font-light text-muted-foreground">{v.nextStepText}</p>
          <a className="btn-primary mt-6 inline-block" {...calendlyLinkProps}>
            {v.cta}
          </a>
        </div>
      </div>
    </div>
  );
}
