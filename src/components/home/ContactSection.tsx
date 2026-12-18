import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import ContactForms, { ContactDetails } from "@/components/contact/ContactForms";

/** Última secção da home (#contact): título, contactos e os dois formulários lado a lado. */
const ContactSection = () => {
  const { t } = useLanguage();
  return (
    <section id="contact" className="bg-secondary/40">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-8"
      >
        <div className="mb-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <p className="eyebrow lg:col-span-3 lg:pt-3">{t("contact.title")}</p>
          <div className="lg:col-span-9">
            <h2 className="section-title mb-0">
              {t("contact.heading.lead")}
              {t("contact.heading.accent")}.
            </h2>
            <ContactDetails className="mt-8" />
          </div>
        </div>
        <ContactForms headingLevel="h3" />
      </motion.div>
    </section>
  );
};

export default ContactSection;
