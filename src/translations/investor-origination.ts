import type { Language } from "@/contexts/language-context";
import type { InvestorGeography, InvestorSector, InvestorSize, InvestorStake, InvestorType } from "@core/investor-profile";

/** Secção "Para investidores" da página M&A Buy-side (tipos de investidor + formulário de perfil). */
export type InvestorOriginationCopy = {
  eyebrow: string;
  /** Última palavra em itálico dourado (AccentTitle). */
  title: string;
  intro: string[];
  /** Três passos curtos, do perfil à oportunidade. */
  how: string[];
  typeLegend: string;
  types: Record<InvestorType, { title: string; text: string }>;
  form: {
    title: string;
    text: string;
    /** Antes de escolher o tipo de investidor. */
    noType: string;
    nameLabel: string;
    companyLabel: string;
    companyHint: string;
    emailLabel: string;
    phoneLabel: string;
    phoneHint: string;
    sectorsLabel: string;
    sectorsHint: string;
    sectors: Record<InvestorSector, string>;
    sectorOtherLabel: string;
    sizeLabel: string;
    sizeHint: string;
    sizes: Record<InvestorSize, string>;
    geographyLabel: string;
    geographies: Record<InvestorGeography, string>;
    stakeLabel: string;
    stakes: Record<InvestorStake, string>;
    contextLabel: string;
    contextPlaceholder: string;
    optional: string;
    consent: string;
    privacyLink: string;
    submit: string;
    sending: string;
    successTitle: string;
    successText: string;
    errorTitle: string;
    /** Seguido do email geral (link). */
    errorText: string;
    errors: { type: string; name: string; email: string; phone: string };
  };
};

export const investorOriginationCopy: Record<Language, InvestorOriginationCopy> = {
  pt: {
    eyebrow: "Para investidores",
    title: "Conte-nos o que procura",
    intro: [
      "Seja um fundo de private equity, um search fund, um investidor privado ou family office, ou uma empresa que quer crescer por aquisição, conte-nos o que procura: setores, dimensão, geografia e tipo de participação.",
      "Juntamos o seu perfil à nossa rede de investidores e, quando surgir uma oportunidade que se enquadre, partilhamo-la consigo.",
    ],
    how: ["Partilhe o seu perfil", "Analisamos os seus critérios", "Enviamos-lhe as oportunidades que se enquadrem"],
    typeLegend: "Que tipo de investidor é?",
    types: {
      private_equity: { title: "Private equity", text: "Plataformas ou add-ons para o portefólio." },
      search_fund: { title: "Search fund", text: "A empresa certa para adquirir e gerir." },
      family_office: { title: "Investidor privado ou family office", text: "Capital próprio, com horizonte e critérios seus." },
      strategic: { title: "Comprador estratégico", text: "Crescer por aquisição, no seu setor ou num setor próximo." },
    },
    form: {
      title: "O seu perfil de investidor",
      text: "Só o tipo de investidor, o nome e o email são obrigatórios. O resto ajuda-nos a filtrar melhor as oportunidades.",
      noType: "Escolha acima o tipo de investidor",
      nameLabel: "Nome",
      companyLabel: "Empresa ou fundo",
      companyHint: "Se aplicável.",
      emailLabel: "Email",
      phoneLabel: "Telefone",
      phoneHint: "Opcional.",
      sectorsLabel: "Setores de interesse",
      sectorsHint: "Escolha os que se aplicam.",
      sectors: {
        industria: "Indústria",
        distribuicao: "Distribuição e retalho",
        servicos: "Serviços a empresas",
        saude: "Saúde",
        tecnologia: "Tecnologia e software",
        alimentar: "Alimentar e bebidas",
        construcao: "Construção e materiais",
        turismo: "Turismo e hotelaria",
        energia: "Energia e ambiente",
        logistica: "Logística e transportes",
        generalista: "Generalista",
        outro: "Outro",
      },
      sectorOtherLabel: "Outro setor",
      sizeLabel: "EBITDA da empresa-alvo",
      sizeHint: "Pode escolher mais do que um intervalo.",
      sizes: { lt1: "< 1 M€", "1to3": "1–3 M€", "3to10": "3–10 M€", gt10: "> 10 M€" },
      geographyLabel: "Geografia",
      geographies: { pt: "Portugal", es: "Espanha", iberia: "Península Ibérica", other: "Outra" },
      stakeLabel: "Participação",
      stakes: { majority: "Maioria", minority: "Minoria", both: "Ambas" },
      contextLabel: "Mais contexto",
      contextPlaceholder:
        "Por exemplo: tese de investimento, ticket, horizonte, tipo de empresa ou de situação (sucessão, crescimento, carve-out).",
      optional: "opcional",
      consent: "Usamos estes dados apenas para partilhar oportunidades relevantes; pode pedir a remoção a qualquer momento.",
      privacyLink: "Política de Privacidade",
      submit: "Enviar o meu perfil",
      sending: "A enviar…",
      successTitle: "Obrigado.",
      successText: "Vamos analisar o seu perfil e partilhar oportunidades que se enquadrem.",
      errorTitle: "Não foi possível enviar o seu perfil.",
      errorText: "Tente de novo daqui a pouco ou escreva-nos para",
      errors: {
        type: "Escolha o tipo de investidor.",
        name: "Indique o seu nome.",
        email: "Indique um email válido.",
        phone: "Indique um número válido (9 a 15 algarismos) ou deixe em branco.",
      },
    },
  },

  en: {
    eyebrow: "For investors",
    title: "Tell us your investment criteria",
    intro: [
      "Whether you are a private equity fund, a search fund, a private investor or family office, or a company looking to grow through acquisitions, tell us what you are looking for: sectors, size, geography and type of stake.",
      "We add your profile to our investor network and, when an opportunity that fits comes up, we share it with you.",
    ],
    how: ["Share your profile", "We review your criteria", "We send you the opportunities that fit"],
    typeLegend: "What type of investor are you?",
    types: {
      private_equity: { title: "Private equity", text: "Platforms or add-ons for the portfolio." },
      search_fund: { title: "Search fund", text: "The right company to acquire and run." },
      family_office: { title: "Private investor or family office", text: "Your own capital, on your own horizon and criteria." },
      strategic: { title: "Strategic buyer", text: "Growth through acquisitions, in your sector or an adjacent one." },
    },
    form: {
      title: "Your investor profile",
      text: "Only the investor type, name and email are required. The rest helps us filter opportunities better.",
      noType: "Choose your investor type above",
      nameLabel: "Name",
      companyLabel: "Company or fund",
      companyHint: "If applicable.",
      emailLabel: "Email",
      phoneLabel: "Phone",
      phoneHint: "Optional.",
      sectorsLabel: "Sectors of interest",
      sectorsHint: "Choose all that apply.",
      sectors: {
        industria: "Industrials",
        distribuicao: "Distribution and retail",
        servicos: "Business services",
        saude: "Healthcare",
        tecnologia: "Technology and software",
        alimentar: "Food and beverage",
        construcao: "Construction and materials",
        turismo: "Tourism and hospitality",
        energia: "Energy and environment",
        logistica: "Logistics and transport",
        generalista: "Generalist",
        outro: "Other",
      },
      sectorOtherLabel: "Other sector",
      sizeLabel: "Target company EBITDA",
      sizeHint: "You can choose more than one range.",
      sizes: { lt1: "< €1M", "1to3": "€1–3M", "3to10": "€3–10M", gt10: "> €10M" },
      geographyLabel: "Geography",
      geographies: { pt: "Portugal", es: "Spain", iberia: "Iberian Peninsula", other: "Other" },
      stakeLabel: "Stake",
      stakes: { majority: "Majority", minority: "Minority", both: "Either" },
      contextLabel: "More context",
      contextPlaceholder:
        "For example: investment thesis, ticket size, holding period, type of company or situation (succession, growth, carve-out).",
      optional: "optional",
      consent: "We use this data only to share relevant opportunities; you can ask us to remove it at any time.",
      privacyLink: "Privacy Policy",
      submit: "Send my profile",
      sending: "Sending…",
      successTitle: "Thank you.",
      successText: "We will review your profile and share opportunities that fit.",
      errorTitle: "We could not send your profile.",
      errorText: "Please try again shortly or write to us at",
      errors: {
        type: "Choose your investor type.",
        name: "Please enter your name.",
        email: "Please enter a valid email.",
        phone: "Please enter a valid number (9 to 15 digits) or leave it blank.",
      },
    },
  },

  es: {
    eyebrow: "Para inversores",
    title: "Cuéntenos qué busca",
    intro: [
      "Tanto si es un fondo de private equity, un search fund, un inversor privado o family office, como una empresa que quiere crecer mediante adquisiciones, cuéntenos qué busca: sectores, tamaño, geografía y tipo de participación.",
      "Incorporamos su perfil a nuestra red de inversores y, cuando surja una oportunidad que encaje, la compartimos con usted.",
    ],
    how: ["Comparta su perfil", "Analizamos sus criterios", "Le enviamos las oportunidades que encajen"],
    typeLegend: "¿Qué tipo de inversor es?",
    types: {
      private_equity: { title: "Private equity", text: "Plataformas o add-ons para la cartera." },
      search_fund: { title: "Search fund", text: "La empresa adecuada para adquirir y dirigir." },
      family_office: { title: "Inversor privado o family office", text: "Capital propio, con su horizonte y sus criterios." },
      strategic: { title: "Comprador estratégico", text: "Crecer mediante adquisiciones, en su sector o en uno cercano." },
    },
    form: {
      title: "Su perfil de inversor",
      text: "Solo el tipo de inversor, el nombre y el email son obligatorios. El resto nos ayuda a filtrar mejor las oportunidades.",
      noType: "Elija arriba el tipo de inversor",
      nameLabel: "Nombre",
      companyLabel: "Empresa o fondo",
      companyHint: "Si procede.",
      emailLabel: "Email",
      phoneLabel: "Teléfono",
      phoneHint: "Opcional.",
      sectorsLabel: "Sectores de interés",
      sectorsHint: "Elija los que correspondan.",
      sectors: {
        industria: "Industria",
        distribuicao: "Distribución y retail",
        servicos: "Servicios a empresas",
        saude: "Salud",
        tecnologia: "Tecnología y software",
        alimentar: "Alimentación y bebidas",
        construcao: "Construcción y materiales",
        turismo: "Turismo y hostelería",
        energia: "Energía y medio ambiente",
        logistica: "Logística y transporte",
        generalista: "Generalista",
        outro: "Otro",
      },
      sectorOtherLabel: "Otro sector",
      sizeLabel: "EBITDA de la empresa objetivo",
      sizeHint: "Puede elegir más de un intervalo.",
      sizes: { lt1: "< 1 M€", "1to3": "1–3 M€", "3to10": "3–10 M€", gt10: "> 10 M€" },
      geographyLabel: "Geografía",
      geographies: { pt: "Portugal", es: "España", iberia: "Península Ibérica", other: "Otra" },
      stakeLabel: "Participación",
      stakes: { majority: "Mayoría", minority: "Minoría", both: "Ambas" },
      contextLabel: "Más contexto",
      contextPlaceholder:
        "Por ejemplo: tesis de inversión, ticket, horizonte, tipo de empresa o de situación (sucesión, crecimiento, carve-out).",
      optional: "opcional",
      consent: "Usamos estos datos solo para compartir oportunidades relevantes; puede pedir su eliminación en cualquier momento.",
      privacyLink: "Política de Privacidad",
      submit: "Enviar mi perfil",
      sending: "Enviando…",
      successTitle: "Gracias.",
      successText: "Analizaremos su perfil y le haremos llegar las oportunidades que encajen.",
      errorTitle: "No ha sido posible enviar su perfil.",
      errorText: "Inténtelo de nuevo en unos minutos o escríbanos a",
      errors: {
        type: "Elija el tipo de inversor.",
        name: "Indique su nombre.",
        email: "Indique un email válido.",
        phone: "Indique un número válido (de 9 a 15 dígitos) o déjelo en blanco.",
      },
    },
  },
};
