import type { Language } from "@/contexts/language-context";

/**
 * Página "Vender a sua empresa" (/<idioma>/sell-side/).
 * Texto PT aprovado em docs/conteudos/vender-empresa_v1.md; EN e ES são traduções fiéis.
 */

export type SellSideFigure = { pre?: string; n: number; post: string; caption?: string };
export type SellSideStat = { figures: SellSideFigure[]; label: string };

export type SellSideStep = {
  /** Nome curto (linha do tempo, barra móvel, botão "Próximo passo"). */
  short: string;
  title: string;
  body: string[];
  bullets?: { term: string; text: string }[];
  /** Frase em destaque no fim do texto. */
  emphasis?: string;
  /** Frase sobre os números da Lealia, mostrada com os dois números em destaque. */
  statsCaption?: string;
  receives: string[];
  callout?: string;
};

/**
 * "Projeto Exemplo": teaser e memorando fictícios no modelo dos documentos da Lealia.
 * Os campos marcados como "desfocado" aparecem desfocados (simulam informação confidencial);
 * nunca usar dados de clientes reais.
 */
export type SellSideExample = {
  title: string;
  intro: string;
  badge: string;
  tabs: { teaser: string; memo: string };
  tabsLabel: string;
  code: string;
  sector: string;
  /** Rótulo acessível dos valores desfocados. */
  hiddenValue: string;
  hiddenText: string;
  hiddenPhoto: string;
  nav: { prev: string; next: string; slideOf: string; goTo: string; slides: string; expand: string; close: string };
  /** Aviso de confidencialidade no rodapé dos diapositivos. */
  disclaimer: string;
  opportunity: { title: string; subtitle: string };
  executive: { title: string; subtitle: string };
  overview: { title: string; subtitle: string };
  summaryTitle: string;
  /** Primeira frase legível; o resto desfocado. */
  summaryLead: string;
  summaryRest: string;
  summarySecond: string;
  highlights: { lead: string; text: string }[];
  historyTitle: string;
  revenue: string;
  ebitda: string;
  nextTitle: string;
  nextSteps: string[];
  keyInfoTitle: string;
  /** 6 + 6 linhas (coluna da esquerda e da direita); valores desfocados. */
  keyInfo: { label: string; value: string }[];
  thanks: string;
  keyFiguresTitle: string;
  keyFigures: { label: string; value: string; note: string }[];
  highlightsTitle: string;
  cards: { title: string; text: string }[];
  perimeterTitle: string;
  perimeterLegend: [string, string];
  productsTitle: string;
  products: string[];
};

export type SellSideCopy = {
  hero: {
    eyebrow: string;
    title: string;
    /** Número de palavras finais do título em itálico dourado. */
    highlightLast: number;
    intro: string;
    ctaValuation: string;
    ctaPartner: string;
  };
  stats: SellSideStat[];
  chooser: { title: string; options: { title: string; text: string }[] };
  journey: {
    eyebrow: string;
    duration: string;
    stepWord: string;
    /** "{n}" e "{total}" são substituídos. */
    stepOf: string;
    nextStep: string;
    receives: string;
    listLabel: string;
    showSteps: string;
  };
  before: { short: string; title: string; body: string[]; cta: string };
  steps: SellSideStep[];
  example: SellSideExample;
  fees: { eyebrow: string; title: string; body: string };
  partners: {
    eyebrow: string;
    title: string;
    body: string;
    /** Legenda do mapa e nomes dos países (sem setores). */
    mapLabel: string;
    hq: string;
    countries: { portugal: string; spain: string; romania: string; panama: string };
    cta: string;
  };
  faq: { eyebrow: string; title: string; items: { q: string; a: string }[] };
  final: { title: string; body: string; ctaValuation: string; ctaPartner: string };
};

const pt: SellSideCopy = {
  hero: {
    eyebrow: "Vender a sua empresa",
    title: "Do primeiro “e se vendesse?” ao dia do fecho, estamos consigo.",
    highlightLast: 2,
    intro:
      "Conduzimos todo o processo de venda, da avaliação ao fecho, com os sócios presentes em cada passo e a confidencialidade protegida do primeiro ao último contacto.",
    ctaValuation: "Comece por saber quanto vale",
    ctaPartner: "Falar com um sócio",
  },
  stats: [
    {
      figures: [{ n: 4, post: " em 5" }],
      label: "processos da Lealia com ofertas na mesa três meses depois de assinado o mandato",
    },
    { figures: [{ n: 68, post: "%" }], label: "com mais de uma oferta nessa altura" },
    {
      figures: [
        { n: 50, post: "+", caption: "transações" },
        { n: 300, post: " M€+", caption: "transacionados" },
      ],
      label: "pelos nossos sócios",
    },
  ],
  chooser: {
    title: "Onde está hoje?",
    options: [
      { title: "Ainda estou a pensar", text: "Comece pelo princípio: o que pesar antes de decidir." },
      { title: "Quero perceber o processo", text: "Veja, etapa a etapa, como conduzimos uma venda." },
      { title: "Quero saber quanto vale", text: "Peça o relatório preliminar online, gratuito e sem compromisso." },
    ],
  },
  journey: {
    eyebrow: "A viagem, passo a passo",
    duration: "Tipicamente 4 a 9 meses",
    stepWord: "Etapa",
    stepOf: "Etapa {n} de {total}",
    nextStep: "Próximo passo",
    receives: "O que recebe",
    listLabel: "Etapas do processo",
    showSteps: "Ver todas as etapas",
  },
  before: {
    short: "Antes de decidir",
    title: "Talvez ainda não saiba se quer vender. É o sítio certo para começar.",
    body: [
      "Há quem venda para passar o testemunho, quem queira um sócio para crescer e quem só queira saber quanto vale o que construiu. Pode vender toda a empresa, só uma parte, ou trazer um investidor que entre no capital.",
      "O primeiro passo é perceber o valor. O relatório preliminar online é gratuito e sem compromisso: recebe um intervalo de valor indicativo em menos de 3 dias úteis.",
    ],
    cta: "Pedir o relatório preliminar gratuito",
  },
  steps: [
    {
      short: "Primeira conversa e mandato",
      title: "A primeira conversa e o mandato",
      body: [
        "Começamos por perceber os seus objetivos. Com base nisso, enviamos-lhe uma proposta de mandato com a estrutura, o âmbito e os honorários.",
        "Com o mandato acordado, assinamos um acordo de confidencialidade (NDA): tudo o que partilhar connosco sobre si e sobre a empresa fica estritamente confidencial. Depois, numa sessão de arranque, definimos consigo o plano de trabalho e um calendário indicativo.",
      ],
      receives: ["Proposta de mandato", "NDA", "Plano de trabalho e calendário"],
    },
    {
      short: "Preparar a empresa",
      title: "Preparar a empresa para o mercado",
      body: [
        "Analisamos os resultados, avaliamos a empresa e identificamos o que mais pesa no valor. Se fizer sentido, construímos também o plano de negócio.",
        "Com isso preparamos os dois documentos que vão apresentar a empresa aos compradores:",
      ],
      bullets: [
        {
          term: "O teaser:",
          text: "um resumo de uma ou duas páginas, anónimo, que desperta o interesse sem revelar quem é a empresa.",
        },
        {
          term: "O memorando de informação:",
          text: "o documento completo, com a história da empresa, os números, os pontos fortes e o potencial, entregue só a quem assinou o NDA.",
        },
      ],
      emphasis: "Nenhum documento sai sem a sua aprovação.",
      receives: ["Avaliação", "Teaser", "Memorando de informação"],
      callout:
        "Se ainda há margem para melhorar os resultados antes de vender, podemos começar por aí: reforçar a rentabilidade e o reporting antes do processo ajuda a posicionar a empresa e a maximizar o valor na venda.",
    },
    {
      short: "Ir ao mercado",
      title: "Ir ao mercado, sem que o mercado saiba",
      body: [
        "Identificamos os compradores certos para a sua empresa: grupos do mesmo setor, fundos de private equity, family offices e investidores internacionais. Temos relações com fundos e empresas em toda a Península Ibérica e na Europa, e mapeamos os intervenientes de cada setor.",
        "O teaser circula sem o nome da empresa. Só quem assina o NDA fica a saber de quem se trata, e nenhum comprador pode contactar diretamente a empresa, os seus colaboradores, clientes ou fornecedores. Tudo passa por nós.",
      ],
      receives: ["Identificação, contacto e seleção dos compradores", "Pontos de situação regulares"],
    },
    {
      short: "Ofertas na mesa",
      title: "Ofertas na mesa",
      body: [
        "Os compradores interessados recebem o memorando e acesso a um data room com a informação essencial. Têm um número limitado de perguntas e uma apresentação com a gestão. No fim, entregam uma oferta indicativa, não vinculativa.",
        "Cada oferta tem de indicar o valor da empresa, a estrutura do negócio, como vai ser financiada e o que o comprador quer analisar a seguir. Assim conseguimos compará-las lado a lado e explicar-lhe o que cada uma significa, não só o preço.",
      ],
      statsCaption:
        "Nos processos da Lealia, em 4 de cada 5 havia ofertas na mesa três meses depois de assinado o mandato, e em 68% havia mais do que uma.",
      receives: ["Análise das ofertas recebidas", "Apoio na negociação da oferta escolhida"],
    },
    {
      short: "Due diligence",
      title: "Due diligence",
      body: [
        "O comprador escolhido analisa a empresa em detalhe: finanças, impostos, questões legais, operação. Coordenamos todo o processo: gerimos o fluxo de informação, respondemos aos pedidos e mantemos o contacto com os vários assessores envolvidos.",
        "A preparação feita na etapa 2 serve precisamente para antecipar os pontos sensíveis.",
      ],
      receives: ["Gestão do data room", "Coordenação de pedidos, respostas e assessores"],
    },
    {
      short: "Negociação e fecho",
      title: "Negociação e fecho",
      body: [
        "Trabalhamos com os seus advogados nas cláusulas financeiras e comerciais do contrato de compra e venda e acompanhamos a negociação até à assinatura. Se precisar, envolvemos sociedades de advogados de referência com quem trabalhamos de perto.",
        "O fecho é o dia em que se transmite a empresa e se paga o preço, no todo ou na parte acordada para esse dia.",
      ],
      receives: ["Apoio na negociação do contrato", "Acompanhamento até ao fecho"],
    },
  ],
  example: {
    title: "Projeto Exemplo",
    intro: "O aspeto real de um teaser e de um memorando de informação da Lealia, com a informação confidencial desfocada.",
    badge: "Exemplo ilustrativo · empresa fictícia",
    tabs: { teaser: "Teaser", memo: "Memorando" },
    tabsLabel: "Documentos do Projeto Exemplo",
    code: "Projeto Exemplo",
    sector: "Empresa industrial · Portugal",
    hiddenValue: "valor confidencial",
    hiddenText: "texto confidencial",
    hiddenPhoto: "fotografia confidencial",
    nav: {
      prev: "Diapositivo anterior",
      next: "Diapositivo seguinte",
      slideOf: "Diapositivo {n} de {total}",
      goTo: "Ir para o diapositivo {n}",
      slides: "Diapositivos",
      expand: "Ampliar",
      close: "Fechar",
    },
    disclaimer:
      "Este documento é estritamente confidencial e foi preparado pela Lealia Advisory Partners apenas para efeitos informativos. Não pode ser reproduzido nem divulgado, no todo ou em parte, sem autorização prévia por escrito. A informação não foi auditada e não constitui uma oferta ou recomendação de investimento.",
    opportunity: { title: "Oportunidade de investimento", subtitle: "Empresa industrial de referência num nicho em crescimento" },
    executive: { title: "Sumário executivo", subtitle: "Uma plataforma industrial rentável, pronta para a próxima fase" },
    overview: { title: "1. Apresentação da empresa (1 de 2)", subtitle: "Mais de 30 anos de crescimento sustentado" },
    summaryTitle: "Resumo e destaques do investimento",
    summaryLead: "O Projeto Exemplo é uma empresa industrial portuguesa com mais de 30 anos de atividade.",
    summaryRest:
      "Fabrica componentes por medida para clientes industriais em Portugal e no resto da Europa, com uma carteira diversificada e relações comerciais de longa duração.",
    summarySecond:
      "Os acionistas procuram um parceiro para a próxima fase de crescimento e admitem a venda de uma participação maioritária. A equipa de gestão mantém-se para assegurar a transição.",
    highlights: [
      { lead: "Líder de nicho:", text: "posição consolidada num segmento com barreiras à entrada e clientes de longa duração." },
      { lead: "Crescimento rentável:", text: "vendas a crescer acima do mercado, com margens estáveis nos últimos quatro anos." },
      { lead: "Capacidade instalada:", text: "fábrica preparada para absorver mais volume sem investimento relevante." },
    ],
    historyTitle: "Volume de negócios e EBITDA históricos (reportados)",
    revenue: "Volume de negócios (M€)",
    ebitda: "EBITDA (M€)",
    nextTitle: "Próximos passos:",
    nextSteps: [
      "Análise e discussão da oportunidade com a Lealia (1–2 semanas)",
      "Avaliação preliminar e estrutura(s) da transação (1–2 semanas)",
      "Visita · Sessão com especialistas · Arranque do processo",
    ],
    keyInfoTitle: "Informação-chave",
    keyInfo: [
      { label: "País", value: "Portugal" },
      { label: "Setor", value: "Indústria" },
      { label: "Subsetor", value: "Metalomecânica" },
      { label: "Localizações", value: "2 unidades" },
      { label: "Área total", value: "12 500 m²" },
      { label: "Colaboradores", value: "120" },
      { label: "Volume de negócios", value: "20,4 M€" },
      { label: "CAGR", value: "8,2%" },
      { label: "EBITDA reportado", value: "2,9 M€" },
      { label: "EBITDA ajustado", value: "3,2 M€" },
      { label: "Margem", value: "15,7%" },
      { label: "Dívida líquida", value: "1,8 M€" },
    ],
    thanks: "Obrigado",
    keyFiguresTitle: "Números-chave",
    keyFigures: [
      { label: "Volume de negócios", value: "20,4 M€", note: "CAGR de 8,2% em quatro anos" },
      { label: "EBITDA ajustado", value: "3,2 M€", note: "margem de 15,7%" },
      { label: "Colaboradores", value: "120", note: "dois turnos" },
      { label: "Clientes ativos", value: "180+", note: "top 10 com 41% das vendas" },
      { label: "Exportação", value: "46%", note: "14 países" },
      { label: "Capex médio", value: "0,6 M€", note: "3% das vendas" },
    ],
    highlightsTitle: "Destaques do investimento",
    cards: [
      { title: "Plataforma industrial escalável", text: "Capacidade instalada para crescer em volume com investimento reduzido e processos certificados." },
      { title: "Posicionamento de nicho comprovado", text: "Relações de mais de dez anos com os principais clientes e elevada taxa de repetição de encomendas." },
      { title: "Expansão de margem", text: "Automação e compras centralizadas com impacto já visível no EBITDA do último exercício." },
      { title: "Perímetro mais rentável", text: "Atividades não estratégicas fora do perímetro, concentrando a operação no negócio principal." },
    ],
    perimeterTitle: "Perímetro da transação e crescimento do EBITDA reportado",
    perimeterLegend: ["No perímetro", "Fora do perímetro"],
    productsTitle: "Produtos e serviços",
    products: [
      "Componentes estampados",
      "Conjuntos soldados",
      "Maquinação CNC",
      "Tratamento de superfície",
      "Engenharia de produto",
      "Logística dedicada",
    ],
  },
  fees: {
    eyebrow: "Como somos pagos",
    title: "Os nossos honorários ficam definidos numa proposta, antes de começarmos.",
    body: "Dependem da dimensão e da complexidade da operação. A remuneração principal é sempre um success fee: depende de a venda se concretizar e é paga à medida que o comprador lhe paga o preço.",
  },
  partners: {
    eyebrow: "Quem conduz o seu processo",
    title: "Os sócios acompanham o processo do início ao fim.",
    body: "Antes da Lealia, os nossos sócios lideraram mais de 50 transações, com mais de 300 M€ transacionados, para empresas detidas por fundos de private equity e grupos familiares, da originação ao fecho.",
    mapLabel: "Países onde os sócios conduziram transações",
    hq: "Lisboa · sede",
    countries: { portugal: "Portugal", spain: "Espanha", romania: "Roménia", panama: "Panamá" },
    cta: "Conhecer a equipa",
  },
  faq: {
    eyebrow: "Perguntas frequentes",
    title: "As perguntas que mais ouvimos",
    items: [
      {
        q: "Os meus colaboradores, clientes ou concorrentes vão saber que estou a vender?",
        a: "Não, se o processo for bem conduzido. Apresentamos a empresa aos compradores de forma anónima, num teaser sem nome nem dados que a identifiquem. A identidade só é revelada a quem assinar um acordo de confidencialidade (NDA). Nenhum comprador pode contactar diretamente a empresa, os colaboradores, os clientes ou os fornecedores: tudo passa por nós.",
      },
      {
        q: "E se ninguém quiser comprar?",
        a: "Por isso começamos pela avaliação. Antes de ir ao mercado, dizemos-lhe com franqueza se é o momento certo e que valor é realista esperar. Nos processos da Lealia, em 4 de cada 5 havia ofertas na mesa três meses depois de assinado o mandato. A maior parte da nossa remuneração é um success fee, por isso o nosso interesse é o mesmo que o seu: que a venda aconteça.",
      },
      {
        q: "Vou ter de continuar na empresa depois de vender?",
        a: "Depende do comprador e do que quiser. Alguns compradores pedem um período de transição ou que o fundador fique durante alguns anos; outros não. Falamos disto consigo desde o início e negociamos as condições de saída que fazem sentido para si.",
      },
      {
        q: "Quanto vale realmente a minha empresa?",
        a: "Depende sobretudo do EBITDA e da sua qualidade, do crescimento, do peso do fundador no negócio e do setor. Pode começar pelo nosso relatório preliminar online, gratuito, que lhe dá um intervalo indicativo. O preço final sai sempre da negociação e da concorrência entre compradores.",
      },
      {
        q: "Vou perder meses afastado do meu negócio?",
        a: "Não. Preparamos os materiais, contactamos e filtramos os compradores, respondemos às perguntas e gerimos a informação. De si, precisamos que valide a informação, que esteja nas reuniões com os compradores sérios e que tome as decisões.",
      },
      {
        q: "E se o comprador baixar o preço a meio do processo?",
        a: "Acontece quando a due diligence traz surpresas. Por isso preparamos a informação com cuidado antes de ir ao mercado, para antecipar os pontos sensíveis. Ter mais do que um comprador interessado também ajuda: nos processos da Lealia, em 68% dos casos havia mais de uma oferta três meses depois de assinado o mandato.",
      },
      {
        q: "Recebo o dinheiro todo no dia da venda?",
        a: "Nem sempre. O preço pode ser pago na totalidade no fecho ou ter partes diferidas, como pagamentos a prazo ou um earn-out ligado aos resultados futuros. Antes de decidir, explicamos-lhe cada estrutura e o que significa para si.",
      },
      {
        q: "Posso desistir se mudar de ideias?",
        a: "A decisão de vender é sempre sua. As ofertas iniciais não são vinculativas e nada fica fechado até assinar o contrato de compra e venda. Se as condições não forem as certas, pode parar.",
      },
      {
        q: "Posso vender só uma parte da empresa?",
        a: "Sim. Pode vender uma participação maioritária ou minoritária, ou trazer um investidor que entre no capital para financiar o crescimento. Ajudamos a perceber qual destas estruturas serve melhor os seus objetivos.",
      },
      {
        q: "Quanto custa ter um assessor?",
        a: "Os honorários ficam definidos numa proposta, antes de começarmos, e dependem da dimensão e da complexidade da operação. A remuneração principal é sempre um success fee, ou seja, depende de a venda se concretizar.",
      },
    ],
  },
  final: {
    title: "O primeiro passo não o compromete a nada.",
    body: "Comece por saber quanto vale a sua empresa, ou fale diretamente com um dos sócios.",
    ctaValuation: "Pedir o relatório preliminar gratuito",
    ctaPartner: "Marcar conversa com um sócio",
  },
};

const en: SellSideCopy = {
  hero: {
    eyebrow: "Selling your company",
    title: "From the first “what if I sold?” to closing day, we’re with you.",
    highlightLast: 3,
    intro:
      "We run the entire sale process, from valuation to closing, with the partners involved at every step and confidentiality protected from the first contact to the last.",
    ctaValuation: "Start by finding out what it’s worth",
    ctaPartner: "Talk to a partner",
  },
  stats: [
    {
      figures: [{ n: 4, post: " in 5" }],
      label: "Lealia processes with offers on the table three months after the mandate was signed",
    },
    { figures: [{ n: 68, post: "%" }], label: "with more than one offer at that point" },
    {
      figures: [
        { n: 50, post: "+", caption: "transactions" },
        { pre: "€", n: 300, post: "m+", caption: "transacted" },
      ],
      label: "by our partners",
    },
  ],
  chooser: {
    title: "Where are you today?",
    options: [
      { title: "I’m still thinking it over", text: "Start at the beginning: what to weigh up before deciding." },
      { title: "I want to understand the process", text: "See, step by step, how we run a sale." },
      { title: "I want to know what it’s worth", text: "Request the free, no-commitment online preliminary report." },
    ],
  },
  journey: {
    eyebrow: "The journey, step by step",
    duration: "Typically 4 to 9 months",
    stepWord: "Step",
    stepOf: "Step {n} of {total}",
    nextStep: "Next step",
    receives: "What you get",
    listLabel: "Process steps",
    showSteps: "See all steps",
  },
  before: {
    short: "Before deciding",
    title: "Maybe you don’t yet know whether you want to sell. This is the right place to start.",
    body: [
      "Some sell to hand over the reins, some want a partner to grow, and some simply want to know what the business they built is worth. You can sell the whole company, just part of it, or bring in an investor who takes a stake.",
      "The first step is understanding value. The online preliminary report is free and comes with no commitment: you receive an indicative value range in under 3 business days.",
    ],
    cta: "Request the free preliminary report",
  },
  steps: [
    {
      short: "First conversation & mandate",
      title: "The first conversation and the mandate",
      body: [
        "We start by understanding your objectives. Based on them, we send you a mandate proposal setting out the structure, scope and fees.",
        "Once the mandate is agreed, we sign a non-disclosure agreement (NDA): everything you share with us about yourself and the company remains strictly confidential. Then, in a kick-off session, we agree with you on the work plan and an indicative timetable.",
      ],
      receives: ["Mandate proposal", "NDA", "Work plan and timetable"],
    },
    {
      short: "Preparing the company",
      title: "Preparing the company for the market",
      body: [
        "We analyze the results, value the company and identify what weighs most on its value. Where it makes sense, we also build the business plan.",
        "With that, we prepare the two documents that will present the company to buyers:",
      ],
      bullets: [
        {
          term: "The teaser:",
          text: "an anonymous one- or two-page summary that sparks interest without revealing who the company is.",
        },
        {
          term: "The information memorandum:",
          text: "the full document, with the company’s history, figures, strengths and potential, shared only with those who have signed the NDA.",
        },
      ],
      emphasis: "No document goes out without your approval.",
      receives: ["Valuation", "Teaser", "Information memorandum"],
      callout:
        "If there is still room to improve results before selling, we can start there: strengthening profitability and reporting ahead of the process helps position the company and maximize value at sale.",
    },
    {
      short: "Going to market",
      title: "Going to market, without the market knowing",
      body: [
        "We identify the right buyers for your company: groups in the same sector, private equity funds, family offices and international investors. We have relationships with funds and companies across the Iberian Peninsula and Europe, and we map the players in each sector.",
        "The teaser circulates without the company’s name. Only those who sign the NDA learn who it is, and no buyer may contact the company, its employees, customers or suppliers directly. Everything goes through us.",
      ],
      receives: ["Buyer identification, outreach and selection", "Regular progress updates"],
    },
    {
      short: "Offers on the table",
      title: "Offers on the table",
      body: [
        "Interested buyers receive the memorandum and access to a data room with the key information. They have a limited number of questions and a management presentation. At the end, they submit an indicative, non-binding offer.",
        "Each offer must state the company’s value, the deal structure, how it will be financed and what the buyer wants to examine next. This lets us compare them side by side and explain what each one means for you, not just the price.",
      ],
      statsCaption:
        "In Lealia’s processes, 4 in 5 had offers on the table three months after the mandate was signed, and 68% had more than one.",
      receives: ["Analysis of the offers received", "Support negotiating the chosen offer"],
    },
    {
      short: "Due diligence",
      title: "Due diligence",
      body: [
        "The chosen buyer examines the company in detail: finances, tax, legal matters, operations. We coordinate the whole process: we manage the flow of information, respond to requests and keep in touch with the various advisors involved.",
        "The preparation done in step 2 is there precisely to anticipate the sensitive points.",
      ],
      receives: ["Data room management", "Coordination of requests, answers and advisors"],
    },
    {
      short: "Negotiation & closing",
      title: "Negotiation and closing",
      body: [
        "We work with your lawyers on the financial and commercial clauses of the sale and purchase agreement and follow the negotiation through to signing. If needed, we bring in leading law firms we work closely with.",
        "Closing is the day the company is transferred and the price is paid, in full or in the part agreed for that day.",
      ],
      receives: ["Support negotiating the agreement", "Support through to closing"],
    },
  ],
  example: {
    title: "Project Example",
    intro: "The real look of a Lealia teaser and information memorandum, with the confidential information blurred.",
    badge: "Illustrative example · fictitious company",
    tabs: { teaser: "Teaser", memo: "Memorandum" },
    tabsLabel: "Project Example documents",
    code: "Project Example",
    sector: "Industrial company · Portugal",
    hiddenValue: "confidential value",
    hiddenText: "confidential text",
    hiddenPhoto: "confidential photo",
    nav: {
      prev: "Previous slide",
      next: "Next slide",
      slideOf: "Slide {n} of {total}",
      goTo: "Go to slide {n}",
      slides: "Slides",
      expand: "Enlarge",
      close: "Close",
    },
    disclaimer:
      "This document is strictly confidential and has been prepared by Lealia Advisory Partners for information purposes only. It may not be reproduced or disclosed, in whole or in part, without prior written consent. The information has not been audited and does not constitute an offer or investment recommendation.",
    opportunity: { title: "Investment Opportunity", subtitle: "A leading industrial company in a growing niche" },
    executive: { title: "Executive Summary", subtitle: "A profitable industrial platform, ready for its next stage" },
    overview: { title: "1. Company Overview (1 of 2)", subtitle: "Over 30 years of sustained growth" },
    summaryTitle: "Summary & Investment Highlights",
    summaryLead: "Project Example is a Portuguese industrial company with over 30 years of activity.",
    summaryRest:
      "It manufactures custom components for industrial customers in Portugal and the rest of Europe, with a diversified portfolio and long-standing commercial relationships.",
    summarySecond:
      "The shareholders are looking for a partner for the next stage of growth and are open to selling a majority stake. The management team will stay on to ensure the transition.",
    highlights: [
      { lead: "Niche leader:", text: "established position in a segment with barriers to entry and long-standing customers." },
      { lead: "Profitable growth:", text: "sales growing faster than the market, with stable margins over the last four years." },
      { lead: "Installed capacity:", text: "plant ready to absorb more volume without significant investment." },
    ],
    historyTitle: "Historical Revenue & EBITDA (reported)",
    revenue: "Revenue (€m)",
    ebitda: "EBITDA (€m)",
    nextTitle: "Next Steps:",
    nextSteps: [
      "Analysis and discussion of the opportunity with Lealia (1–2 weeks)",
      "Preliminary valuation and transaction structure(s) (1–2 weeks)",
      "Site visit · Expert session · Process kick-off",
    ],
    keyInfoTitle: "Key information",
    keyInfo: [
      { label: "Country", value: "Portugal" },
      { label: "Industry", value: "Industrials" },
      { label: "Sub-industry", value: "Metalworking" },
      { label: "Locations", value: "2 sites" },
      { label: "Total area", value: "12,500 m²" },
      { label: "Employees", value: "120" },
      { label: "Revenue", value: "€20.4m" },
      { label: "CAGR", value: "8.2%" },
      { label: "Reported EBITDA", value: "€2.9m" },
      { label: "Adj. EBITDA", value: "€3.2m" },
      { label: "Margin", value: "15.7%" },
      { label: "NFD", value: "€1.8m" },
    ],
    thanks: "Thank you",
    keyFiguresTitle: "Key figures",
    keyFigures: [
      { label: "Revenue", value: "€20.4m", note: "8.2% CAGR over four years" },
      { label: "Adj. EBITDA", value: "€3.2m", note: "15.7% margin" },
      { label: "Employees", value: "120", note: "two shifts" },
      { label: "Active customers", value: "180+", note: "top 10 at 41% of sales" },
      { label: "Exports", value: "46%", note: "14 countries" },
      { label: "Average capex", value: "€0.6m", note: "3% of sales" },
    ],
    highlightsTitle: "Investment highlights",
    cards: [
      { title: "Scalable industrial platform", text: "Installed capacity to grow volume with limited investment and certified processes." },
      { title: "Proven niche positioning", text: "Relationships of more than ten years with key customers and a high repeat-order rate." },
      { title: "Margin expansion", text: "Automation and centralised purchasing already visible in last year’s EBITDA." },
      { title: "More profitable perimeter", text: "Non-core activities carved out, focusing the operation on the main business." },
    ],
    perimeterTitle: "Transaction Perimeter & Reported EBITDA Growth",
    perimeterLegend: ["In perimeter", "Out of perimeter"],
    productsTitle: "Products & Services",
    products: [
      "Stamped components",
      "Welded assemblies",
      "CNC machining",
      "Surface treatment",
      "Product engineering",
      "Dedicated logistics",
    ],
  },
  fees: {
    eyebrow: "How we are paid",
    title: "Our fees are set out in a proposal before we begin.",
    body: "They depend on the size and complexity of the transaction. The main component is always a success fee: it depends on the sale going through and is paid as the buyer pays you the price.",
  },
  partners: {
    eyebrow: "Who runs your process",
    title: "The partners are with you from start to finish.",
    body: "Before Lealia, our partners led more than 50 transactions, with over €300m transacted, for companies owned by private equity funds and family groups, from origination to closing.",
    mapLabel: "Countries where our partners have led transactions",
    hq: "Lisbon · HQ",
    countries: { portugal: "Portugal", spain: "Spain", romania: "Romania", panama: "Panama" },
    cta: "Meet the team",
  },
  faq: {
    eyebrow: "FAQ",
    title: "The questions we hear most",
    items: [
      {
        q: "Will my employees, customers or competitors find out I’m selling?",
        a: "Not if the process is run properly. We present the company to buyers anonymously, in a teaser with no name or details that could identify it. Its identity is only revealed to those who sign a non-disclosure agreement (NDA). No buyer may contact the company, its employees, customers or suppliers directly: everything goes through us.",
      },
      {
        q: "What if nobody wants to buy?",
        a: "That’s why we start with the valuation. Before going to market, we tell you frankly whether it’s the right time and what value it is realistic to expect. In Lealia’s processes, 4 in 5 had offers on the table three months after the mandate was signed. Most of our fee is a success fee, so our interest is the same as yours: that the sale happens.",
      },
      {
        q: "Will I have to stay on in the company after selling?",
        a: "It depends on the buyer and on what you want. Some buyers ask for a transition period or for the founder to stay on for a few years; others don’t. We discuss this with you from the start and negotiate the exit terms that make sense for you.",
      },
      {
        q: "What is my company really worth?",
        a: "It depends mainly on EBITDA and its quality, growth, how much the business relies on the founder, and the sector. You can start with our free online preliminary report, which gives you an indicative range. The final price always comes from the negotiation and the competition between buyers.",
      },
      {
        q: "Will I spend months away from my business?",
        a: "No. We prepare the materials, contact and screen buyers, answer questions and manage the information. From you, we need you to validate the information, be at the meetings with serious buyers and make the decisions.",
      },
      {
        q: "What if the buyer lowers the price midway through?",
        a: "It happens when due diligence brings surprises. That’s why we prepare the information carefully before going to market, to anticipate the sensitive points. Having more than one interested buyer also helps: in Lealia’s processes, 68% had more than one offer three months after the mandate was signed.",
      },
      {
        q: "Do I receive all the money on the day of the sale?",
        a: "Not always. The price may be paid in full at closing or include deferred parts, such as staged payments or an earn-out linked to future results. Before you decide, we explain each structure and what it means for you.",
      },
      {
        q: "Can I pull out if I change my mind?",
        a: "The decision to sell is always yours. Initial offers are non-binding, and nothing is final until you sign the sale and purchase agreement. If the terms aren’t right, you can stop.",
      },
      {
        q: "Can I sell just part of the company?",
        a: "Yes. You can sell a majority or minority stake, or bring in an investor who takes a stake to fund growth. We help you work out which of these structures best serves your goals.",
      },
      {
        q: "How much does an advisor cost?",
        a: "Fees are set out in a proposal before we begin and depend on the size and complexity of the transaction. The main component is always a success fee, meaning it depends on the sale going through.",
      },
    ],
  },
  final: {
    title: "The first step commits you to nothing.",
    body: "Start by finding out what your company is worth, or talk directly to one of the partners.",
    ctaValuation: "Request the free preliminary report",
    ctaPartner: "Book a call with a partner",
  },
};

const es: SellSideCopy = {
  hero: {
    eyebrow: "Vender su empresa",
    title: "Del primer «¿y si vendiera?» al día del cierre, estamos con usted.",
    highlightLast: 3,
    intro:
      "Llevamos todo el proceso de venta, de la valoración al cierre, con los socios presentes en cada paso y la confidencialidad protegida del primer al último contacto.",
    ctaValuation: "Empiece por saber cuánto vale",
    ctaPartner: "Hablar con un socio",
  },
  stats: [
    {
      figures: [{ n: 4, post: " de cada 5" }],
      label: "procesos de Lealia con ofertas sobre la mesa tres meses después de firmar el mandato",
    },
    { figures: [{ n: 68, post: "%" }], label: "con más de una oferta en ese momento" },
    {
      figures: [
        { n: 50, post: "+", caption: "transacciones" },
        { n: 300, post: " M€+", caption: "transaccionados" },
      ],
      label: "por nuestros socios",
    },
  ],
  chooser: {
    title: "¿En qué punto está?",
    options: [
      { title: "Todavía lo estoy pensando", text: "Empiece por el principio: qué valorar antes de decidir." },
      { title: "Quiero entender el proceso", text: "Vea, etapa a etapa, cómo llevamos una venta." },
      { title: "Quiero saber cuánto vale", text: "Solicite el informe preliminar online, gratuito y sin compromiso." },
    ],
  },
  journey: {
    eyebrow: "El recorrido, paso a paso",
    duration: "Normalmente, de 4 a 9 meses",
    stepWord: "Etapa",
    stepOf: "Etapa {n} de {total}",
    nextStep: "Siguiente paso",
    receives: "Lo que recibe",
    listLabel: "Etapas del proceso",
    showSteps: "Ver todas las etapas",
  },
  before: {
    short: "Antes de decidir",
    title: "Quizá aún no sepa si quiere vender. Es el lugar adecuado para empezar.",
    body: [
      "Hay quien vende para dar el relevo, quien busca un socio para crecer y quien solo quiere saber cuánto vale lo que ha construido. Puede vender toda la empresa, solo una parte, o dar entrada a un inversor en el capital.",
      "El primer paso es entender el valor. El informe preliminar online es gratuito y sin compromiso: recibe un rango de valor orientativo en menos de 3 días hábiles.",
    ],
    cta: "Solicitar el informe preliminar gratuito",
  },
  steps: [
    {
      short: "Primera conversación y mandato",
      title: "La primera conversación y el mandato",
      body: [
        "Empezamos por entender sus objetivos. A partir de ellos, le enviamos una propuesta de mandato con la estructura, el alcance y los honorarios.",
        "Una vez acordado el mandato, firmamos un acuerdo de confidencialidad (NDA): todo lo que comparta con nosotros sobre usted y sobre la empresa queda estrictamente confidencial. Después, en una sesión de arranque, definimos con usted el plan de trabajo y un calendario orientativo.",
      ],
      receives: ["Propuesta de mandato", "NDA", "Plan de trabajo y calendario"],
    },
    {
      short: "Preparar la empresa",
      title: "Preparar la empresa para el mercado",
      body: [
        "Analizamos los resultados, valoramos la empresa e identificamos lo que más pesa en su valor. Si tiene sentido, elaboramos también el plan de negocio.",
        "Con ello preparamos los dos documentos que presentarán la empresa a los compradores:",
      ],
      bullets: [
        {
          term: "El teaser:",
          text: "un resumen anónimo de una o dos páginas que despierta el interés sin revelar de qué empresa se trata.",
        },
        {
          term: "El memorando informativo:",
          text: "el documento completo, con la historia de la empresa, las cifras, los puntos fuertes y el potencial, que solo se entrega a quien ha firmado el NDA.",
        },
      ],
      emphasis: "Ningún documento sale sin su aprobación.",
      receives: ["Valoración", "Teaser", "Memorando informativo"],
      callout:
        "Si todavía hay margen para mejorar los resultados antes de vender, podemos empezar por ahí: reforzar la rentabilidad y el reporting antes del proceso ayuda a posicionar la empresa y a maximizar el valor en la venta.",
    },
    {
      short: "Salir al mercado",
      title: "Salir al mercado, sin que el mercado lo sepa",
      body: [
        "Identificamos a los compradores adecuados para su empresa: grupos del mismo sector, fondos de private equity, family offices e inversores internacionales. Tenemos relaciones con fondos y empresas en toda la Península Ibérica y en Europa, y mapeamos a los actores de cada sector.",
        "El teaser circula sin el nombre de la empresa. Solo quien firma el NDA sabe de quién se trata, y ningún comprador puede contactar directamente con la empresa, sus empleados, clientes o proveedores. Todo pasa por nosotros.",
      ],
      receives: ["Identificación, contacto y selección de compradores", "Informes de situación periódicos"],
    },
    {
      short: "Ofertas sobre la mesa",
      title: "Ofertas sobre la mesa",
      body: [
        "Los compradores interesados reciben el memorando y acceso a un data room con la información esencial. Disponen de un número limitado de preguntas y de una presentación con la dirección. Al final, presentan una oferta indicativa, no vinculante.",
        "Cada oferta debe indicar el valor de la empresa, la estructura de la operación, cómo se va a financiar y qué quiere analizar el comprador a continuación. Así podemos compararlas una junto a otra y explicarle lo que significa cada una, no solo el precio.",
      ],
      statsCaption:
        "En los procesos de Lealia, en 4 de cada 5 había ofertas sobre la mesa tres meses después de firmar el mandato, y en el 68% había más de una.",
      receives: ["Análisis de las ofertas recibidas", "Apoyo en la negociación de la oferta elegida"],
    },
    {
      short: "Due diligence",
      title: "Due diligence",
      body: [
        "El comprador elegido analiza la empresa en detalle: finanzas, impuestos, cuestiones legales, operaciones. Coordinamos todo el proceso: gestionamos el flujo de información, respondemos a las solicitudes y mantenemos el contacto con los distintos asesores implicados.",
        "La preparación realizada en la etapa 2 sirve precisamente para anticipar los puntos sensibles.",
      ],
      receives: ["Gestión del data room", "Coordinación de solicitudes, respuestas y asesores"],
    },
    {
      short: "Negociación y cierre",
      title: "Negociación y cierre",
      body: [
        "Trabajamos con sus abogados en las cláusulas financieras y comerciales del contrato de compraventa y acompañamos la negociación hasta la firma. Si lo necesita, involucramos a despachos de abogados de referencia con los que trabajamos estrechamente.",
        "El cierre es el día en que se transmite la empresa y se paga el precio, en su totalidad o en la parte acordada para ese día.",
      ],
      receives: ["Apoyo en la negociación del contrato", "Acompañamiento hasta el cierre"],
    },
  ],
  example: {
    title: "Proyecto Ejemplo",
    intro: "El aspecto real de un teaser y de un memorando informativo de Lealia, con la información confidencial difuminada.",
    badge: "Ejemplo ilustrativo · empresa ficticia",
    tabs: { teaser: "Teaser", memo: "Memorando" },
    tabsLabel: "Documentos del Proyecto Ejemplo",
    code: "Proyecto Ejemplo",
    sector: "Empresa industrial · Portugal",
    hiddenValue: "valor confidencial",
    hiddenText: "texto confidencial",
    hiddenPhoto: "fotografía confidencial",
    nav: {
      prev: "Diapositiva anterior",
      next: "Diapositiva siguiente",
      slideOf: "Diapositiva {n} de {total}",
      goTo: "Ir a la diapositiva {n}",
      slides: "Diapositivas",
      expand: "Ampliar",
      close: "Cerrar",
    },
    disclaimer:
      "Este documento es estrictamente confidencial y ha sido preparado por Lealia Advisory Partners solo con fines informativos. No puede reproducirse ni divulgarse, total o parcialmente, sin autorización previa por escrito. La información no ha sido auditada y no constituye una oferta ni una recomendación de inversión.",
    opportunity: { title: "Oportunidad de inversión", subtitle: "Empresa industrial de referencia en un nicho en crecimiento" },
    executive: { title: "Resumen ejecutivo", subtitle: "Una plataforma industrial rentable, preparada para la siguiente fase" },
    overview: { title: "1. Presentación de la empresa (1 de 2)", subtitle: "Más de 30 años de crecimiento sostenido" },
    summaryTitle: "Resumen y puntos clave de la inversión",
    summaryLead: "Proyecto Ejemplo es una empresa industrial portuguesa con más de 30 años de actividad.",
    summaryRest:
      "Fabrica componentes a medida para clientes industriales en Portugal y el resto de Europa, con una cartera diversificada y relaciones comerciales de larga duración.",
    summarySecond:
      "Los accionistas buscan un socio para la siguiente fase de crecimiento y contemplan la venta de una participación mayoritaria. El equipo directivo se mantiene para asegurar la transición.",
    highlights: [
      { lead: "Líder de nicho:", text: "posición consolidada en un segmento con barreras de entrada y clientes de larga duración." },
      { lead: "Crecimiento rentable:", text: "ventas creciendo por encima del mercado, con márgenes estables en los últimos cuatro años." },
      { lead: "Capacidad instalada:", text: "fábrica preparada para absorber más volumen sin inversiones relevantes." },
    ],
    historyTitle: "Facturación y EBITDA históricos (reportados)",
    revenue: "Facturación (M€)",
    ebitda: "EBITDA (M€)",
    nextTitle: "Próximos pasos:",
    nextSteps: [
      "Análisis y discusión de la oportunidad con Lealia (1–2 semanas)",
      "Valoración preliminar y estructura(s) de la operación (1–2 semanas)",
      "Visita · Sesión con expertos · Inicio del proceso",
    ],
    keyInfoTitle: "Información clave",
    keyInfo: [
      { label: "País", value: "Portugal" },
      { label: "Sector", value: "Industria" },
      { label: "Subsector", value: "Metalmecánica" },
      { label: "Ubicaciones", value: "2 centros" },
      { label: "Superficie total", value: "12.500 m²" },
      { label: "Empleados", value: "120" },
      { label: "Facturación", value: "20,4 M€" },
      { label: "TACC", value: "8,2%" },
      { label: "EBITDA reportado", value: "2,9 M€" },
      { label: "EBITDA ajustado", value: "3,2 M€" },
      { label: "Margen", value: "15,7%" },
      { label: "Deuda neta", value: "1,8 M€" },
    ],
    thanks: "Gracias",
    keyFiguresTitle: "Cifras clave",
    keyFigures: [
      { label: "Facturación", value: "20,4 M€", note: "TACC del 8,2% en cuatro años" },
      { label: "EBITDA ajustado", value: "3,2 M€", note: "margen del 15,7%" },
      { label: "Empleados", value: "120", note: "dos turnos" },
      { label: "Clientes activos", value: "180+", note: "top 10 con el 41% de las ventas" },
      { label: "Exportación", value: "46%", note: "14 países" },
      { label: "Capex medio", value: "0,6 M€", note: "3% de las ventas" },
    ],
    highlightsTitle: "Puntos clave de la inversión",
    cards: [
      { title: "Plataforma industrial escalable", text: "Capacidad instalada para crecer en volumen con inversión reducida y procesos certificados." },
      { title: "Posicionamiento de nicho probado", text: "Relaciones de más de diez años con los principales clientes y alta tasa de repetición de pedidos." },
      { title: "Expansión de margen", text: "Automatización y compras centralizadas con impacto ya visible en el EBITDA del último ejercicio." },
      { title: "Perímetro más rentable", text: "Actividades no estratégicas fuera del perímetro, concentrando la operación en el negocio principal." },
    ],
    perimeterTitle: "Perímetro de la operación y crecimiento del EBITDA reportado",
    perimeterLegend: ["En el perímetro", "Fuera del perímetro"],
    productsTitle: "Productos y servicios",
    products: [
      "Componentes estampados",
      "Conjuntos soldados",
      "Mecanizado CNC",
      "Tratamiento de superficies",
      "Ingeniería de producto",
      "Logística dedicada",
    ],
  },
  fees: {
    eyebrow: "Cómo cobramos",
    title: "Nuestros honorarios quedan definidos en una propuesta, antes de empezar.",
    body: "Dependen del tamaño y la complejidad de la operación. La remuneración principal es siempre un success fee: depende de que la venta se materialice y se paga a medida que el comprador le paga el precio.",
  },
  partners: {
    eyebrow: "Quién dirige su proceso",
    title: "Los socios acompañan el proceso de principio a fin.",
    body: "Antes de Lealia, nuestros socios lideraron más de 50 transacciones, con más de 300 M€ transaccionados, para empresas participadas por fondos de private equity y grupos familiares, desde la originación hasta el cierre.",
    mapLabel: "Países donde nuestros socios han liderado transacciones",
    hq: "Lisboa · sede central",
    countries: { portugal: "Portugal", spain: "España", romania: "Rumanía", panama: "Panamá" },
    cta: "Conocer al equipo",
  },
  faq: {
    eyebrow: "Preguntas frecuentes",
    title: "Las preguntas que más escuchamos",
    items: [
      {
        q: "¿Se enterarán mis empleados, clientes o competidores de que estoy vendiendo?",
        a: "No, si el proceso se lleva bien. Presentamos la empresa a los compradores de forma anónima, en un teaser sin nombre ni datos que permitan identificarla. La identidad solo se revela a quien firme un acuerdo de confidencialidad (NDA). Ningún comprador puede contactar directamente con la empresa, los empleados, los clientes o los proveedores: todo pasa por nosotros.",
      },
      {
        q: "¿Y si nadie quiere comprar?",
        a: "Por eso empezamos por la valoración. Antes de salir al mercado, le decimos con franqueza si es el momento adecuado y qué valor es realista esperar. En los procesos de Lealia, en 4 de cada 5 había ofertas sobre la mesa tres meses después de firmar el mandato. La mayor parte de nuestra remuneración es un success fee, así que nuestro interés es el mismo que el suyo: que la venta se produzca.",
      },
      {
        q: "¿Tendré que seguir en la empresa después de vender?",
        a: "Depende del comprador y de lo que usted quiera. Algunos compradores piden un periodo de transición o que el fundador se quede durante algunos años; otros no. Lo hablamos con usted desde el principio y negociamos las condiciones de salida que tengan sentido para usted.",
      },
      {
        q: "¿Cuánto vale realmente mi empresa?",
        a: "Depende sobre todo del EBITDA y de su calidad, del crecimiento, del peso del fundador en el negocio y del sector. Puede empezar por nuestro informe preliminar online, gratuito, que le da un rango orientativo. El precio final sale siempre de la negociación y de la competencia entre compradores.",
      },
      {
        q: "¿Pasaré meses alejado de mi negocio?",
        a: "No. Preparamos los materiales, contactamos y filtramos a los compradores, respondemos a las preguntas y gestionamos la información. De usted necesitamos que valide la información, que esté en las reuniones con los compradores serios y que tome las decisiones.",
      },
      {
        q: "¿Y si el comprador baja el precio a mitad del proceso?",
        a: "Ocurre cuando la due diligence trae sorpresas. Por eso preparamos la información con cuidado antes de salir al mercado, para anticipar los puntos sensibles. Tener más de un comprador interesado también ayuda: en los procesos de Lealia, en el 68% de los casos había más de una oferta tres meses después de firmar el mandato.",
      },
      {
        q: "¿Recibo todo el dinero el día de la venta?",
        a: "No siempre. El precio puede pagarse en su totalidad en el cierre o tener partes diferidas, como pagos aplazados o un earn-out ligado a los resultados futuros. Antes de decidir, le explicamos cada estructura y lo que significa para usted.",
      },
      {
        q: "¿Puedo echarme atrás si cambio de opinión?",
        a: "La decisión de vender es siempre suya. Las ofertas iniciales no son vinculantes y nada queda cerrado hasta que firme el contrato de compraventa. Si las condiciones no son las adecuadas, puede parar.",
      },
      {
        q: "¿Puedo vender solo una parte de la empresa?",
        a: "Sí. Puede vender una participación mayoritaria o minoritaria, o dar entrada a un inversor en el capital para financiar el crecimiento. Le ayudamos a entender cuál de estas estructuras sirve mejor a sus objetivos.",
      },
      {
        q: "¿Cuánto cuesta contar con un asesor?",
        a: "Los honorarios quedan definidos en una propuesta, antes de empezar, y dependen del tamaño y la complejidad de la operación. La remuneración principal es siempre un success fee, es decir, depende de que la venta se materialice.",
      },
    ],
  },
  final: {
    title: "El primer paso no le compromete a nada.",
    body: "Empiece por saber cuánto vale su empresa, o hable directamente con uno de los socios.",
    ctaValuation: "Solicitar el informe preliminar gratuito",
    ctaPartner: "Reservar una conversación con un socio",
  },
};

export const sellSideCopy: Record<Language, SellSideCopy> = { pt, en, es };
