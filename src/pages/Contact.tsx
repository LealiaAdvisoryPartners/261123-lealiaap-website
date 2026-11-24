import SEOHead from "@/components/SEOHead";
import { useLanguage } from "@/contexts/LanguageContext";
import { contactCopy } from "@/translations/contact";
import ContactForms, { ContactDetails } from "@/components/contact/ContactForms";

/** /contact: mensagem geral (Netlify Forms) e pedido de reunião (pedido-reuniao), lado a lado. */
const Contact = () => {
  const { language } = useLanguage();
  const c = contactCopy[language].page;

  return (
    <>
      <SEOHead slug="contact" />

      <section className="relative overflow-hidden" style={{ background: "var(--gradient-hero)" }}>
        <div className="mx-auto max-w-6xl px-4 pb-20 pt-28 sm:px-6 md:pb-28 md:pt-36 lg:px-8">
          <div className="max-w-3xl">
            <span className="eyebrow">{c.eyebrow}</span>
            <h1 className="section-title mt-6 text-4xl leading-[1.08] md:text-6xl">{c.title}</h1>
            <p className="mt-6 max-w-2xl text-base font-light leading-relaxed text-muted-foreground md:text-lg">{c.lead}</p>
            <ContactDetails className="mt-6 items-start sm:items-center" />
          </div>

          <div className="mt-12 md:mt-16">
            <ContactForms headingLevel="h2" />
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
