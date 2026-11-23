import { Search, Compass, Calculator, ClipboardCheck, Handshake } from "lucide-react";
import { ServicesSteps } from "./ServicesSteps";

const ICONS = [Compass, Search, Calculator, ClipboardCheck, Handshake];

export const ServicesBuySide = () => (
  <ServicesSteps id="buy-side" eyebrow="01 — Buy-side" keyPrefix="servicespage.buyside" icons={ICONS} />
);
