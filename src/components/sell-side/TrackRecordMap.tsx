import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { TRACK_MAP_COUNTRIES, TRACK_MAP_LAND, TRACK_MAP_POINTS } from "@/assets/maps/track-record-map";
import type { SellSideCopy } from "@/translations/sell-side";

/** Recorte do mapa (coordenadas do viewBox gerado): do Panamá ao Mar Negro. */
const VB = { x: 40, y: 60, w: 900, h: 470 };
const pct = ([x, y]: readonly [number, number]) => ({ left: `${((x - VB.x) / VB.w) * 100}%`, top: `${((y - VB.y) / VB.h) * 100}%` });

type Dest = "spain" | "romania" | "panama";
const DESTS: Dest[] = ["spain", "romania", "panama"];

/** Arco de Lisboa até ao destino, curvado para norte (como uma rota aérea). */
const arc = (to: Dest) => {
  const [x0, y0] = TRACK_MAP_POINTS.lisbon;
  const [x1, y1] = TRACK_MAP_POINTS[to];
  const dist = Math.hypot(x1 - x0, y1 - y0);
  const cx = (x0 + x1) / 2;
  const cy = Math.min(y0, y1) - dist * 0.28;
  return `M${x0},${y0} Q${cx.toFixed(1)},${cy.toFixed(1)} ${x1},${y1}`;
};

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Mapa do track record dos sócios: só países (sem setores), com arcos a partir da sede em Lisboa.
 * O HTML pré-gerado traz os arcos completos; a animação de desenho só começa depois de montar.
 */
export const TrackRecordMap = ({ partners }: { partners: SellSideCopy["partners"] }) => {
  const reduce = useReducedMotion();
  const [animate, setAnimate] = useState(false);
  useEffect(() => setAnimate(!reduce), [reduce]);

  const { countries } = partners;
  const labels: { key: string; text: string; at: readonly [number, number]; className: string }[] = [
    { key: "portugal", text: countries.portugal, at: TRACK_MAP_POINTS.lisbon, className: "-translate-x-[calc(100%+10px)] -translate-y-[130%]" },
    { key: "hq", text: partners.hq, at: TRACK_MAP_POINTS.lisbon, className: "-translate-x-[calc(100%+10px)] translate-y-[10%] text-primary font-medium" },
    { key: "spain", text: countries.spain, at: TRACK_MAP_POINTS.spain, className: "translate-x-[6px] -translate-y-[160%]" },
    { key: "romania", text: countries.romania, at: TRACK_MAP_POINTS.romania, className: "-translate-x-[75%] -translate-y-[190%]" },
    { key: "panama", text: countries.panama, at: TRACK_MAP_POINTS.panama, className: "translate-x-[12px] translate-y-[20%]" },
  ];

  return (
    <figure className="mt-8">
      <div className="relative aspect-[900/470] w-full">
        <svg aria-hidden viewBox={`${VB.x} ${VB.y} ${VB.w} ${VB.h}`} className="absolute inset-0 h-full w-full">
          <path d={TRACK_MAP_LAND} fill="hsl(var(--primary) / 0.055)" />
          {Object.entries(TRACK_MAP_COUNTRIES).map(([k, d]) => (
            <path key={k} d={d} fill="hsl(var(--accent))" stroke="hsl(var(--background))" strokeWidth="0.6" strokeLinejoin="round" />
          ))}
          {DESTS.map((d, i) =>
            animate ? (
              <motion.path
                key={d}
                d={arc(d)}
                fill="none"
                stroke="hsl(var(--accent))"
                strokeWidth="1.4"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 1.6, delay: 0.2 + i * 0.25, ease: EASE }}
              />
            ) : (
              <path key={d} d={arc(d)} fill="none" stroke="hsl(var(--accent))" strokeWidth="1.4" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            ),
          )}
          {DESTS.map((d) => (
            <circle key={d} cx={TRACK_MAP_POINTS[d][0]} cy={TRACK_MAP_POINTS[d][1]} r="3.2" fill="hsl(var(--primary))" stroke="hsl(var(--background))" strokeWidth="1.2" />
          ))}
        </svg>

        {/* Sede: ponto navy com anel a pulsar */}
        <span aria-hidden className="absolute -translate-x-1/2 -translate-y-1/2" style={pct(TRACK_MAP_POINTS.lisbon)}>
          <span className="absolute inset-0 rounded-full bg-accent/50 animate-ping motion-reduce:animate-none" />
          <span className="relative block h-2.5 w-2.5 rounded-full bg-primary ring-2 ring-background" />
        </span>

        <ul>
          {labels.map((l) => (
            <li
              key={l.key}
              className={`absolute whitespace-nowrap text-[10px] sm:text-xs leading-none tracking-wide text-foreground/80 ${l.className}`}
              style={pct(l.at)}
            >
              {l.text}
            </li>
          ))}
        </ul>
      </div>
      <figcaption className="mt-3 text-[11px] uppercase tracking-[0.25em] text-muted-foreground">{partners.mapLabel}</figcaption>
    </figure>
  );
};
