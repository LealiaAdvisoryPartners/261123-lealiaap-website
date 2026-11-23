import { useState, useEffect, useMemo } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import SEOHead from "@/components/SEOHead";
import { PageHero, FloatingOrb } from "@/components/PageHero";
import { ServicesSidebar } from "@/components/services/ServicesSidebar";
import { scrollToId } from "@/lib/scroll";

import { ServicesBuySide } from "@/components/services/ServicesBuySide";
import { ServicesSellSide } from "@/components/services/ServicesSellSide";
import { ServicesPerformance } from "@/components/services/ServicesPerformance";
import { ServicesModeling } from "@/components/services/ServicesModeling";
import { ServicesValuation } from "@/components/services/ServicesValuation";
import { ServicesCTA } from "@/components/services/ServicesCTA";
import { servicePagesCopy } from "@/translations/service-pages";

/**
 * Secções da página, pela ordem em que aparecem (id = âncora; os ids antigos mantêm-se
 * para os links /services#… existentes). Sem labelKey: nome vem de service-pages.ts.
 */
const SECTIONS = [
  { id: "sell-side", labelKey: "servicespage.sellside" },
  { id: "buy-side", labelKey: "servicespage.buyside" },
  { id: "valuation" },
  { id: "modeling", labelKey: "servicespage.modeling" },
  { id: "performance", labelKey: "servicespage.performance" },
];

const Services = () => {
  const [activeSection, setActiveSection] = useState(SECTIONS[0].id);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const { t, language } = useLanguage();

  const sections = useMemo(
    () =>
      SECTIONS.map(({ id, labelKey }) => ({
        id,
        label: labelKey ? t(labelKey) : servicePagesCopy[language].valuation.nav,
      })),
    [t, language],
  );

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;
      for (const section of SECTIONS) {
        const el = document.getElementById(section.id);
        if (el) {
          const { offsetTop, offsetHeight } = el;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    if (scrollToId(id)) setMobileNavOpen(false);
  };

  return (
    <>
      <SEOHead slug="services" />

      {/* Editorial hero */}
      <PageHero
        eyebrow={t("nav.services")}
        title={t("servicespage.overview.title")}
        titleMargin="mb-6"
        orbs={<FloatingOrb className="-top-32 -right-32 w-[480px] h-[480px]" alpha="0.18" />}
      >
        <div className="space-y-5 max-w-3xl text-lg md:text-xl text-muted-foreground font-body font-light leading-relaxed">
          <p>{t("servicespage.overview.p1")}</p>
          <p>{t("servicespage.overview.p2")}</p>
          <p>{t("servicespage.overview.p3")}</p>
        </div>
      </PageHero>

      {/* Page Layout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 relative z-10">
        <div className="flex gap-8">
          <ServicesSidebar
            sections={sections}
            activeSection={activeSection}
            mobileNavOpen={mobileNavOpen}
            setMobileNavOpen={setMobileNavOpen}
            scrollToSection={scrollToSection}
          />

          <div className="flex-1 max-w-4xl">
            <ServicesSellSide />
            <ServicesBuySide />
            <ServicesValuation />
            <ServicesModeling />
            <ServicesPerformance />
          </div>
        </div>
      </section>

      <ServicesCTA />
    </>
  );
};

export default Services;
