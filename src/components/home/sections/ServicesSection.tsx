import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { buildPath } from "@/lib/routing";
import { InlineText } from "@/components/home/InlineText";

interface Service {
  no: string;
  title: string;
  desc: string;
  tag: string;
  link: string;
}

const ServiceRow = ({ service, index }: { service: Service; index: number }) => (
  <motion.li
    initial={{ opacity: 0, y: 12 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.6, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
    className="border-t border-border"
  >
    <Link to={service.link} className="group grid grid-cols-12 items-baseline gap-4 py-7 md:py-9">
      <span className="num-index col-span-2 md:col-span-1">{service.no}</span>
      <div className="col-span-10 md:col-span-4">
        <h3 className="font-heading text-2xl tracking-[-0.015em] text-primary transition-colors group-hover:text-accent md:text-[1.75rem]">
          {service.title}
        </h3>
        <p className="mt-1.5 text-sm text-muted-foreground">{service.tag}</p>
      </div>
      <p className="col-span-10 col-start-3 text-muted-foreground leading-relaxed md:col-span-6 md:col-start-6">{service.desc}</p>
      <span className="col-start-3 flex text-primary md:col-span-1 md:col-start-12 md:justify-end">
        <ArrowUpRight
          aria-hidden
          className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
        />
      </span>
    </Link>
  </motion.li>
);

/** Os quatro serviços em lista, cada um a levar à sua página. */
const ServicesSection = () => {
  const { t, language } = useLanguage();

  const services: Service[] = (
    [
      ["sellside", "/sell-side"],
      ["buyside", "/buy-side"],
      ["valuation", "/valuation"],
      ["cf", "/corporate-finance"],
    ] as const
  ).map(([key, path], i) => ({
    no: String(i + 1).padStart(2, "0"),
    title: t(`home.svc.${key}`),
    desc: t(`home.svc.${key}.desc`),
    tag: t(`home.svc.${key}.tag`),
    link: buildPath(language, path),
  }));

  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
        <div className="mb-12 grid grid-cols-1 gap-6 md:mb-16 lg:grid-cols-12">
          <p className="eyebrow lg:col-span-3 lg:pt-3">{t("services.title")}</p>
          <div className="lg:col-span-9">
            <h2 className="section-title mb-0">
              <InlineText text={t("home.services.heading")} />
            </h2>
            <p className="mt-5 max-w-xl text-muted-foreground leading-relaxed">{t("home.services.subheading")}</p>
          </div>
        </div>

        <ul className="border-b border-border">
          {services.map((s, i) => (
            <ServiceRow key={s.no} service={s} index={i} />
          ))}
        </ul>

        <div className="mt-12">
          <Link to={buildPath(language, "/services")} className="btn-outline">
            {t("services.cta")}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
