import { useContext } from "react";
import { Award, Factory, Gauge, Layers, Target, TrendingUp } from "lucide-react";
import logo from "@/assets/lealia-logo.png";
import photo from "@/assets/about-story.jpg";
import { TEAM } from "@/lib/team";
import {
  Bars,
  Donut,
  ExampleCtx,
  GOLD,
  GOLD_TINT,
  GREY_BOX,
  GoldIcon,
  Hidden,
  KeyInfo,
  NAVY,
  NextSteps,
  PhotoTile,
  PortugalMap,
  SAND,
  SectionHead,
  SlideChrome,
  Wordmark,
} from "./ExampleDocKit";

/** Diapositivos fictícios do Projeto Exemplo (teaser e memorando). Números inventados, sempre desfocados. */

const YEARS = ["2022", "2023", "2024", "2025"];
const REVENUE = [16.1, 17.4, 18.9, 20.4];
const EBITDA = [2.2, 2.5, 2.7, 2.9];
const ADJ_EBITDA = [2.4, 2.7, 2.9, 3.2];
const HIGHLIGHT_ICONS = [Award, TrendingUp, Factory];
const CARD_ICONS = [Layers, Target, Gauge, TrendingUp];

const useEx = () => useContext(ExampleCtx);
const fmt1 = (v: number) => v.toFixed(1);

/** Capa: fotografia desfocada à esquerda, logótipo e título à direita. */
export const CoverSlide = ({ kind }: { kind: string }) => {
  const { ex } = useEx();
  return (
    <div className="absolute inset-0 flex bg-white font-body" style={{ color: NAVY }}>
      <div role="img" aria-label={ex.hiddenPhoto} className="relative w-1/2 h-full overflow-hidden bg-[#cdd3da]">
        <img
          src={photo}
          alt=""
          loading="lazy"
          decoding="async"
          width={1200}
          height={800}
          className="absolute inset-0 h-full w-full object-cover scale-125 blur-[12px] grayscale-[55%] select-none"
          style={{ objectPosition: "30% 50%" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#022341]/25 to-transparent" />
      </div>
      <div className="relative w-1/2 h-full">
        <img src={logo} alt="" width={1348} height={236} loading="lazy" decoding="async" className="absolute right-[52px] top-[46px] h-[42px] w-auto" />
        <div className="absolute left-[64px] right-[52px] top-1/2 -translate-y-1/2">
          <p className="text-[46px] font-bold leading-[1.08] tracking-[-0.01em]">{kind}</p>
          <p className="mt-[10px] text-[30px] font-bold italic leading-tight">{ex.code}</p>
          <p className="mt-[16px] text-[17px]">{ex.sector}</p>
        </div>
      </div>
    </div>
  );
};

/** Coluna da esquerda comum: resumo (1.ª frase legível) e três destaques. */
const SummaryBlock = () => {
  const { ex } = useEx();
  return (
    <div>
      <SectionHead>{ex.summaryTitle}</SectionHead>
      <div className="px-[14px] py-[11px] text-[11.5px] leading-[1.5] space-y-[6px]" style={{ background: GREY_BOX }}>
        <p>
          {ex.summaryLead} <Hidden kind="text">{ex.summaryRest}</Hidden>
        </p>
        <p>
          <Hidden kind="text">{ex.summarySecond}</Hidden>
        </p>
      </div>
      <ul className="mt-[12px] space-y-[9px]">
        {ex.highlights.map((h, i) => (
          <li key={h.lead} className="flex items-center gap-[12px] text-[11.5px] leading-[1.4]">
            <GoldIcon icon={HIGHLIGHT_ICONS[i % HIGHLIGHT_ICONS.length]} />
            <p>
              <span className="font-bold" style={{ color: GOLD }}>
                {h.lead}
              </span>{" "}
              <Hidden kind="text">{h.text}</Hidden>
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
};

/** Coluna da direita comum: informação-chave, mapa e fotografias. */
const InfoColumn = ({ photos }: { photos: number }) => (
  <div className="flex flex-col gap-[14px] h-full">
    <KeyInfo />
    <div className="flex-1 min-h-0 flex gap-[14px]">
      <PortugalMap className="h-full w-auto flex-none" />
      <div className="flex-1 flex flex-col gap-[8px]">
        {["20% 40%", "70% 60%", "50% 80%"].slice(0, photos).map((p) => (
          <PhotoTile key={p} position={p} className="flex-1 rounded-[3px]" />
        ))}
      </div>
    </div>
  </div>
);

/** Teaser, p. 2: oportunidade de investimento. */
export const OpportunitySlide = () => {
  const { ex } = useEx();
  return (
    <SlideChrome page={2} title={ex.opportunity.title} subtitle={ex.opportunity.subtitle}>
      <div className="grid h-full grid-cols-[1fr_376px] gap-[26px]">
        <div className="flex flex-col justify-between min-w-0">
          <SummaryBlock />
          <div className="grid grid-cols-[1fr_300px] gap-[22px] items-end">
            <div>
              <SectionHead>{ex.historyTitle}</SectionHead>
              <div className="grid grid-cols-2 gap-[20px]">
                <div>
                  <Bars values={REVENUE} labels={YEARS} color={NAVY} height={92} format={fmt1} cagr="+8,2%" />
                  <p className="mt-[4px] text-center text-[10px] text-[#5b6b7c]">{ex.revenue}</p>
                </div>
                <div>
                  <Bars values={EBITDA} labels={YEARS} color={GOLD} height={92} format={fmt1} />
                  <p className="mt-[4px] text-center text-[10px] text-[#5b6b7c]">{ex.ebitda}</p>
                </div>
              </div>
            </div>
            <NextSteps />
          </div>
        </div>
        <InfoColumn photos={3} />
      </div>
    </SlideChrome>
  );
};

/** Último diapositivo do teaser: agradecimento e contactos (públicos). */
export const ThanksSlide = () => {
  const { ex } = useEx();
  return (
    <div className="absolute inset-0 bg-white font-body" style={{ color: NAVY }}>
      <img src={logo} alt="" width={1348} height={236} loading="lazy" decoding="async" className="absolute right-[56px] top-[46px] h-[42px] w-auto" />
      <div className="absolute inset-x-0 top-[150px] h-[440px]" style={{ background: SAND }}>
        <p className="absolute left-[80px] top-[120px] text-[68px] font-bold uppercase tracking-[0.04em] leading-none">{ex.thanks}</p>
        <div className="absolute right-[80px] bottom-[40px] flex gap-[48px] text-[13.5px] leading-[1.6]">
          {TEAM.map((m) => (
            <p key={m.id}>
              <span className="block font-bold">{m.name}</span>
              <span className="block">{m.email}</span>
            </p>
          ))}
          <p className="self-end font-bold">www.lealiaap.com</p>
        </div>
      </div>
      <Wordmark className="absolute right-[56px] bottom-[22px]" />
    </div>
  );
};

/** Memorando, p. 2: sumário executivo. */
export const ExecutiveSlide = () => {
  const { ex } = useEx();
  return (
    <SlideChrome page={2} title={ex.executive.title} subtitle={ex.executive.subtitle}>
      <div className="flex h-full flex-col gap-[22px]">
        <div className="grid grid-cols-[1fr_380px] gap-[26px]">
          <div className="px-[16px] py-[14px] text-[12px] leading-[1.55] space-y-[8px]" style={{ background: GREY_BOX }}>
            <p>
              {ex.summaryLead} <Hidden kind="text">{ex.summaryRest}</Hidden>
            </p>
            <p>
              <Hidden kind="text">
                <strong>{ex.cards[0].title}.</strong> {ex.summarySecond} <strong>{ex.cards[2].title}.</strong>
              </Hidden>
            </p>
          </div>
          <NextSteps />
        </div>
        <div className="grid flex-1 min-h-0 grid-cols-[470px_1fr] gap-[28px]">
          <div>
            <SectionHead>{ex.keyFiguresTitle}</SectionHead>
            <table className="w-full border-collapse text-[11.5px]">
              <tbody>
                {ex.keyFigures.map((k, i) => (
                  <tr key={k.label} style={{ background: i % 2 ? "transparent" : GOLD_TINT }}>
                    <th scope="row" className="py-[7px] pl-[10px] pr-[8px] text-left font-semibold">
                      {k.label}
                    </th>
                    <td className="py-[7px] px-[8px] text-right text-[13px] font-bold whitespace-nowrap">
                      <Hidden>{k.value}</Hidden>
                    </td>
                    <td className="py-[7px] pl-[8px] pr-[10px] text-[10.5px] italic text-[#5b6b7c]">
                      <Hidden kind="text">{k.note}</Hidden>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div>
            <SectionHead>{ex.highlightsTitle}</SectionHead>
            <div className="grid grid-cols-2 gap-[14px]">
              {ex.cards.map((c, i) => (
                <div key={c.title} className="rounded-[12px] border-[1.5px] border-dashed px-[14px] py-[12px]" style={{ borderColor: GOLD }}>
                  <div className="flex items-center gap-[10px] mb-[7px]">
                    <GoldIcon icon={CARD_ICONS[i % CARD_ICONS.length]} size={28} />
                    <p className="text-[12.5px] font-bold leading-tight">{c.title}</p>
                  </div>
                  <p className="text-[11px] leading-[1.45]">
                    <Hidden kind="text">{c.text}</Hidden>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SlideChrome>
  );
};

/** Memorando, p. 3: apresentação da empresa. */
export const OverviewSlide = () => {
  const { ex } = useEx();
  return (
    <SlideChrome page={3} title={ex.overview.title} subtitle={ex.overview.subtitle}>
      <div className="grid h-full grid-cols-[1fr_376px] gap-[26px]">
        <div className="flex flex-col justify-between min-w-0">
          <SummaryBlock />
          <div className="grid grid-cols-[1fr_280px] gap-[24px]">
            <div>
              <SectionHead>{ex.perimeterTitle}</SectionHead>
              <div className="flex items-end gap-[18px]">
                <div className="flex flex-col items-center gap-[8px]">
                  <Donut share={78} size={96} />
                  <ul className="space-y-[2px] text-[10px]">
                    {ex.perimeterLegend.map((l, i) => (
                      <li key={l} className="flex items-center gap-[5px]">
                        <span aria-hidden className="h-[8px] w-[8px] rounded-[1px]" style={{ background: i ? "hsl(220 10% 82%)" : GOLD }} />
                        {l} <Hidden>{i ? "22%" : "78%"}</Hidden>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex-1">
                  <Bars values={ADJ_EBITDA} labels={YEARS} color={GOLD} height={96} format={fmt1} cagr="+10,0%" />
                  <p className="mt-[4px] text-center text-[10px] text-[#5b6b7c]">{ex.ebitda}</p>
                </div>
              </div>
            </div>
            <div>
              <SectionHead>{ex.productsTitle}</SectionHead>
              <ul className="grid grid-cols-2 gap-x-[16px] gap-y-[9px] text-[11px]">
                {ex.products.map((p) => (
                  <li key={p} className="flex items-start gap-[6px]">
                    <span aria-hidden className="mt-[5px] h-[5px] w-[5px] flex-none rounded-full" style={{ background: GOLD }} />
                    <Hidden kind="text">{p}</Hidden>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <InfoColumn photos={3} />
      </div>
    </SlideChrome>
  );
};
