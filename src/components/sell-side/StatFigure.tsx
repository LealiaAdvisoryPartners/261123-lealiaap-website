import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import type { SellSideFigure } from "@/translations/sell-side";

/**
 * Número que conta de 0 até ao valor final quando entra no ecrã.
 * O HTML pré-gerado traz já o valor final; a contagem só começa depois de montar.
 */
export const CountUp = ({ to }: { to: number }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const [value, setValue] = useState(to);

  // Sem "reduzir movimento": parte do zero até ficar visível.
  useEffect(() => {
    if (!reduce) setValue(0);
  }, [reduce]);

  useEffect(() => {
    if (reduce || !inView) return;
    const controls = animate(0, to, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduce, to]);

  return (
    <>
      <span ref={ref} aria-hidden className="tabular-nums">
        {value}
      </span>
      <span className="sr-only">{to}</span>
    </>
  );
};

/** Um número da faixa de estatísticas: prefixo, valor animado e sufixo. */
export const StatFigure = ({ figure, className = "" }: { figure: SellSideFigure; className?: string }) => (
  <span className={`whitespace-nowrap ${className}`}>
    {figure.pre}
    <CountUp to={figure.n} />
    {figure.post}
  </span>
);
