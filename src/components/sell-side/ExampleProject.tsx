import { useEffect, useRef, useState, type ComponentType, type KeyboardEvent } from "react";
import { ChevronLeft, ChevronRight, Info, Maximize2, X } from "lucide-react";
import type { SellSideExample } from "@/translations/sell-side";
import { ExampleCtx, SlideFrame } from "./ExampleDocKit";
import { CoverSlide, ExecutiveSlide, OpportunitySlide, OverviewSlide, ThanksSlide } from "./ExampleSlides";

type Tab = "teaser" | "memo";
const TABS: Tab[] = ["teaser", "memo"];

/** Nomes dos documentos como aparecem nos originais (em inglês em todas as línguas). */
const DOC_NAME: Record<Tab, string> = { teaser: "Investment Teaser", memo: "Information Memorandum" };

const TeaserCover = () => <CoverSlide kind={DOC_NAME.teaser} />;
const MemoCover = () => <CoverSlide kind={DOC_NAME.memo} />;

const DECKS: Record<Tab, ComponentType[]> = {
  teaser: [TeaserCover, OpportunitySlide, ThanksSlide],
  memo: [MemoCover, ExecutiveSlide, OverviewSlide],
};

const fill = (s: string, n: number, total: number) => s.replace("{n}", String(n)).replace("{total}", String(total));

/**
 * "Projeto Exemplo": teaser e memorando fictícios no modelo real dos documentos da Lealia
 * (diapositivos 16:9), com a informação confidencial desfocada. Todos os diapositivos ficam
 * no HTML pré-gerado; os inativos só são escondidos.
 */
export const ExampleProject = ({ ex }: { ex: SellSideExample }) => {
  const [tab, setTab] = useState<Tab>("teaser");
  const [slide, setSlide] = useState<Record<Tab, number>>({ teaser: 0, memo: 0 });
  const tabRefs = useRef<Record<Tab, HTMLButtonElement | null>>({ teaser: null, memo: null });

  const select = (t: Tab, focus = false) => {
    setTab(t);
    if (focus) tabRefs.current[t]?.focus();
  };

  const onTabKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft" && e.key !== "Home" && e.key !== "End") return;
    e.preventDefault();
    const i = TABS.indexOf(tab);
    const nextIndex = e.key === "Home" ? 0 : e.key === "End" ? TABS.length - 1 : (i + (e.key === "ArrowRight" ? 1 : -1) + TABS.length) % TABS.length;
    select(TABS[nextIndex], true);
  };

  const go = (t: Tab, to: number) => {
    const total = DECKS[t].length;
    setSlide((s) => ({ ...s, [t]: (to + total) % total }));
  };

  const onDeckKeyDown = (t: Tab) => (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget) return;
    if (e.key === "ArrowRight") go(t, slide[t] + 1);
    else if (e.key === "ArrowLeft") go(t, slide[t] - 1);
    else return;
    e.preventDefault();
  };

  // Ampliado: o próprio visualizador passa a ecrã inteiro (os slides escalam com o contentor).
  const [expanded, setExpanded] = useState(false);
  useEffect(() => {
    if (!expanded) return;
    const onKey = (e: globalThis.KeyboardEvent) => e.key === "Escape" && setExpanded(false);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [expanded]);

  const navBtn =
    "flex-none inline-flex items-center justify-center w-9 h-9 rounded-full border border-primary/15 bg-background text-primary transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent";

  return (
    <figure
      role={expanded ? "dialog" : undefined}
      aria-modal={expanded ? true : undefined}
      aria-label={expanded ? ex.title : undefined}
      className={
        expanded
          ? "fixed inset-0 z-[120] m-0 overflow-y-auto bg-background/95 backdrop-blur-sm p-4 sm:p-8 text-base leading-normal [&>*]:mx-auto [&>*]:max-w-[min(94vw,1400px,calc((100vh-15rem)*16/9))]"
          : "!mt-10 text-base leading-normal rounded-3xl border border-primary/10 bg-secondary/60 p-3 sm:p-6 md:p-8"
      }
    >
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6 px-1 sm:px-0">
        <figcaption>
          <p className="text-lg md:text-xl font-heading font-light text-primary">{ex.title}</p>
          <p className="mt-1 text-sm font-light text-muted-foreground leading-relaxed">{ex.intro}</p>
        </figcaption>
        <span className="self-start inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-xs font-medium text-primary sm:whitespace-nowrap">
          <Info className="w-3.5 h-3.5 text-accent flex-none" aria-hidden />
          {ex.badge}
        </span>
      </div>

      <div role="tablist" aria-label={ex.tabsLabel} onKeyDown={onTabKeyDown} className="inline-flex rounded-full border border-primary/10 bg-background p-1 mb-5">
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

      {TABS.map((t) => {
        const deck = DECKS[t];
        const current = slide[t];
        return (
          <div
            key={t}
            role="tabpanel"
            id={`example-panel-${t}`}
            aria-labelledby={`example-tab-${t}`}
            aria-roledescription="carousel"
            hidden={tab !== t}
            tabIndex={0}
            onKeyDown={onDeckKeyDown(t)}
            className="rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-secondary"
          >
            <ExampleCtx.Provider value={{ ex, doc: DOC_NAME[t] }}>
              <div className="overflow-hidden rounded-[3px] bg-white ring-1 ring-primary/10 shadow-[0_2px_6px_hsl(220_30%_12%/0.06),0_18px_40px_-12px_hsl(220_30%_12%/0.28)]">
                {deck.map((Slide, i) => (
                  <div
                    key={i}
                    role="group"
                    aria-roledescription="slide"
                    aria-label={fill(ex.nav.slideOf, i + 1, deck.length)}
                    hidden={i !== current}
                    className="animate-in fade-in duration-500 motion-reduce:animate-none"
                  >
                    <SlideFrame>
                      <Slide />
                    </SlideFrame>
                  </div>
                ))}
              </div>
            </ExampleCtx.Provider>

            <div className="mt-4 flex items-center justify-center gap-3">
              <button type="button" className={navBtn} aria-label={ex.nav.prev} onClick={() => go(t, current - 1)}>
                <ChevronLeft className="w-4 h-4" aria-hidden />
              </button>
              <div role="group" aria-label={ex.nav.slides} className="flex items-center gap-1">
                {deck.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-label={fill(ex.nav.goTo, i + 1, deck.length)}
                    aria-current={i === current ? "true" : undefined}
                    onClick={() => go(t, i)}
                    className="group flex items-center justify-center w-6 h-9 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <span
                      className={`block h-2 rounded-full transition-all duration-300 ${
                        i === current ? "w-5 bg-accent" : "w-2 bg-primary/20 group-hover:bg-primary/40"
                      }`}
                    />
                  </button>
                ))}
              </div>
              <span aria-live="polite" className="min-w-[2.5rem] text-center text-xs tabular-nums text-muted-foreground">
                {current + 1}/{deck.length}
              </span>
              <button type="button" className={navBtn} aria-label={ex.nav.next} onClick={() => go(t, current + 1)}>
                <ChevronRight className="w-4 h-4" aria-hidden />
              </button>
              <button
                type="button"
                onClick={() => setExpanded((v) => !v)}
                className="ml-2 inline-flex items-center gap-1.5 rounded-full border border-primary/15 bg-background px-3.5 h-9 text-xs font-medium text-primary transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                {expanded ? <X className="w-3.5 h-3.5" aria-hidden /> : <Maximize2 className="w-3.5 h-3.5" aria-hidden />}
                {expanded ? ex.nav.close : ex.nav.expand}
              </button>
            </div>
          </div>
        );
      })}
    </figure>
  );
};
