import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import ContactForms, { ContactDetails } from "@/components/contact/ContactForms";

/** Última secção da home (#contact): título, contactos e os dois formulários lado a lado. */
const ContactSection = () => {
  const { t } = useLanguage();

  return (
    <section id="contact" className="relative overflow-hidden">
      {/* soft top divider */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div
        aria-hidden
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[40rem] h-[40rem] rounded-full"
        style={{ background: "radial-gradient(circle, hsl(var(--accent) / 0.10), transparent 70%)" }}
      />

      <div className="section-container relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-6xl"
        >
          <div className="text-center mb-12">
            <span className="eyebrow mb-6">{t("contact.title")}</span>
            <h2 className="section-title mt-6">
              {t("contact.heading.lead")}<span className="serif-accent text-accent">{t("contact.heading.accent")}</span>.
            </h2>
            <ContactDetails className="mt-6 items-center justify-center" />
          </div>

          <ContactForms headingLevel="h3" />
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
