import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { SplitText } from "@/components/motion/SplitText";
import { AccentTitle } from "@/components/AccentTitle";

interface FloatingOrbProps {
  /** Posição e tamanho (ex.: "-top-32 -right-32 w-[480px] h-[480px]"). */
  className: string;
  /** Token de cor e opacidade do gradiente radial (ex.: "accent", "0.18"). */
  color?: "accent" | "primary";
  alpha: string;
  animationDelay?: string;
}

/** Círculo desfocado decorativo com animação float-slow. */
export const FloatingOrb = ({ className, color = "accent", alpha, animationDelay }: FloatingOrbProps) => {
  const background = `radial-gradient(circle, hsl(var(--${color}) / ${alpha}), transparent 70%)`;
  return (
    <div
      className={`absolute ${className} rounded-full float-slow pointer-events-none`}
      style={animationDelay ? { background, animationDelay } : { background }}
    />
  );
};

interface PageHeroProps {
  eyebrow: string;
  title: string;
  /** Orbs decorativos (FloatingOrb) por trás do conteúdo. */
  orbs: ReactNode;
  /** Deslocamento vertical (px) do conteúdo ao longo do scroll. */
  parallax?: number;
  /** Também desvanece o conteúdo ao longo do scroll. */
  fade?: boolean;
  /** Margem inferior do h1. */
  titleMargin?: string;
  /** Conteúdo abaixo do título (intro). */
  children: ReactNode;
}

/** Hero editorial das páginas institucionais (About, Services, Team). */
export const PageHero = ({ eyebrow, title, orbs, parallax = 100, fade = false, titleMargin = "mb-8", children }: PageHeroProps) => {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, parallax]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.2]);

  return (
    <section ref={heroRef} className="relative overflow-hidden grain" style={{ background: "var(--gradient-hero)" }}>
      {orbs}
      <motion.div
        style={fade ? { y, opacity } : { y }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 md:pt-32 pb-12 md:pb-16 relative z-10"
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl"
        >
          <span className="eyebrow mb-8">{eyebrow}</span>
          <SplitText
            as="h1"
            className={`text-5xl md:text-6xl lg:text-7xl font-heading text-primary tracking-tight leading-[1.05] ${titleMargin} mt-6`}
            highlightLast={1}
          >
            {title}
          </SplitText>
          {children}
        </motion.div>
      </motion.div>
    </section>
  );
};

/** Hero das páginas legais (Privacy, Terms): primeira palavra do título em destaque. */
export const LegalHero = ({ eyebrow, title, lastUpdated }: { eyebrow: string; title: string; lastUpdated: string }) => (
  <section className="relative overflow-hidden grain" style={{ background: "var(--gradient-hero)" }}>
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 md:pt-40 pb-16 md:pb-20 relative z-10">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
        <span className="eyebrow mb-6">{eyebrow}</span>
        <h1 className="text-5xl md:text-6xl font-heading font-light text-primary tracking-tight leading-[1.05] mt-6 mb-6">
          <AccentTitle text={title} accent="first" />
        </h1>
        <p className="text-sm text-muted-foreground font-body font-light tracking-wide">{lastUpdated}</p>
      </motion.div>
    </div>
  </section>
);
