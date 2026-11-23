import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { DOT_MAP, DOT_MAP_ARCS, DOT_MAP_COUNTRIES, DOT_MAP_LAND, DOT_MAP_POINTS } from "@/assets/maps/track-record-dots";
import type { SellSideCopy } from "@/translations/sell-side";

const { width: W, height: H, step: S } = DOT_MAP;
const half = S / 2;
const b36 = (s: string) => parseInt(s, 36);

/**
 * Cada ponto é um segmento de comprimento zero com remate redondo ("M x y h0"):
 * um único <path> desenha milhares de pontos e o gzip comprime bem a repetição.
 */
const LAND_D = DOT_MAP_LAND.split("|")
  .map((row, r) => {
    if (!row) return "";
    const y = r * S + half;
    return row
      .split(",")
      .map((run) => {
        const [c, n] = run.split(".").map(b36);
        return `M${c * S + half} ${y}h0` + `m${S} 0h0`.repeat(n - 1);
      })
      .join("");
  })
  .join("");

const GOLD_D = Object.values(DOT_MAP_COUNTRIES)
  .flatMap((cells) => cells.split(","))
  .map((cell) => {
    const [c, r] = cell.split(".").map(b36);
    return `M${c * S + half} ${r * S + half}h0`;
  })
  .join("");

type Pt = readonly [number, number];
const pct = ([x, y]: Pt) => ({ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` });

const EASE = [0.16, 1, 0.3, 1] as const;
const ARCS = [DOT_MAP_ARCS.romania, DOT_MAP_ARCS.panama];

type Dir = "left" | "up" | "down";

/**
 * Etiqueta HTML ancorada a um ponto do mapa (em %), com uma linha-guia de comprimento fixo em px,
 * para o texto ficar nítido e legível em qualquer largura sem se sobrepor às outras.
 */
const Label = ({ at, dir, leader, shift = "-translate-x-1/2", end = false, hq = false, children }: {
  at: Pt;
  dir: Dir;
  /** Classes de comprimento da linha-guia (largura para "left", altura para "up"/"down"). */
  leader: string;
  /** Deslocação horizontal do bloco nas etiquetas verticais. */
  shift?: string;
  /** Etiquetas verticais: texto alinhado à direita da linha-guia (o bloco fica a oeste do ponto). */
  end?: boolean;
  hq?: boolean;
  children: string;
}) => {
  const line = <span className={`block shrink-0 bg-primary/35 ${dir === "left" ? `h-px ${leader}` : `w-px ${leader}`}`} />;
  const text = (
    <span
      className={`whitespace-nowrap leading-none text-[11px] sm:text-xs [text-shadow:0_0_3px_hsl(var(--background)),0_0_6px_hsl(var(--background)),0_0_10px_hsl(var(--background))] ${
        hq ? "font-body font-medium text-primary" : "font-heading font-semibold uppercase tracking-[0.16em] text-primary/80"
      }`}
    >
      {children}
    </span>
  );
  const cross = end ? "-translate-x-full items-end" : `${shift} items-center`;
  const box =
    dir === "left"
      ? "right-0 top-0 -translate-y-1/2 flex-row-reverse items-center gap-1.5 pr-1.5"
      : dir === "up"
        ? `bottom-0 left-0 ${cross} flex-col-reverse gap-1 pb-1`
        : `top-0 left-0 ${cross} flex-col gap-1 pt-1`;
  return (
    <span className="absolute h-0 w-0" style={pct(at)}>
      <span className={`absolute flex ${box}`}>
        {line}
        {text}
      </span>
    </span>
  );
};

/**
 * Mapa do track record dos sócios, em pontos: só países (sem setores), com arcos a partir da sede em Lisboa.
 * O HTML pré-gerado traz os arcos completos; a animação de desenho só começa depois de montar.
 */
export const TrackRecordMap = ({ partners }: { partners: SellSideCopy["partners"] }) => {
  const reduce = useReducedMotion();
  const [animate, setAnimate] = useState(false);
  useEffect(() => setAnimate(!reduce), [reduce]);

  const { countries } = partners;
  const P = DOT_MAP_POINTS;
  const ariaLabel = `${partners.mapLabel}: ${countries.portugal}, ${countries.spain}, ${countries.romania}, ${countries.panama}. ${partners.hq}.`;

  return (
    <figure className="relative">
      <div className="relative w-full" style={{ aspectRatio: `${W} / ${H}` }}>
        <svg role="img" aria-label={ariaLabel} viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full overflow-visible">
          <defs>
            {/* Desvanece a terra para as margens; os países e os arcos ficam a cor plena */}
            <radialGradient id="trm-fade" cx="50%" cy="45%" r="65%">
              <stop offset="55%" stopColor="#fff" />
              <stop offset="100%" stopColor="#262626" />
            </radialGradient>
            <mask id="trm-mask" maskUnits="userSpaceOnUse" x="0" y="0" width={W} height={H}>
              <rect width={W} height={H} fill="url(#trm-fade)" />
            </mask>
          </defs>

          <g aria-hidden="true">
            {/* No telemóvel a grelha fica com ~1,7 px de passo: pontos maiores e mais escuros para a terra se ler */}
            <path
              d={LAND_D}
              mask="url(#trm-mask)"
              stroke="hsl(var(--primary))"
              strokeLinecap="round"
              className="[stroke-opacity:0.3] [stroke-width:4.2px] sm:[stroke-opacity:0.2] sm:[stroke-width:3.1px]"
            />
            <path d={GOLD_D} stroke="hsl(var(--accent))" strokeLinecap="round" className="[stroke-width:5.6px] sm:[stroke-width:3.8px]" />

            {ARCS.map((d, i) => (
              <g key={i}>
                <path d={d} fill="none" stroke="hsl(var(--accent) / 0.16)" strokeWidth="5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                {animate ? (
                  <motion.path
                    d={d}
                    fill="none"
                    stroke="hsl(var(--accent))"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 1.8, delay: 0.3 + i * 0.35, ease: EASE }}
                  />
                ) : (
                  <path d={d} fill="none" stroke="hsl(var(--accent))" strokeWidth="1.4" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                )}
              </g>
            ))}

            {[P.bucharest, P.panama].map(([x, y]) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r="5" fill="hsl(var(--primary))" stroke="hsl(var(--background))" strokeWidth="2" />
            ))}
          </g>
        </svg>

        {/* Sede: ponto navy com anel dourado a pulsar */}
        <span aria-hidden className="absolute -translate-x-1/2 -translate-y-1/2" style={pct(P.lisbon)}>
          <span className="absolute -inset-1 rounded-full bg-accent/60 animate-ping [animation-duration:2.4s] motion-reduce:animate-none" />
          <span className="absolute -inset-[3px] rounded-full ring-1 ring-accent" />
          <span className="relative block h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-primary ring-2 ring-background" />
        </span>

        <span aria-hidden>
          {/* A sede fica por baixo do arco para o Panamá, que sai de Lisboa para oeste */}
          <Label at={P.lisbon} dir="down" leader="h-2 sm:h-3" end hq>
            {partners.hq}
          </Label>
          <Label at={P.porto} dir="up" leader="h-2 sm:h-8">
            {countries.portugal}
          </Label>
          <Label at={P.madrid} dir="down" leader="h-9 sm:h-16">
            {countries.spain}
          </Label>
          <Label at={P.bucharest} dir="up" leader="h-3 sm:h-10">
            {countries.romania}
          </Label>
          <Label at={P.panama} dir="up" leader="h-3 sm:h-5" shift="-translate-x-2/3">
            {countries.panama}
          </Label>
        </span>
      </div>

      {/* Legenda: sobre o oceano vazio no desktop, por baixo do mapa no telemóvel */}
      <figcaption className="mt-5 flex items-start gap-3 text-xs sm:text-[13px] leading-snug text-muted-foreground lg:absolute lg:mt-0 lg:left-[37%] lg:bottom-[7%] lg:max-w-[19%]">
        <span aria-hidden className="mt-[3px] flex shrink-0 gap-[3px]">
          <span className="h-[5px] w-[5px] rounded-full bg-accent" />
          <span className="h-[5px] w-[5px] rounded-full bg-accent" />
          <span className="h-[5px] w-[5px] rounded-full bg-accent" />
        </span>
        <span>{partners.mapLabel}</span>
      </figcaption>
    </figure>
  );
};
