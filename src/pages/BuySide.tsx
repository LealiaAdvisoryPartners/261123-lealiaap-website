import { ServicePageLayout } from "@/components/service-page/ServicePageLayout";
import { InvestorOrigination } from "@/components/service-page/InvestorOrigination";

/** M&A Buy-side: no lugar dos serviços relacionados, a secção "Para investidores" com o formulário de perfil. */
const BuySide = () => <ServicePageLayout slug="buy-side" replaceRelated={(tone) => <InvestorOrigination className={tone} />} />;

export default BuySide;
