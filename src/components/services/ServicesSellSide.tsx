import { Target, FileText, DollarSign, ClipboardCheck, Handshake } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { buildPath } from "@/lib/routing";
import { ServicesSteps } from "./ServicesSteps";

const ICONS = [FileText, DollarSign, Target, ClipboardCheck, Handshake];

export const ServicesSellSide = () => {
  const { t, language } = useLanguage();
  return (
    <ServicesSteps
      id="sell-side"
      eyebrow="02 — Sell-side"
      keyPrefix="servicespage.sellside"
      icons={ICONS}
      more={{ to: `${buildPath(language, "/sell-side")}/`, label: t("servicespage.sellside.more") }}
    />
  );
};
