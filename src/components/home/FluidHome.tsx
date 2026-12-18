import ContactSection from "@/components/home/ContactSection";
import HeroSection from "@/components/home/sections/HeroSection";
import ManifestoSection from "@/components/home/sections/ManifestoSection";
import ServicesSection from "@/components/home/sections/ServicesSection";
import TeamSection from "@/components/home/sections/TeamSection";
import ValuesSection from "@/components/home/sections/ValuesSection";

/**
 * Página inicial, design "sharp": secções sobre fundo liso, separadas por linhas finas, com uma
 * única faixa azul-marinho (os princípios). Sem fundo animado nem efeitos de scroll.
 */
const FluidHome = () => (
  <div>
    <HeroSection />
    <ManifestoSection />
    <ServicesSection />
    <TeamSection />
    <ValuesSection />
    <ContactSection />
  </div>
);

export default FluidHome;
