import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { motion } from "framer-motion";
import { Info } from "lucide-react";
import logo from "@/assets/lealia-logo.png";
import type { SellSideCopy } from "@/translations/sell-side";

type Tab = "teaser" | "memo";
const TABS: Tab[] = ["teaser", "memo"];

/** Folha A4 ao alto, em HTML (cresce se o texto não couber). */
const Sheet = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div
    className={`relative w-full aspect-[1/1.414] flex flex-col rounded-[3px] shadow-[var(--shadow-elegant)] ring-1 ring-primary/5 font-body ${className}`}
  >
    {children}
  </div>
);

const Label = ({ children }: { children: ReactNode }) => (
  <p className="text-[8.5px] uppercase tracking-[0.22em] text-accent font-semibold mb-1.5">{children}</p>
);

const SheetFooter = ({ badge, page }: { badge: string; page?: number }) => (
  <div className="mt-auto flex items-center justify-between gap-2 border-t border-primary/10 px-5 py-2.5">
    <img src={logo} alt="" width={1348} height={236} loading="lazy" decoding="async" className="h-2.5 w-auto opacity-80" />
    <span className="text-[7.5px] text-primary/60 text-right">
      {badge}
      {page ? ` · ${page}` : ""}
    </span>
  </div>
);

/**
 * "Projeto Exemplo": teaser e duas páginas de memorando fictícios, em HTML/CSS,
 * com a estrutura dos documentos da Lealia. Nunca documentos reais.
 */
export const ExampleProject = ({ ex }: { ex: SellSideCopy["example"] }) => {
  const [tab, setTab] = useState<Tab>("teaser");
  const [switched, setSwitched] = useState(false);
  const tabRefs = useRef<Record<Tab, HTMLButtonElement | null>>({ teaser: null, memo: null });

  const select = (t: Tab, focus = false) => {
    setTab(t);
    setSwitched(true);
    if (focus) tabRefs.current[t]?.focus();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft" && e.key !== "Home" && e.key !== "End") return;
    e.preventDefault();
    const i = TABS.indexOf(tab);
    const nextIndex = e.key === "Home" ? 0 : e.key === "End" ? TABS.length - 1 : (i + (e.key === "ArrowRight" ? 1 : -1) + TABS.length) % TABS.length;
    select(TABS[nextIndex], true);
  };

  const panelMotion = (t: Tab) => ({
    initial: switched ? { opacity: 0, y: 10 } : false,
    animate: tab === t ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
  });

  return (
    <figure className="!mt-10 text-base leading-normal rounded-3xl border border-primary/10 bg-secondary/60 p-4 sm:p-6 md:p-8">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
        <figcaption>
          <p className="text-lg md:text-xl font-heading font-light text-primary">{ex.title}</p>
          <p className="mt-1 text-sm font-light text-muted-foreground leading-relaxed">{ex.intro}</p>
        </figcaption>
        <span className="self-start inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-xs font-medium text-primary whitespace-nowrap">
          <Info className="w-3.5 h-3.5 text-accent" aria-hidden />
          {ex.badge}
        </span>
      </div>

      <div role="tablist" aria-label={ex.tabsLabel} onKeyDown={onKeyDown} className="inline-flex rounded-full border border-primary/10 bg-background p-1 mb-6">
        {TABS.map((t) => (
          <button
            key={t}
            ref={(el) => {
              tabRefs.current[t] = el;
            }}
            type="button"
            role="tab"
            id={`example-tab-${t}`}
            aria-selected={tab === t}
            aria-controls={`example-panel-${t}`}
            tabIndex={tab === t ? 0 : -1}
            onClick={() => select(t)}
            className={`px-5 py-1.5 rounded-full text-sm font-body transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
              tab === t ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-primary"
            }`}
          >
            {ex.tabs[t]}
          </button>
        ))}
      </div>

      {/* Teaser: uma página anónima */}
      <div role="tabpanel" id="example-panel-teaser" aria-labelledby="example-tab-teaser" hidden={tab !== "teaser"} tabIndex={0}>
        <motion.div key={tab === "teaser" ? "on" : "off"} {...panelMotion("teaser")} className="max-w-[440px] mx-auto">
          <Sheet className="bg-white text-primary overflow-visible">
            <div className="bg-primary text-primary-foreground rounded-t-[3px] px-5 pt-5 pb-4">
              <div className="flex items-start justify-between gap-3">
                <p className="text-[8px] uppercase tracking-[0.22em] text-accent font-semibold">{ex.teaserKind}</p>
                <p className="text-[7.5px] uppercase tracking-[0.18em] text-primary-foreground/70 text-right">{ex.confidential}</p>
              </div>
              <p className="mt-3 text-xl font-light tracking-tight">{ex.code}</p>
              <p className="text-[10px] text-primary-foreground/70">{ex.subtitle}</p>
            </div>
            <div className="px-5 py-4 space-y-4">
              <div>
                <Label>{ex.companyTitle}</Label>
                <p className="text-[10px] leading-relaxed text-primary/80">{ex.companyText}</p>
              </div>
              <div>
                <Label>{ex.figuresTitle}</Label>
                <div className="grid grid-cols-4 gap-1.5">
                  {ex.figures.map((f) => (
                    <div key={f.label} className="border-l-2 border-accent bg-secondary/80 px-2 py-1.5">
                      <p className="text-[13px] font-medium leading-none">{f.value}</p>
                      <p className="mt-1 text-[7.5px] leading-tight text-primary/65">{f.label}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <Label>{ex.highlightsTitle}</Label>
                <ul className="space-y-1">
                  {ex.highlights.map((h) => (
                    <li key={h} className="flex gap-2 text-[10px] leading-snug text-primary/80">
                      <span className="mt-[5px] w-1 h-1 rounded-full bg-accent flex-none" aria-hidden />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>{ex.dealTitle}</Label>
                  <p className="text-[9.5px] leading-relaxed text-primary/80">{ex.dealText}</p>
                </div>
                <div>
                  <Label>{ex.nextTitle}</Label>
                  <p className="text-[9.5px] leading-relaxed text-primary/80">{ex.nextText}</p>
                </div>
              </div>
            </div>
            <SheetFooter badge={ex.badge} />
          </Sheet>
        </motion.div>
      </div>

      {/* Memorando: capa com aviso de confidencialidade + sumário executivo */}
      <div role="tabpanel" id="example-panel-memo" aria-labelledby="example-tab-memo" hidden={tab !== "memo"} tabIndex={0}>
        <motion.div key={tab === "memo" ? "on" : "off"} {...panelMotion("memo")} className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 max-w-[440px] sm:max-w-none mx-auto">
          <Sheet className="bg-primary text-primary-foreground overflow-hidden">
            <div aria-hidden className="absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-accent/15 to-transparent" />
            <div className="relative flex flex-col h-full px-6 py-6">
              <p className="text-[8px] uppercase tracking-[0.3em] text-primary-foreground/70">Lealia Advisory Partners</p>
              <div className="mt-auto">
                <div className="h-px w-10 bg-accent mb-4" aria-hidden />
                <p className="text-[8.5px] uppercase tracking-[0.25em] text-accent font-semibold">{ex.memoKind}</p>
                <p className="mt-2 text-2xl font-light tracking-tight">{ex.code}</p>
                <p className="text-[10px] text-primary-foreground/70">{ex.subtitle}</p>
                <span className="mt-4 inline-block rounded-full border border-accent/60 px-2.5 py-0.5 text-[7.5px] uppercase tracking-[0.2em] text-accent">
                  {ex.confidential}
                </span>
              </div>
              <div className="mt-auto rounded-md border border-primary-foreground/15 bg-primary-foreground/5 p-3">
                <p className="text-[8px] uppercase tracking-[0.2em] text-primary-foreground/80 font-semibold mb-1">{ex.noticeTitle}</p>
                <p className="text-[8.5px] leading-relaxed text-primary-foreground/70">{ex.noticeText}</p>
              </div>
              <div className="mt-4 flex items-center justify-between gap-2 text-[7.5px] text-primary-foreground/60">
                <span>{ex.preparedBy}</span>
                <span>{ex.badge}</span>
              </div>
            </div>
          </Sheet>

          <Sheet className="bg-white text-primary">
            <div className="flex items-center justify-between gap-2 border-b border-primary/10 px-5 py-2.5">
              <span className="min-w-0 truncate text-[7.5px] uppercase tracking-[0.2em] text-primary/60">{ex.memoKind}</span>
              <span className="whitespace-nowrap text-[7.5px] text-primary/60">{ex.confidential}</span>
            </div>
            <div className="px-5 py-4 space-y-3">
              <p className="text-base font-light tracking-tight">{ex.summaryTitle}</p>
              <p className="text-[9.5px] leading-relaxed text-primary/80">{ex.summaryText}</p>
              <div className="grid grid-cols-2 gap-1.5">
                {ex.figures.map((f) => (
                  <div key={f.label} className="rounded-sm bg-secondary/80 border-t-2 border-accent px-2.5 py-2">
                    <p className="text-base font-light leading-none">{f.value}</p>
                    <p className="mt-1 text-[8px] text-primary/65">{f.label}</p>
                  </div>
                ))}
              </div>
              <div>
                <Label>{ex.highlightsTitle}</Label>
                <ol className="space-y-1.5">
                  {ex.highlights.map((h, i) => (
                    <li key={h} className="flex gap-2.5 text-[10px] leading-snug text-primary/80">
                      <span className="text-accent font-semibold tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                      {h}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
            <SheetFooter badge={ex.badge} page={2} />
          </Sheet>
        </motion.div>
      </div>
    </figure>
  );
};
