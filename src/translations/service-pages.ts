import type { Language } from "@/contexts/language-context";

/**
 * Páginas de serviço (/<idioma>/buy-side/, /corporate-finance/, /performance/) e a secção
 * "Avaliação" da página de Serviços.
 * Factos apenas da apresentação de clientes da Lealia; PT é a fonte, EN e ES são traduções.
 * Sem montantes de honorários nem preços (o preço do relatório completo só aparece no checkout).
 */

export type ServicePageSlug = "buy-side" | "corporate-finance" | "performance";

/** Caminho sem idioma (ex.: "/sell-side"); o idioma entra via buildPath. */
export type ServiceLink = { label: string; path: string };

export type ServiceItem = {
  title: string;
  text: string;
  /** Lista curta (componentes, alavancas, entregáveis). */
  points?: string[];
};

export type ServicePageCopy = {
  hero: {
    eyebrow: string;
    title: string;
    /** Número de palavras finais do título em itálico dourado. */
    highlightLast: number;
    intro: string[];
    ctaPartner: string;
    secondary?: ServiceLink;
  };
  steps?: { eyebrow: string; title: string; duration?: string; items: ServiceItem[] };
  offer?: {
    eyebrow: string;
    title: string;
    items: ServiceItem[];
    /** Cartão final a apontar para outro serviço (ex.: Avaliação). */
    linkCard?: { title: string; text: string } & ServiceLink;
  };
  context?: { eyebrow: string; title: string; body: string[]; link?: ServiceLink };
  how: { eyebrow: string; title: string; body: string[] };
  related: { eyebrow: string; title: string; items: ({ text: string } & ServiceLink)[] };
  final: { title: string; body: string; ctaPartner: string; secondary: ServiceLink };
};

/** Secção "Avaliação" da página de Serviços. */
export type ServicesValuationCopy = {
  /** Nome curto na barra lateral. */
  nav: string;
  title: string;
  desc: string;
  items: { tag: string; title: string; text: string }[];
};

export type ServicePagesCopy = {
  pages: Record<ServicePageSlug, ServicePageCopy>;
  valuation: ServicesValuationCopy;
  /** Links "saber mais" no fim de cada secção da página de Serviços. */
  more: { buySide: string; valuation: string; corporateFinance: string; performance: string };
};

const pt: ServicePagesCopy = {
  pages: {
    "buy-side": {
      hero: {
        eyebrow: "M&A Buy-side",
        title: "Comprar uma empresa começa pela estratégia",
        highlightLast: 1,
        intro: [
          "Ajudamos a definir e a pôr em prática a sua estratégia de aquisições. Primeiro alinhamos os critérios de investimento e as prioridades estratégicas; depois identificamos e avaliamos os alvos que os cumprem.",
          "Damos apoio financeiro e transacional ao longo de todo o processo, sempre em estreita colaboração com a sua equipa interna de M&A ou com a gestão.",
        ],
        ctaPartner: "Falar com um sócio",
      },
      steps: {
        eyebrow: "O processo",
        title: "Cinco passos, da estratégia ao fecho",
        duration: "Duração prevista: 3 a 6 meses",
        items: [
          {
            title: "Estratégia e critérios de investimento",
            text: "Apoiamos a definição ou a revisão da sua estratégia de M&A e dos critérios de investimento.",
          },
          {
            title: "Identificação de oportunidades",
            text: "Identificamos, apresentamos e recomendamos oportunidades de investimento alinhadas com essa estratégia.",
          },
          {
            title: "Análise, estruturação e proposta",
            text: "Fazemos a análise financeira e de investimento dos alvos selecionados, estruturamos a operação e negociamos a proposta não vinculativa (NBO) ou a carta de intenções (LOI).",
          },
          {
            title: "Due diligence",
            text: "Coordenamos a due diligence, atualizamos a análise financeira com o que ela revela e, se for o caso, renegociamos os termos.",
          },
          {
            title: "Documentação e negociação",
            text: "Trabalhamos com os seus assessores jurídicos nas cláusulas financeiras e comerciais dos documentos da transação e apoiamos as negociações.",
          },
        ],
      },
      offer: {
        eyebrow: "O nosso apoio",
        title: "Apoio financeiro e transacional do início ao fim",
        items: [
          { title: "Avaliações e planos de negócio", text: "Avaliação dos alvos e planos de negócio que sustentam a decisão de investimento." },
          { title: "Análise financeira detalhada", text: "Análise aprofundada da informação financeira de cada alvo." },
          { title: "Análise de sinergias", text: "Análise das sinergias entre a sua empresa e o alvo." },
          { title: "Estruturação da operação", text: "Desenho da estrutura da transação e apoio na negociação dos termos." },
          { title: "Due diligence e documentação", text: "Coordenação da due diligence e da documentação da transação." },
        ],
      },
      how: {
        eyebrow: "Como trabalhamos",
        title: "Ao lado da sua equipa",
        body: [
          "Trabalhamos em estreita colaboração com a sua equipa interna de M&A ou com a gestão e, na documentação, com os seus assessores jurídicos. Os sócios acompanham o processo em cada passo.",
          "Os honorários ficam definidos numa proposta, antes de começarmos.",
        ],
      },
      related: {
        eyebrow: "Serviços relacionados",
        title: "Outros serviços",
        items: [
          { label: "Vender a sua empresa", path: "/sell-side", text: "O processo de venda passo a passo, da preparação ao fecho." },
          { label: "Avaliação de empresas", path: "/valuation", text: "Relatório preliminar gratuito, relatório completo e avaliações à medida." },
          { label: "Corporate Finance", path: "/corporate-finance", text: "Planos de negócio, estudos de viabilidade e apoio financeiro ad hoc." },
        ],
      },
      final: {
        title: "Vamos falar sobre a sua próxima aquisição",
        body: "Numa primeira conversa com um dos sócios percebemos o que procura e como o podemos apoiar.",
        ctaPartner: "Marcar conversa com um sócio",
        secondary: { label: "Ver todos os serviços", path: "/services" },
      },
    },

    "corporate-finance": {
      hero: {
        eyebrow: "Corporate Finance",
        title: "Decisões estratégicas com pressupostos claros",
        highlightLast: 2,
        intro: [
          "Damos-lhe ferramentas analíticas para apoiar decisões estratégicas: modelos robustos e flexíveis para avaliar cenários, analisar riscos e retornos e decidir com base em pressupostos claros e transparentes.",
        ],
        ctaPartner: "Falar com um sócio",
      },
      offer: {
        eyebrow: "Serviços",
        title: "Três formas de apoio",
        items: [
          {
            title: "Plano de negócios",
            text: "Planos de negócio integrados, com:",
            points: [
              "Modelos financeiros",
              "Principais drivers de valor e KPIs",
              "Cenários base, otimista e conservador",
              "Outputs claros para uso interno, bancos e potenciais investidores",
            ],
          },
          {
            title: "Estudo de viabilidade",
            text: "Uma recomendação estruturada de avançar ou não (go/no-go), assente em:",
            points: [
              "Contexto de mercado e concorrencial",
              "Definição e teste do modelo de negócio",
              "Projeções financeiras",
              "Principais riscos e medidas de mitigação",
              "Comparação de cenários alternativos",
            ],
          },
          {
            title: "Serviços financeiros ad hoc",
            text: "Contacte-nos para discutir como podemos apoiar as necessidades específicas da sua empresa.",
          },
        ],
        linkCard: {
          title: "Avaliação de empresas",
          text: "Para avaliar a sua empresa, uma unidade de negócio ou um ativo, veja o nosso serviço de avaliação.",
          label: "Ver avaliação de empresas",
          path: "/valuation",
        },
      },
      context: {
        eyebrow: "Onde se aplica",
        title: "Na empresa de hoje ou num projeto novo",
        body: [
          "Os mesmos modelos servem para analisar a empresa e os ativos atuais ou para avaliar novos projetos e oportunidades: investimentos em capex, aquisições, joint ventures ou novas linhas de negócio.",
          "Podem ser um trabalho autónomo ou fazer parte de um processo de M&A.",
        ],
        link: { label: "Ver M&A buy-side", path: "/buy-side" },
      },
      how: {
        eyebrow: "Como trabalhamos",
        title: "Com os sócios, ao lado da sua equipa",
        body: [
          "Cada trabalho é acompanhado pelos sócios e construído com a sua equipa, com pressupostos claros e outputs que pode usar internamente e junto de bancos ou investidores.",
          "Os honorários ficam definidos numa proposta, antes de começarmos.",
        ],
      },
      related: {
        eyebrow: "Serviços relacionados",
        title: "Outros serviços",
        items: [
          { label: "Avaliação de empresas", path: "/valuation", text: "Relatório preliminar gratuito, relatório completo e avaliações à medida." },
          { label: "M&A Buy-side", path: "/buy-side", text: "Estratégia de aquisições, análise de alvos, due diligence e negociação." },
          { label: "Melhoria de Performance", path: "/performance", text: "Diagnóstico, plano e implementação para aumentar rentabilidade e caixa." },
        ],
      },
      final: {
        title: "Fale connosco antes de decidir",
        body: "Conte-nos o que está a avaliar. Numa primeira conversa percebemos que tipo de análise faz sentido.",
        ctaPartner: "Marcar conversa com um sócio",
        secondary: { label: "Ver todos os serviços", path: "/services" },
      },
    },

    performance: {
      hero: {
        eyebrow: "Melhoria de Performance",
        title: "Mais rentabilidade e mais caixa, com impacto mensurável",
        highlightLast: 2,
        intro: [
          "Ajudamos as empresas a identificar e captar eficiências operacionais, aumentar a rentabilidade e a geração de caixa e sustentar o crescimento.",
          "Trabalhamos lado a lado com a sua equipa para desenhar e pôr em prática iniciativas concretas, suportadas por KPIs claros e com impacto financeiro mensurável.",
        ],
        ctaPartner: "Falar com um sócio",
        secondary: { label: "Preparar uma venda", path: "/sell-side" },
      },
      steps: {
        eyebrow: "Como funciona",
        title: "Quatro fases, do diagnóstico aos resultados",
        items: [
          {
            title: "Diagnóstico",
            text: "Revisão abrangente do desempenho financeiro e operacional, apoiada em benchmarking e em entrevistas com a gestão.",
            points: [
              "Demonstração de resultados, balanço e fluxos de caixa",
              "Margens por produto e por cliente",
              "Estrutura de custos",
              "Fundo de maneio",
              "Processos-chave",
            ],
          },
          {
            title: "Desenvolvimento da estratégia",
            text: "Identificamos as principais alavancas de melhoria, quantificamos o seu potencial e priorizamos as iniciativas, cada uma com um responsável, num roadmap com marcos e metas.",
            points: ["Crescimento das receitas", "Pricing", "Otimização de custos", "Eficiência", "Fundo de maneio"],
          },
          {
            title: "Implementação",
            text: "Apoiamos a execução das iniciativas acordadas, com um PMO leve para acompanhar a entrega.",
            points: [
              "Afinação de processos e controlos",
              "Pricing e políticas comerciais",
              "Racionalização de custos",
              "Melhoria das compras",
              "Simplificação da organização e do reporting",
            ],
          },
          {
            title: "Monitorização e otimização",
            text: "Dashboards e KPIs para acompanhar o impacto financeiro face às metas, identificar desvios cedo e afinar o plano. Preparamos reporting de gestão e materiais que mostram com clareza as melhorias, para uso interno e em processos de M&A.",
          },
        ],
      },
      context: {
        eyebrow: "Antes de uma venda",
        title: "Preparar a empresa para uma transação",
        body: [
          "A melhoria de performance pode ser um projeto autónomo ou a fase preparatória de um processo de venda.",
          "Melhorar o desempenho, reforçar o reporting e clarificar a história de criação de valor ajuda a posicionar a empresa para uma transação e a maximizar o seu valor e atratividade numa venda futura.",
        ],
        link: { label: "Ver o processo de venda", path: "/sell-side" },
      },
      how: {
        eyebrow: "Como trabalhamos",
        title: "Lado a lado com a sua equipa",
        body: [
          "Trabalhamos com a sua equipa, com os sócios envolvidos em cada fase. Cada iniciativa tem um responsável, metas e KPIs, para que o impacto financeiro possa ser medido.",
          "Os honorários ficam definidos numa proposta, antes de começarmos.",
        ],
      },
      related: {
        eyebrow: "Serviços relacionados",
        title: "Outros serviços",
        items: [
          { label: "Vender a sua empresa", path: "/sell-side", text: "O processo de venda passo a passo, da preparação ao fecho." },
          { label: "Corporate Finance", path: "/corporate-finance", text: "Planos de negócio, estudos de viabilidade e apoio financeiro ad hoc." },
          { label: "Avaliação de empresas", path: "/valuation", text: "Relatório preliminar gratuito, relatório completo e avaliações à medida." },
        ],
      },
      final: {
        title: "Vamos olhar para os números da sua empresa",
        body: "Numa primeira conversa com um dos sócios percebemos onde pode estar o potencial de melhoria.",
        ctaPartner: "Marcar conversa com um sócio",
        secondary: { label: "Ver todos os serviços", path: "/services" },
      },
    },
  },
  valuation: {
    nav: "Avaliação",
    title: "Avaliação de Empresas",
    desc: "Avaliações independentes de empresas, unidades de negócio e ativos individuais. A metodologia é escolhida caso a caso (por exemplo, fluxos de caixa descontados, múltiplos de mercado e transações comparáveis), com análise dos drivers de valor e análise de cenários e de sensibilidade. Servem processos de M&A, reorganizações societárias, entradas e saídas de acionistas, planos de incentivos ou litígios.",
    items: [
      { tag: "Online", title: "Relatório preliminar gratuito", text: "Um intervalo de valor indicativo, enviado em menos de 3 dias úteis." },
      { tag: "Online", title: "Relatório completo", text: "Equity bridge, avaliação por DCF com projeções e WACC, matriz de sensibilidades, drivers de valor e riscos e plano de preparação para o mercado." },
      { tag: "Sob orçamento", title: "Avaliações à medida", text: "Trabalhos de avaliação complexos ou específicos, com orçamento próprio." },
    ],
  },
  more: {
    buySide: "Saber mais sobre M&A buy-side",
    valuation: "Saber mais sobre avaliação de empresas",
    corporateFinance: "Saber mais sobre corporate finance",
    performance: "Saber mais sobre melhoria de performance",
  },
};

const en: ServicePagesCopy = {
  pages: {
    "buy-side": {
      hero: {
        eyebrow: "M&A Buy-side",
        title: "Buying a company starts with strategy",
        highlightLast: 1,
        intro: [
          "We help you define and implement your acquisition strategy. First we align investment criteria and strategic priorities; then we identify and assess the targets that meet them.",
          "We provide hands-on financial and transactional support throughout, always in close collaboration with your internal M&A team or management.",
        ],
        ctaPartner: "Talk to a partner",
      },
      steps: {
        eyebrow: "The process",
        title: "Five steps, from strategy to closing",
        duration: "Expected timeline: 3 to 6 months",
        items: [
          {
            title: "Strategy and investment criteria",
            text: "We help you define or review your M&A strategy and investment criteria.",
          },
          {
            title: "Identifying opportunities",
            text: "We identify, present and recommend investment opportunities aligned with that strategy.",
          },
          {
            title: "Analysis, structuring and offer",
            text: "We carry out the financial and investment analysis of the selected targets, structure the deal and negotiate the non-binding offer (NBO) or letter of intent (LOI).",
          },
          {
            title: "Due diligence",
            text: "We coordinate the due diligence, update the financial analysis with its findings and, if needed, renegotiate the terms.",
          },
          {
            title: "Documentation and negotiation",
            text: "We work with your legal advisers on the financial and commercial clauses of the transaction documents and support you in the negotiations.",
          },
        ],
      },
      offer: {
        eyebrow: "Our support",
        title: "Financial and transactional support from start to finish",
        items: [
          { title: "Valuations and business plans", text: "Valuation of targets and business plans that underpin the investment decision." },
          { title: "Detailed financial analysis", text: "In-depth analysis of each target's financial information." },
          { title: "Synergy analysis", text: "Analysis of the synergies between your company and the target." },
          { title: "Deal structuring", text: "Designing the transaction structure and supporting the negotiation of terms." },
          { title: "Due diligence and documentation", text: "Coordinating the due diligence and the transaction documentation." },
        ],
      },
      how: {
        eyebrow: "How we work",
        title: "Alongside your team",
        body: [
          "We work closely with your internal M&A team or management and, on the documentation, with your legal advisers. The partners are involved at every step.",
          "Our fees are set out in a proposal before we begin.",
        ],
      },
      related: {
        eyebrow: "Related services",
        title: "Other services",
        items: [
          { label: "Sell your company", path: "/sell-side", text: "The sale process step by step, from preparation to closing." },
          { label: "Company valuation", path: "/valuation", text: "Free preliminary report, full report and bespoke valuations." },
          { label: "Corporate Finance", path: "/corporate-finance", text: "Business plans, feasibility studies and ad hoc financial support." },
        ],
      },
      final: {
        title: "Let's talk about your next acquisition",
        body: "In a first conversation with one of the partners, we understand what you are looking for and how we can help.",
        ctaPartner: "Book a call with a partner",
        secondary: { label: "See all services", path: "/services" },
      },
    },

    "corporate-finance": {
      hero: {
        eyebrow: "Corporate Finance",
        title: "Strategic decisions built on clear assumptions",
        highlightLast: 2,
        intro: [
          "We give you analytical tools to support strategic decisions: robust, flexible models to evaluate scenarios, analyse risks and returns, and decide on the basis of clear and transparent assumptions.",
        ],
        ctaPartner: "Talk to a partner",
      },
      offer: {
        eyebrow: "Services",
        title: "Three ways we can help",
        items: [
          {
            title: "Business plan",
            text: "Integrated business plans, with:",
            points: [
              "Financial models",
              "Key value drivers and KPIs",
              "Base, optimistic and conservative scenarios",
              "Clear outputs for internal use, banks and potential investors",
            ],
          },
          {
            title: "Feasibility study",
            text: "A structured go/no-go recommendation, based on:",
            points: [
              "Market and competitive context",
              "Defining and stress-testing the business model",
              "Financial projections",
              "Key risks and mitigation",
              "Comparison of alternative scenarios",
            ],
          },
          {
            title: "Ad hoc financial services",
            text: "Reach out to us if you think we can help in a way that we have not mentioned here.",
          },
        ],
        linkCard: {
          title: "Company valuation",
          text: "To value your company, a business unit or an asset, see our valuation service.",
          label: "See company valuation",
          path: "/valuation",
        },
      },
      context: {
        eyebrow: "Where it applies",
        title: "For your current business or a new project",
        body: [
          "The same models can be used to analyse your current company and assets, or to assess new projects and opportunities: capex projects, acquisitions, joint ventures or new business lines.",
          "They can be a standalone piece of work or part of an M&A process.",
        ],
        link: { label: "See M&A buy-side", path: "/buy-side" },
      },
      how: {
        eyebrow: "How we work",
        title: "Partner-led, alongside your team",
        body: [
          "Every engagement is led by the partners and built with your team, with clear assumptions and outputs you can use internally and with banks or investors.",
          "Our fees are set out in a proposal before we begin.",
        ],
      },
      related: {
        eyebrow: "Related services",
        title: "Other services",
        items: [
          { label: "Company valuation", path: "/valuation", text: "Free preliminary report, full report and bespoke valuations." },
          { label: "M&A Buy-side", path: "/buy-side", text: "Acquisition strategy, target analysis, due diligence and negotiation." },
          { label: "Performance Improvement", path: "/performance", text: "Diagnosis, plan and implementation to improve profitability and cash." },
        ],
      },
      final: {
        title: "Talk to us before you decide",
        body: "Tell us what you are weighing up. In a first conversation we work out what kind of analysis makes sense.",
        ctaPartner: "Book a call with a partner",
        secondary: { label: "See all services", path: "/services" },
      },
    },

    performance: {
      hero: {
        eyebrow: "Performance Improvement",
        title: "Higher profitability and cash generation, with measurable impact",
        highlightLast: 2,
        intro: [
          "We help companies identify and capture operational efficiencies, increase profitability and cash generation, and support sustainable growth.",
          "We work side by side with your team to design and implement practical initiatives, backed by clear KPIs and with measurable financial impact.",
        ],
        ctaPartner: "Talk to a partner",
        secondary: { label: "Preparing for a sale", path: "/sell-side" },
      },
      steps: {
        eyebrow: "How it works",
        title: "Four phases, from diagnosis to results",
        items: [
          {
            title: "Diagnosis",
            text: "A comprehensive review of financial and operational performance, supported by benchmarking and management interviews.",
            points: [
              "P&L, balance sheet and cash flow",
              "Margins by product and by customer",
              "Cost structure",
              "Working capital",
              "Key processes",
            ],
          },
          {
            title: "Strategy development",
            text: "We identify the main improvement levers, quantify their potential and prioritise initiatives, each with an owner, in a roadmap with milestones and targets.",
            points: ["Revenue growth", "Pricing", "Cost optimisation", "Efficiency", "Working capital"],
          },
          {
            title: "Implementation",
            text: "We support the execution of the agreed initiatives, with a light PMO to track delivery.",
            points: [
              "Process and control tuning",
              "Pricing and commercial policies",
              "Cost rationalisation",
              "Procurement improvement",
              "Simpler organisation and reporting",
            ],
          },
          {
            title: "Monitoring and optimisation",
            text: "Dashboards and KPIs to track financial impact against targets, spot deviations early and fine-tune the plan. We prepare management reporting and materials that clearly show the improvements, for internal use and for M&A purposes.",
          },
        ],
      },
      context: {
        eyebrow: "Before a sale",
        title: "Preparing the company for a transaction",
        body: [
          "Performance improvement can be a standalone project or the preparatory phase of a sale process.",
          "Improving performance, strengthening reporting and clarifying the value-creation story helps position the company for a transaction and maximise its value and attractiveness in a future sale.",
        ],
        link: { label: "See the sale process", path: "/sell-side" },
      },
      how: {
        eyebrow: "How we work",
        title: "Side by side with your team",
        body: [
          "We work with your team, with the partners involved in every phase. Each initiative has an owner, targets and KPIs, so that its financial impact can be measured.",
          "Our fees are set out in a proposal before we begin.",
        ],
      },
      related: {
        eyebrow: "Related services",
        title: "Other services",
        items: [
          { label: "Sell your company", path: "/sell-side", text: "The sale process step by step, from preparation to closing." },
          { label: "Corporate Finance", path: "/corporate-finance", text: "Business plans, feasibility studies and ad hoc financial support." },
          { label: "Company valuation", path: "/valuation", text: "Free preliminary report, full report and bespoke valuations." },
        ],
      },
      final: {
        title: "Let's look at your company's numbers",
        body: "In a first conversation with one of the partners, we look at where the room for improvement may be.",
        ctaPartner: "Book a call with a partner",
        secondary: { label: "See all services", path: "/services" },
      },
    },
  },
  valuation: {
    nav: "Valuation",
    title: "Company Valuation",
    desc: "Independent valuations of companies, business units and individual assets. The methodology is chosen case by case (for example, discounted cash flow, market multiples and comparable transactions), with value-driver analysis and scenario and sensitivity analysis. They support M&A processes, corporate reorganisations, shareholder entries and exits, incentive schemes or litigation.",
    items: [
      { tag: "Online", title: "Free preliminary report", text: "An indicative value range, sent in under 3 business days." },
      { tag: "Online", title: "Full report", text: "Equity bridge, DCF valuation with projections and WACC, sensitivity matrix, value drivers and risks, and a market-readiness plan." },
      { tag: "Under quote", title: "Bespoke valuations", text: "Complex or bespoke valuation work, quoted separately." },
    ],
  },
  more: {
    buySide: "Learn more about M&A buy-side",
    valuation: "Learn more about company valuation",
    corporateFinance: "Learn more about corporate finance",
    performance: "Learn more about performance improvement",
  },
};

const es: ServicePagesCopy = {
  pages: {
    "buy-side": {
      hero: {
        eyebrow: "M&A Buy-side",
        title: "Comprar una empresa empieza por la estrategia",
        highlightLast: 1,
        intro: [
          "Le ayudamos a definir y poner en práctica su estrategia de adquisiciones. Primero alineamos los criterios de inversión y las prioridades estratégicas; después identificamos y evaluamos los objetivos que los cumplen.",
          "Le prestamos apoyo financiero y transaccional durante todo el proceso, siempre en estrecha colaboración con su equipo interno de M&A o con la dirección.",
        ],
        ctaPartner: "Hablar con un socio",
      },
      steps: {
        eyebrow: "El proceso",
        title: "Cinco pasos, de la estrategia al cierre",
        duration: "Duración prevista: de 3 a 6 meses",
        items: [
          {
            title: "Estrategia y criterios de inversión",
            text: "Le apoyamos en la definición o revisión de su estrategia de M&A y de sus criterios de inversión.",
          },
          {
            title: "Identificación de oportunidades",
            text: "Identificamos, presentamos y recomendamos oportunidades de inversión alineadas con esa estrategia.",
          },
          {
            title: "Análisis, estructuración y oferta",
            text: "Realizamos el análisis financiero y de inversión de los objetivos seleccionados, estructuramos la operación y negociamos la oferta no vinculante (NBO) o la carta de intenciones (LOI).",
          },
          {
            title: "Due diligence",
            text: "Coordinamos la due diligence, actualizamos el análisis financiero con sus conclusiones y, si procede, renegociamos los términos.",
          },
          {
            title: "Documentación y negociación",
            text: "Trabajamos con sus asesores jurídicos en las cláusulas financieras y comerciales de los documentos de la transacción y le apoyamos en las negociaciones.",
          },
        ],
      },
      offer: {
        eyebrow: "Nuestro apoyo",
        title: "Apoyo financiero y transaccional de principio a fin",
        items: [
          { title: "Valoraciones y business plans", text: "Valoración de los objetivos y business plans que sustentan la decisión de inversión." },
          { title: "Análisis financiero detallado", text: "Análisis en profundidad de la información financiera de cada objetivo." },
          { title: "Análisis de sinergias", text: "Análisis de las sinergias entre su empresa y el objetivo." },
          { title: "Estructuración de la operación", text: "Diseño de la estructura de la transacción y apoyo en la negociación de los términos." },
          { title: "Due diligence y documentación", text: "Coordinación de la due diligence y de la documentación de la transacción." },
        ],
      },
      how: {
        eyebrow: "Cómo trabajamos",
        title: "Junto a su equipo",
        body: [
          "Trabajamos en estrecha colaboración con su equipo interno de M&A o con la dirección y, en la documentación, con sus asesores jurídicos. Los socios acompañan el proceso en cada paso.",
          "Nuestros honorarios se fijan en una propuesta, antes de empezar.",
        ],
      },
      related: {
        eyebrow: "Servicios relacionados",
        title: "Otros servicios",
        items: [
          { label: "Vender su empresa", path: "/sell-side", text: "El proceso de venta paso a paso, de la preparación al cierre." },
          { label: "Valoración de empresas", path: "/valuation", text: "Informe preliminar gratuito, informe completo y valoraciones a medida." },
          { label: "Corporate Finance", path: "/corporate-finance", text: "Business plans, estudios de viabilidad y apoyo financiero ad hoc." },
        ],
      },
      final: {
        title: "Hablemos de su próxima adquisición",
        body: "En una primera conversación con uno de los socios entendemos qué busca y cómo podemos ayudarle.",
        ctaPartner: "Reservar una conversación con un socio",
        secondary: { label: "Ver todos los servicios", path: "/services" },
      },
    },

    "corporate-finance": {
      hero: {
        eyebrow: "Corporate Finance",
        title: "Decisiones estratégicas con supuestos claros",
        highlightLast: 2,
        intro: [
          "Le damos herramientas analíticas para apoyar decisiones estratégicas: modelos robustos y flexibles para evaluar escenarios, analizar riesgos y rentabilidades y decidir sobre supuestos claros y transparentes.",
        ],
        ctaPartner: "Hablar con un socio",
      },
      offer: {
        eyebrow: "Servicios",
        title: "Tres formas de apoyo",
        items: [
          {
            title: "Business plan",
            text: "Business plans integrados, con:",
            points: [
              "Modelos financieros",
              "Principales drivers de valor y KPIs",
              "Escenarios base, optimista y conservador",
              "Outputs claros para uso interno, bancos e inversores potenciales",
            ],
          },
          {
            title: "Estudio de viabilidad",
            text: "Una recomendación estructurada de avanzar o no (go/no-go), basada en:",
            points: [
              "Contexto de mercado y competitivo",
              "Definición y prueba del modelo de negocio",
              "Proyecciones financieras",
              "Principales riesgos y medidas de mitigación",
              "Comparación de escenarios alternativos",
            ],
          },
          {
            title: "Servicios financieros ad hoc",
            text: "Contacte con nosotros para analizar necesidades específicas no contempladas en los servicios anteriores.",
          },
        ],
        linkCard: {
          title: "Valoración de empresas",
          text: "Para valorar su empresa, una unidad de negocio o un activo, consulte nuestro servicio de valoración.",
          label: "Ver valoración de empresas",
          path: "/valuation",
        },
      },
      context: {
        eyebrow: "Dónde se aplica",
        title: "En la empresa actual o en un proyecto nuevo",
        body: [
          "Los mismos modelos sirven para analizar la empresa y los activos actuales o para evaluar nuevos proyectos y oportunidades: inversiones en capex, adquisiciones, joint ventures o nuevas líneas de negocio.",
          "Pueden ser un trabajo independiente o formar parte de un proceso de M&A.",
        ],
        link: { label: "Ver M&A buy-side", path: "/buy-side" },
      },
      how: {
        eyebrow: "Cómo trabajamos",
        title: "Con los socios, junto a su equipo",
        body: [
          "Cada trabajo lo dirigen los socios y se construye con su equipo, con supuestos claros y outputs que puede utilizar internamente y ante bancos o inversores.",
          "Nuestros honorarios se fijan en una propuesta, antes de empezar.",
        ],
      },
      related: {
        eyebrow: "Servicios relacionados",
        title: "Otros servicios",
        items: [
          { label: "Valoración de empresas", path: "/valuation", text: "Informe preliminar gratuito, informe completo y valoraciones a medida." },
          { label: "M&A Buy-side", path: "/buy-side", text: "Estrategia de adquisiciones, análisis de objetivos, due diligence y negociación." },
          { label: "Mejora del Desempeño", path: "/performance", text: "Diagnóstico, plan e implementación para mejorar rentabilidad y caja." },
        ],
      },
      final: {
        title: "Hable con nosotros antes de decidir",
        body: "Cuéntenos qué está evaluando. En una primera conversación vemos qué tipo de análisis tiene sentido.",
        ctaPartner: "Reservar una conversación con un socio",
        secondary: { label: "Ver todos los servicios", path: "/services" },
      },
    },

    performance: {
      hero: {
        eyebrow: "Mejora del Desempeño",
        title: "Más rentabilidad y más caja, con impacto medible",
        highlightLast: 2,
        intro: [
          "Ayudamos a las empresas a identificar y capturar eficiencias operativas, aumentar la rentabilidad y la generación de caja y sostener el crecimiento.",
          "Trabajamos codo con codo con su equipo para diseñar y poner en práctica iniciativas concretas, respaldadas por KPIs claros y con un impacto financiero medible.",
        ],
        ctaPartner: "Hablar con un socio",
        secondary: { label: "Preparar una venta", path: "/sell-side" },
      },
      steps: {
        eyebrow: "Cómo funciona",
        title: "Cuatro fases, del diagnóstico a los resultados",
        items: [
          {
            title: "Diagnóstico",
            text: "Revisión exhaustiva del desempeño financiero y operativo, apoyada en benchmarking y entrevistas con la dirección.",
            points: [
              "Cuenta de resultados, balance y flujos de caja",
              "Márgenes por producto y por cliente",
              "Estructura de costes",
              "Fondo de maniobra",
              "Procesos clave",
            ],
          },
          {
            title: "Desarrollo de la estrategia",
            text: "Identificamos las principales palancas de mejora, cuantificamos su potencial y priorizamos las iniciativas, cada una con un responsable, en una hoja de ruta con hitos y objetivos.",
            points: ["Crecimiento de ingresos", "Pricing", "Optimización de costes", "Eficiencia", "Fondo de maniobra"],
          },
          {
            title: "Implementación",
            text: "Le apoyamos en la ejecución de las iniciativas acordadas, con una PMO ligera para seguir su avance.",
            points: [
              "Ajuste de procesos y controles",
              "Pricing y políticas comerciales",
              "Racionalización de costes",
              "Mejora de las compras",
              "Simplificación de la organización y del reporting",
            ],
          },
          {
            title: "Seguimiento y optimización",
            text: "Dashboards y KPIs para seguir el impacto financiero frente a los objetivos, detectar desviaciones a tiempo y ajustar el plan. Preparamos reporting de gestión y materiales que muestran con claridad las mejoras, para uso interno y en procesos de M&A.",
          },
        ],
      },
      context: {
        eyebrow: "Antes de una venta",
        title: "Preparar la empresa para una transacción",
        body: [
          "La mejora del desempeño puede ser un proyecto independiente o la fase preparatoria de un proceso de venta.",
          "Mejorar el desempeño, reforzar el reporting y aclarar la historia de creación de valor ayuda a posicionar la empresa para una transacción y a maximizar su valor y atractivo en una venta futura.",
        ],
        link: { label: "Ver el proceso de venta", path: "/sell-side" },
      },
      how: {
        eyebrow: "Cómo trabajamos",
        title: "Codo con codo con su equipo",
        body: [
          "Trabajamos con su equipo, con los socios implicados en cada fase. Cada iniciativa tiene un responsable, objetivos y KPIs, para que su impacto financiero pueda medirse.",
          "Nuestros honorarios se fijan en una propuesta, antes de empezar.",
        ],
      },
      related: {
        eyebrow: "Servicios relacionados",
        title: "Otros servicios",
        items: [
          { label: "Vender su empresa", path: "/sell-side", text: "El proceso de venta paso a paso, de la preparación al cierre." },
          { label: "Corporate Finance", path: "/corporate-finance", text: "Business plans, estudios de viabilidad y apoyo financiero ad hoc." },
          { label: "Valoración de empresas", path: "/valuation", text: "Informe preliminar gratuito, informe completo y valoraciones a medida." },
        ],
      },
      final: {
        title: "Miremos juntos los números de su empresa",
        body: "En una primera conversación con uno de los socios vemos dónde puede estar el potencial de mejora.",
        ctaPartner: "Reservar una conversación con un socio",
        secondary: { label: "Ver todos los servicios", path: "/services" },
      },
    },
  },
  valuation: {
    nav: "Valoración",
    title: "Valoración de Empresas",
    desc: "Valoraciones independientes de empresas, unidades de negocio y activos individuales. La metodología se elige caso a caso (por ejemplo, descuento de flujos de caja, múltiplos de mercado y transacciones comparables), con análisis de los drivers de valor y análisis de escenarios y de sensibilidad. Sirven para procesos de M&A, reorganizaciones societarias, entradas y salidas de accionistas, planes de incentivos o litigios.",
    items: [
      { tag: "Online", title: "Informe preliminar gratuito", text: "Un rango de valor indicativo, enviado en menos de 3 días hábiles." },
      { tag: "Online", title: "Informe completo", text: "Equity bridge, valoración por DCF con proyecciones y WACC, matriz de sensibilidades, drivers de valor y riesgos, y plan de preparación para el mercado." },
      { tag: "Bajo presupuesto", title: "Valoraciones a medida", text: "Trabajos de valoración complejos o específicos, con presupuesto propio." },
    ],
  },
  more: {
    buySide: "Más información sobre M&A buy-side",
    valuation: "Más información sobre valoración de empresas",
    corporateFinance: "Más información sobre corporate finance",
    performance: "Más información sobre mejora del desempeño",
  },
};

export const servicePagesCopy: Record<Language, ServicePagesCopy> = { pt, en, es };
