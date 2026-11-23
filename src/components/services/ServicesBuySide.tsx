import { Search, Compass, Calculator, ClipboardCheck, Handshake } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { buildPath } from "@/lib/routing";
import { servicePagesCopy } from "@/translations/service-pages";
import { ServicesSteps } from "./ServicesSteps";

const ICONS = [Compass, Search, Calculator, ClipboardCheck, Handshake];

export const ServicesBuySide = () => {
  const { language } = useLanguage();
  return (
    <ServicesSteps
      id="buy-side"
      eyebrow="02 — Buy-side"
      keyPrefix="servicespage.buyside"
      icons={ICONS}
      more={{ to: buildPath(language, "/buy-side"), label: servicePagesCopy[language].more.buySide }}
    />
  );
};
