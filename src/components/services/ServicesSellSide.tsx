import { Target, FileText, DollarSign, ClipboardCheck, Handshake } from "lucide-react";
import { ServicesSteps } from "./ServicesSteps";

const ICONS = [FileText, DollarSign, Target, ClipboardCheck, Handshake];

export const ServicesSellSide = () => (
  <ServicesSteps id="sell-side" eyebrow="02 — Sell-side" keyPrefix="servicespage.sellside" icons={ICONS} />
);
