import { createContext, useContext, useEffect, useRef, type ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import photo from "@/assets/about-story.jpg";
import { PT_MAP_MAINLAND, PT_MAP_REGION, PT_MAP_VIEWBOX } from "@/assets/maps/portugal-map";
import type { SellSideExample } from "@/translations/sell-side";

/**
 * Peças do modelo de documento da Lealia (teaser e memorando, 16:9),
 * em HTML/CSS. Cada diapositivo tem 1248 × 702 px e é reduzido à largura disponível.
 */

export const SLIDE_W = 1248;
export const SLIDE_H = 702;

/** Navy dos documentos (igual ao do relatório de avaliação) e tons de dourado do site. */
export const NAVY = "#022341";
export const GOLD = "hsl(var(--gold))";
export const SAND = "hsl(39 48% 80%)";
export const GOLD_TINT = "hsl(39 55% 94%)";
export const GREY_BOX = "hsl(220 14% 95%)";

const ScaleSupport = "scale(tan(atan2(100cqw, 1248px)))";

export const ExampleCtx = createContext<{ ex: SellSideExample; doc: string }>({
  ex: null as unknown as SellSideExample,
  doc: "",
});

/**
 * Moldura 16:9 que reduz o diapositivo de largura fixa à largura do contentor.
 * Em CSS (unidades de contentor + tan/atan2), já no HTML pré-gerado; se o navegador
 * não suportar, o efeito mede a largura e aplica a escala.
 */
export const SlideFrame = ({ children }: { children: ReactNode }) => {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof CSS !== "undefined" && CSS.supports("transform", ScaleSupport)) return;
    const o = outer.current;
    const i = inner.current;
    if (!o || !i) return;
    const apply = () => {
      i.style.transform = `scale(${o.clientWidth / SLIDE_W})`;
    };
    apply();
    const ro = new ResizeObserver(apply);
    ro.observe(o);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={outer} className="relative w-full aspect-video overflow-hidden bg-white [container-type:inline-size]">
      <div
        ref={inner}
        className="absolute left-0 top-0 origin-top-left"
        style={{ width: SLIDE_W, height: SLIDE_H, transform: ScaleSupport }}
      >
        {children}
      </div>
    </div>
  );
};

/** Valor confidencial: desfocado e escondido dos leitores de ecrã, com rótulo acessível. */
export const Hidden = ({
  children,
  kind = "value",
  className = "",
  block = false,
}: {
  children: ReactNode;
  kind?: "value" | "text";
  className?: string;
  block?: boolean;
}) => {
  const { ex } = useContext(ExampleCtx);
  const Tag = block ? "div" : "span";
  return (
    <Tag className={block ? "relative" : "relative inline"}>
      <Tag aria-hidden className={`blur-[4px] select-none pointer-events-none ${block ? "" : "inline"} ${className}`}>
        {children}
      </Tag>
      <span className="sr-only">{kind === "value" ? ex.hiddenValue : ex.hiddenText}</span>
    </Tag>
  );
};

/** Moldura comum: número da página, nome do documento, título, subtítulo, aviso e marca. */
export const SlideChrome = ({
  page,
  title,
  subtitle,
  children,
}: {
  page: number;
  title: string;
  subtitle: string;
  children: ReactNode;
}) => {
  const { ex, doc } = useContext(ExampleCtx);
  return (
    <div className="absolute inset-0 bg-white font-body" style={{ color: NAVY }}>
      <p className="absolute left-[44px] top-[20px] text-[11px] text-[#8a919c]">
        <span className="mr-4 font-semibold">{page}</span>
        {doc} – {ex.code}
      </p>
      <p className="absolute left-[44px] top-[42px] text-[25px] font-bold leading-tight tracking-[-0.005em]">{title}</p>
      <p className="absolute left-[44px] top-[76px] text-[15px] leading-tight" style={{ color: "#4c6580" }}>
        {subtitle}
      </p>
      <div className="absolute left-[44px] right-[44px] top-[116px] bottom-[58px]">{children}</div>
      <p className="absolute left-[44px] bottom-[16px] w-[760px] text-[8.5px] italic leading-[1.4] text-[#9aa1ab]">{ex.disclaimer}</p>
      <Wordmark className="absolute right-[44px] bottom-[18px]" />
    </div>
  );
};

export const Wordmark = ({ className = "" }: { className?: string }) => (
  <p aria-hidden className={`text-[15px] font-semibold tracking-[0.45em] text-[#c9cdd3] ${className}`}>
    LEALIA
  </p>
);

/** Cabeçalho de secção a dourado com sublinhado fino. */
export const SectionHead = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <p className={`border-b pb-[4px] mb-[10px] text-[13.5px] font-bold leading-tight ${className}`} style={{ color: GOLD, borderColor: GOLD }}>
    {children}
  </p>
);

/** Ícone redondo dourado. */
export const GoldIcon = ({ icon: Icon, size = 30 }: { icon: LucideIcon; size?: number }) => (
  <span
    aria-hidden
    className="flex-none inline-flex items-center justify-center rounded-full text-white"
    style={{ width: size, height: size, background: GOLD }}
  >
    <Icon style={{ width: size * 0.52, height: size * 0.52 }} strokeWidth={2} />
  </span>
);

/** Caixa "Próximos passos" com contorno tracejado e chaveta dourada. */
export const NextSteps = ({ className = "" }: { className?: string }) => {
  const { ex } = useContext(ExampleCtx);
  return (
    <div className={`rounded-[14px] border-[1.5px] border-dashed px-[18px] py-[14px] ${className}`} style={{ borderColor: GOLD }}>
      <p className="text-[14px] font-bold mb-[10px]">{ex.nextTitle}</p>
      <div className="flex gap-[12px]">
        <svg aria-hidden width="14" viewBox="0 0 14 100" preserveAspectRatio="none" className="flex-none self-stretch">
          <path d="M12 1 C4 1 7 12 7 25 C7 40 6 49 1 50 C6 51 7 60 7 75 C7 88 4 99 12 99" fill="none" stroke={GOLD} strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
        </svg>
        <ol className="space-y-[9px]">
          {ex.nextSteps.map((s, i) => (
            <li key={s} className="flex gap-[8px] text-[11.5px] leading-[1.35]">
              <span className="font-bold flex-none" style={{ color: GOLD }}>
                {i + 1}.
              </span>
              <span>{s}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
};

/** "Informação-chave": barra dourada e tabela de duas colunas (valores desfocados). */
export const KeyInfo = () => {
  const { ex } = useContext(ExampleCtx);
  const half = Math.ceil(ex.keyInfo.length / 2);
  const cols = [ex.keyInfo.slice(0, half), ex.keyInfo.slice(half)];
  return (
    <div className="border" style={{ borderColor: "hsl(39 50% 80%)" }}>
      <p className="px-[12px] py-[6px] text-[13px] font-bold text-white" style={{ background: GOLD }}>
        {ex.keyInfoTitle}
      </p>
      <div className="grid grid-cols-2">
        {cols.map((col, c) => (
          <dl key={c} className={c ? "border-l" : ""} style={{ borderColor: "hsl(39 50% 86%)" }}>
            {col.map((row, r) => (
              <div
                key={row.label}
                className="flex items-baseline justify-between gap-[6px] px-[10px] py-[5.5px] text-[11px]"
                style={{ background: r % 2 ? "transparent" : GOLD_TINT }}
              >
                <dt className="flex-none text-[#5b6b7c]">{row.label}</dt>
                <dd className="min-w-0 text-right font-semibold">
                  <Hidden>{row.value}</Hidden>
                </dd>
              </div>
            ))}
          </dl>
        ))}
      </div>
    </div>
  );
};

/** Mapa de Portugal continental com uma região destacada a dourado. */
export const PortugalMap = ({ className = "" }: { className?: string }) => (
  <svg aria-hidden viewBox={`0 0 ${PT_MAP_VIEWBOX.width} ${PT_MAP_VIEWBOX.height}`} className={className}>
    <path d={PT_MAP_MAINLAND} fill="hsl(220 12% 90%)" stroke="hsl(220 10% 72%)" strokeWidth="0.8" strokeLinejoin="round" />
    <path d={PT_MAP_REGION} fill={GOLD} stroke="#fff" strokeWidth="1" strokeLinejoin="round" />
  </svg>
);

/** Fotografia desfocada (nunca de clientes: imagem genérica do site). */
export const PhotoTile = ({ position = "50% 50%", className = "" }: { position?: string; className?: string }) => {
  const { ex } = useContext(ExampleCtx);
  return (
    <div role="img" aria-label={ex.hiddenPhoto} className={`relative overflow-hidden bg-[#d9dde3] ${className}`}>
      <img
        src={photo}
        alt=""
        loading="lazy"
        decoding="async"
        width={1200}
        height={800}
        className="absolute inset-0 h-full w-full object-cover scale-125 blur-[7px] grayscale-[35%] select-none"
        style={{ objectPosition: position }}
      />
    </div>
  );
};

/** Barras verticais simples (HTML), valores desfocados por cima e anos por baixo. */
export const Bars = ({
  values,
  labels,
  color,
  height = 110,
  format,
  cagr,
}: {
  values: number[];
  labels: string[];
  color: string;
  height?: number;
  format: (v: number) => string;
  cagr?: string;
}) => {
  const max = Math.max(...values);
  return (
    <div className="relative">
      {cagr && (
        <div aria-hidden className="absolute left-[10%] right-[10%] top-0 h-[22px]">
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 22" preserveAspectRatio="none">
            <path d="M2 20 L98 4" stroke="#7d8da0" strokeWidth="1" vectorEffect="non-scaling-stroke" fill="none" strokeDasharray="3 2" />
          </svg>
          <span
            className="absolute left-1/2 top-[-2px] -translate-x-1/2 rounded-full border bg-white px-[7px] text-[10px] font-bold leading-[16px]"
            style={{ borderColor: NAVY }}
          >
            <span className="blur-[3px] select-none">{cagr}</span>
          </span>
        </div>
      )}
      <div className="flex items-end gap-[10px] px-[4px]" style={{ height: height + (cagr ? 26 : 0) }}>
        {values.map((v, i) => (
          <div key={labels[i]} className="flex-1 flex flex-col items-center justify-end h-full">
            <span className="text-[10px] font-semibold mb-[3px]">
              <Hidden>{format(v)}</Hidden>
            </span>
            <span className="block w-full rounded-t-[2px]" style={{ height: (v / max) * height * 0.78, background: color }} />
          </div>
        ))}
      </div>
      <div className="flex gap-[10px] px-[4px] border-t pt-[3px]" style={{ borderColor: "#b9c2cc" }}>
        {labels.map((l) => (
          <span key={l} className="flex-1 text-center text-[10px] text-[#5b6b7c]">
            {l}
          </span>
        ))}
      </div>
    </div>
  );
};

/** Donut de duas fatias (SVG, sem texto). */
export const Donut = ({ share, size = 110 }: { share: number; size?: number }) => {
  const r = 15.9155; // circunferência = 100
  return (
    <svg aria-hidden viewBox="0 0 42 42" width={size} height={size} className="flex-none -rotate-90">
      <circle cx="21" cy="21" r={r} fill="none" stroke="hsl(220 10% 82%)" strokeWidth="7" />
      <circle cx="21" cy="21" r={r} fill="none" stroke={GOLD} strokeWidth="7" strokeDasharray={`${share} ${100 - share}`} />
    </svg>
  );
};
