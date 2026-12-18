import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { DOT_MAP, DOT_MAP_ARCS, DOT_MAP_COUNTRIES, DOT_MAP_LAND, DOT_MAP_POINTS } from "@/assets/maps/track-record-dots";
import type { TeamMapCopy } from "@/translations/team-map";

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
const { panama: PANAMA_ARC, ...EUROPE_ARCS } = DOT_MAP_ARCS;
/** Arcos finos na Europa (escondidos no telemóvel, onde a Europa tem ~100 px); o do Panamá é o traço principal. */
const ARCS = [
  { d: PANAMA_ARC, main: true },
  ...Object.values(EUROPE_ARCS).map((d) => ({ d, main: false })),
];

const labelText =
  "whitespace-nowrap leading-none text-[11px] sm:text-xs [text-shadow:0_0_3px_hsl(var(--background)),0_0_6px_hsl(var(--background)),0_0_10px_hsl(var(--background))]";

/**
 * Mapa do track record dos sócios, em pontos: 11 países a dourado (sem setores) e arcos a partir da sede em Lisboa.
 * Só a sede e o Panamá têm etiqueta no mapa; os 11 países vão numa lista ao lado (no oceano, em ecrãs largos)
 * ou por baixo, para a Europa central não ficar com etiquetas sobrepostas.
 * O HTML pré-gerado traz os arcos completos; a animação de desenho só começa depois de montar.
 */
export const TrackRecordMap = ({ copy }: { copy: TeamMapCopy }) => {
  const reduce = useReducedMotion();
  const [animate, setAnimate] = useState(false);
  useEffect(() => setAnimate(!reduce), [reduce]);

  const P = DOT_MAP_POINTS;
  const names = copy.countries.map((c) => c.name);
  const ariaLabel = `${copy.mapLabel}: ${names.slice(0, -1).join(", ")}, ${names[names.length - 1]}. ${copy.hq}.`;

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

            {ARCS.map(({ d, main }, i) => {
              const stroke = main ? "hsl(var(--accent))" : "hsl(var(--primary) / 0.55)";
              const width = main ? 1.4 : 0.9;
              return (
                <g key={i} className={main ? undefined : "hidden sm:inline"}>
                  {main && (
                    <path d={d} fill="none" stroke="hsl(var(--accent) / 0.16)" strokeWidth="5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                  )}
                  {animate ? (
                    <motion.path
                      d={d}
                      fill="none"
                      stroke={stroke}
                      strokeWidth={width}
                      strokeLinecap="round"
                      vectorEffect="non-scaling-stroke"
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={{ once: true, margin: "-80px" }}
                      transition={{ duration: main ? 1.8 : 1.1, delay: main ? 0.3 : 0.9 + i * 0.12, ease: EASE }}
                    />
                  ) : (
                    <path d={d} fill="none" stroke={stroke} strokeWidth={width} strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                  )}
                </g>
              );
            })}

            <circle cx={P.panama[0]} cy={P.panama[1]} r="5" fill="hsl(var(--primary))" stroke="hsl(var(--background))" strokeWidth="2" />
          </g>
        </svg>

        {/* Sede: ponto navy com anel dourado a pulsar */}
        <span aria-hidden className="absolute -translate-x-1/2 -translate-y-1/2" style={pct(P.lisbon)}>
          <span className="absolute -inset-1 rounded-full bg-accent/60 animate-ping [animation-duration:2.4s] motion-reduce:animate-none" />
          <span className="absolute -inset-[3px] rounded-full ring-1 ring-accent" />
          <span className="relative block h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-primary ring-2 ring-background" />
        </span>

        {/* Etiquetas no mapa: só a sede (por baixo do ponto, longe dos arcos) e o Panamá */}
        <span aria-hidden>
          <span className="absolute h-0 w-0" style={pct(P.lisbon)}>
            {/* No telemóvel o texto vai para leste (sobre o Norte de África), porque a oeste cruzava o arco do Panamá */}
            <span className="absolute top-0 left-0 sm:-translate-x-full flex flex-col items-start sm:items-end gap-1 pt-1">
              <span className="block w-px h-3 shrink-0 bg-primary/35" />
              <span className={`${labelText} font-body font-medium text-primary`}>{copy.hq}</span>
            </span>
          </span>
          <span className="absolute h-0 w-0" style={pct(P.panama)}>
            <span className="absolute bottom-0 left-0 -translate-x-2/3 flex flex-col-reverse items-center gap-1 pb-1">
              <span className="block w-px h-3 sm:h-5 shrink-0 bg-primary/35" />
              <span className={`${labelText} font-heading font-semibold uppercase tracking-[0.16em] text-primary/80`}>
                {copy.countries.find((c) => c.key === "panama")?.name}
              </span>
            </span>
          </span>
        </span>

      </div>

      {/* Lista dos 11 países: por baixo do mapa até ao xl; no xl+ sobre o Atlântico Norte vazio, acima do arco do Panamá (a figura tem então a altura do mapa) */}
      <figcaption className="mt-6 xl:mt-0 xl:absolute xl:left-[36%] xl:top-[4%] xl:w-[21%]">
        <p className="text-xs sm:text-[13px] leading-snug text-muted-foreground">{copy.mapLabel}</p>
        <ul className="mt-3 grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-2 gap-x-6 gap-y-2.5">
          {copy.countries.map((c) => (
            <li key={c.key} className="flex items-center gap-2 whitespace-nowrap text-[13px] leading-none text-primary/85 font-body">
              <span aria-hidden className="h-[6px] w-[6px] shrink-0 rounded-full bg-accent" />
              {c.name}
            </li>
          ))}
        </ul>
      </figcaption>
    </figure>
  );
};
