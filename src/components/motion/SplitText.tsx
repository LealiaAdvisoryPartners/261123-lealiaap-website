import { motion, Variants } from "framer-motion";

interface SplitTextProps {
  children: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span" | "div";
  highlightLast?: number; // highlight last N words with serif-accent text-accent
}

const wordVariants: Variants = {
  hidden: { y: "110%", opacity: 0 },
  visible: (i: number) => ({
    y: 0,
    opacity: 1,
    transition: {
      delay: i * 0.06,
      duration: 0.9,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

export const SplitText = ({
  children,
  className = "",
  as = "h1",
  highlightLast,
}: SplitTextProps) => {
  const words = children.split(" ");
  const Tag = motion[as] as typeof motion.h1;

  const isHighlighted = (idx: number) =>
    !!highlightLast && idx >= words.length - highlightLast;

  return (
    <Tag
      className={className}
      initial="hidden"
      animate="visible"
      transition={{ staggerChildren: 0.06, delayChildren: 0 }}
      aria-label={children}
    >
      {words.map((word, i) => (
        <span
          key={i}
          className="inline-block overflow-hidden align-bottom pb-[0.15em] -mb-[0.15em]"
          aria-hidden
        >
          <motion.span
            custom={i}
            variants={wordVariants}
            className={`inline-block ${
              isHighlighted(i) ?"serif-accent text-accent" : ""
            }`}
          >
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
};
