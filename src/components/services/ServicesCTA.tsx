import { useLanguage } from "@/contexts/LanguageContext";
import { ContactCTA } from "@/components/ContactCTA";
import { FloatingOrb } from "@/components/PageHero";

export const ServicesCTA = () => {
  const { t } = useLanguage();

  return (
    <ContactCTA
      title={t("servicespage.cta")}
      desc={t("servicespage.cta.desc")}
      orbs={
        <>
          <FloatingOrb className="-top-20 left-1/4 w-[400px] h-[400px]" alpha="0.18" />
          <FloatingOrb className="-bottom-32 right-0 w-[400px] h-[400px]" alpha="0.12" animationDelay="4s" />
        </>
      }
    />
  );
};
