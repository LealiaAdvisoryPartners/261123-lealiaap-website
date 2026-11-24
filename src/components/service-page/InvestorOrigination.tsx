import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { buildPath } from "@/lib/routing";
import { AccentTitle } from "@/components/AccentTitle";
import { investorOriginationCopy } from "@/translations/investor-origination";

/** "Para investidores" (Buy-side): convite curto para deixarem o perfil através do contacto. */
export const InvestorOrigination = ({ className = "" }: { className?: string }) => {
  const { language } = useLanguage();
  const c = investorOriginationCopy[language];

  return (
    <section aria-labelledby="investors-title" className={`relative py-20 md:py-24 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-8 lg:grid-cols-2 lg:gap-16 lg:items-end">
        <div>
          <span className="eyebrow">{c.eyebrow}</span>
          <h2
            id="investors-title"
            className="mt-6 text-3xl md:text-4xl lg:text-[2.75rem] font-heading font-light text-primary tracking-tight leading-tight"
          >
            <AccentTitle text={c.title} />
          </h2>
        </div>
        <div>
          <p className="text-lg text-muted-foreground font-body font-light leading-relaxed">{c.text}</p>
          <Link to={buildPath(language, "/contact")} className="btn-gold group mt-8">
            {c.cta}
            <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
};
