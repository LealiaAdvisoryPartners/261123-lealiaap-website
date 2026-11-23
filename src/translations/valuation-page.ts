import type { Language } from "@/contexts/language-context";

export type PageCopy = {
  hero: {
    titlePrefix: string;
    titleAccent: string;
    lead: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  howItWorks: {
    eyebrow: string;
    heading: string;
    steps: { n: string; t: string; d: string }[];
  };
  formSection: {
    eyebrow: string;
    heading: string;
  };
  loading: string;
  sampleSection: {
    eyebrow: string;
    heading: string;
  };
  thankYou: {
    eyebrow: string;
    heading: string;
    ok: {
      p1Prefix: string;
      p1CompanyPrefix: string;
      p1Suffix: string;
      p2Prefix: string;
      email: string;
      nextStepEyebrow: string;
      nextStepText: string;
      cta: string;
    };
    notOk: {
      p1Prefix: string;
      p1CompanyPrefix: string;
      p1Suffix: string;
      p2: string;
      nextStepEyebrow: string;
      nextStepText: string;
      cta: string;
    };
  };
  sampleReport: {
    sections: { numero: string; titulo: string; texto: string }[];
    cta: string;
    viewer: { title: string; note: string; close: string };
  };
};

export const pageCopy: Record<Language, PageCopy> = {
  pt: {
    hero: {
      titlePrefix: "Quanto vale a sua empresa? ",
      titleAccent: "Receba o relatório preliminar gratuito.",
      lead: "Submeta os dados da sua PME em 5 minutos. A nossa equipa analisa os indicadores e envia-lhe um relatório preliminar gratuito e confidencial em menos de 3 dias úteis.",
      ctaPrimary: "Avaliar a minha empresa agora",
      ctaSecondary: "Falar com a equipa",
    },
    howItWorks: {
      eyebrow: "Como funciona",
      heading: "Três passos, uma análise de valor",
      steps: [
        {
          n: "01",
          t: "Preencha o questionário de sete passos",
          d: "Sete passos curtos sobre setor, histórico financeiro e contexto. Realizado em menos de 5 minutos.",
        },
        {
          n: "02",
          t: "Receba o relatório preliminar gratuito",
          d: "A nossa equipa valida e analisa os dados, monta o relatório da sua empresa\ne envia para o seu e-mail uma antevisão do mesmo em menos de 3 dias úteis.",
        },
        {
          n: "03",
          t: "Adquira o relatório completo e discuta a estratégia connosco",
          d: "Receba a análise detalhada completa, e agende uma reunião de 20 minutos com a nossa equipa para discutir os resultados.",
        },
      ],
    },
    formSection: {
      eyebrow: "Avaliação indicativa",
      heading: "Inicie a análise da sua empresa",
    },
    loading: "A registar a sua submissão…",
    sampleSection: {
      eyebrow: "Relatório completo",
      heading: "O que recebe numa análise Lealia",
    },
    thankYou: {
      eyebrow: "Submissão recebida",
      heading: "Obrigado pela sua submissão",
      ok: {
        p1Prefix: "Recebemos os dados",
        p1CompanyPrefix: " da ",
        p1Suffix:
          ". A nossa equipa vai agora trabalhar a informação submetida e enviamos-lhe o relatório de avaliação indicativa, por email, em menos de 3 dias úteis.",
        p2Prefix: "Para qualquer questão entretanto, pode contactar-nos através de",
        email: "valuations@lealiaap.com",
        nextStepEyebrow: "Próximo passo - reunião de 20 minutos",
        nextStepText: "Discussão estratégica e enquadramento de mercado com um Managing Partner.",
        cta: "Agendar reunião",
      },
      notOk: {
        p1Prefix: "Recebemos os dados",
        p1CompanyPrefix: " da ",
        p1Suffix:
          ". A informação indicada não permite, nesta fase, uma estimativa automática fiável pelo método de múltiplo de EBITDA.",
        p2: "Isto não significa que não tenha valor: fale connosco para analisarmos a situação específica e ajudarmos com um processo de avaliação personalizado.",
        nextStepEyebrow: "Próximo passo - reunião de 20 minutos",
        nextStepText: "Vamos analisar o perfil da sua empresa e apresentar as opções de avaliação mais adequadas.",
        cta: "Falar com a equipa",
      },
    },
    sampleReport: {
      sections: [
        {
          numero: "01",
          titulo: "Sumário executivo",
          texto:
            "Síntese da posição da empresa, range de Enterprise Value e de Equity Value indicativos e pontos fulcrais da análise.",
        },
        {
          numero: "02",
          titulo: "Perfil da empresa e outros indicadores",
          texto:
            "Retrato do negócio, evolução de faturação e EBITDA dos últimos exercícios, posição líquida e outros indicadores operacionais relevantes.",
        },
        {
          numero: "03",
          titulo: "Qualidade dos resultados",
          texto:
            "Normalização do EBITDA, tratamento de despesas extraordinárias e leitura da sustentabilidade da margem ao longo do período analisado.",
        },
        {
          numero: "04",
          titulo: "Ajustes ao múltiplo",
          texto:
            "Detalhe de cada ajuste aplicado ao múltiplo base do setor: dimensão, crescimento, recorrência, concentração de clientes e dependência da gestão.",
        },
        {
          numero: "05",
          titulo: "Cenários e sensibilidade",
          texto:
            "Análise de sensibilidade do Enterprise Value a variações de EBITDA e de múltiplo, com cenários conservador, base e otimista.",
        },
        {
          numero: "06",
          titulo: "Equity Bridge e contexto da transação",
          texto:
            "Passagem de Enterprise Value a Equity Value - dívida, caixa e imóvel no perímetro - e leitura e enquadramento da estrutura de transação pretendida.",
        },
        {
          numero: "07",
          titulo: "Avaliação por DCF",
          texto:
            "Avaliação por fluxos de caixa descontados: projeções explícitas, custo de capital (WACC) construído numa ótica prudente para PME e valor terminal.",
        },
        {
          numero: "08",
          titulo: "Matriz de sensibilidades DCF",
          texto:
            "Matrizes que cruzam o custo de capital com o crescimento perpétuo e com a margem, isolando o impacto de cada pressuposto no valor.",
        },
        {
          numero: "09",
          titulo: "Drivers de valor, Riscos, e preparação para mercado",
          texto:
            "Fatores que expandem ou comprimem o valor, riscos identificados com mitigantes e plano de ação imediato para maximizar o negócio antes de ir a mercado.",
        },
      ],
      cta: "Veja aqui um exemplo do relatório completo",
      viewer: {
        title: "Exemplo do relatório completo",
        note: "Documento de demonstração. Visualização apenas.",
        close: "Fechar",
      },
    },
  },
  en: {
    hero: {
      titlePrefix: "How much is your company worth? ",
      titleAccent: "Receive your free preliminary report.",
      lead: "Submit your SME's data in 5 minutes. Our team analyses the key indicators and sends you a free, confidential preliminary report in under 3 business days.",
      ctaPrimary: "Value my company now",
      ctaSecondary: "Speak with our team",
    },
    howItWorks: {
      eyebrow: "How it works",
      heading: "Three steps to a valuation",
      steps: [
        {
          n: "01",
          t: "Complete the seven-step questionnaire",
          d: "Seven brief steps covering sector, financial history and context. Completed in under 5 minutes.",
        },
        {
          n: "02",
          t: "Receive the free preliminary report",
          d: "Our team validates and analyses the data, builds your company's report\nand sends you a preview by email in under 3 business days..",
        },
        {
          n: "03",
          t: "Get the full report and discuss strategy with us",
          d: "Receive the complete, detailed analysis, and schedule a 20-minute meeting with our team to discuss the results.",
        },
      ],
    },
    formSection: {
      eyebrow: "Indicative valuation",
      heading: "Start your company analysis",
    },
    loading: "Registering your submission…",
    sampleSection: {
      eyebrow: "Full report",
      heading: "What you receive with a Lealia analysis",
    },
    thankYou: {
      eyebrow: "Submission received",
      heading: "Thank you for your submission",
      ok: {
        p1Prefix: "We have received the data",
        p1CompanyPrefix: " for ",
        p1Suffix:
          ". Our team will now review the information submitted and will send you the indicative valuation report by email in under 3 business days.",
        p2Prefix: "In the meantime, for any questions you can reach us at",
        email: "valuations@lealiaap.com",
        nextStepEyebrow: "Next step - 20-minute meeting",
        nextStepText: "Strategic discussion and market context with a Managing Partner.",
        cta: "Schedule a meeting",
      },
      notOk: {
        p1Prefix: "We have received the data",
        p1CompanyPrefix: " for ",
        p1Suffix:
          ". Based on the information provided, we are unable at this stage to produce a reliable automated estimate using the EBITDA multiple method.",
        p2: "This does not mean your company has no value: speak with us so we can review your specific situation and support you with a tailored valuation process.",
        nextStepEyebrow: "Next step - 20-minute meeting",
        nextStepText: "We will review your company's profile and present the most suitable valuation options.",
        cta: "Speak with our team",
      },
    },
    sampleReport: {
      sections: [
        {
          numero: "01",
          titulo: "Executive summary",
          texto:
            "Summary of the company's position, indicative Enterprise Value and Equity Value ranges, and the key takeaways of the analysis.",
        },
        {
          numero: "02",
          titulo: "Company profile and other indicators",
          texto:
            "Overview of the business, revenue and EBITDA trends over recent financial years, net debt position and other relevant operating indicators.",
        },
        {
          numero: "03",
          titulo: "Quality of earnings",
          texto:
            "EBITDA normalisation, treatment of extraordinary expenses, and an assessment of margin sustainability over the period analysed.",
        },
        {
          numero: "04",
          titulo: "Multiple adjustments",
          texto:
            "Detail of each adjustment applied to the sector's base multiple: size, growth, recurrence, customer concentration and management dependency.",
        },
        {
          numero: "05",
          titulo: "Scenarios and sensitivity",
          texto:
            "Sensitivity analysis of Enterprise Value to changes in EBITDA and multiple, across conservative, base and optimistic scenarios.",
        },
        {
          numero: "06",
          titulo: "Equity bridge and transaction context",
          texto:
            "Bridge from Enterprise Value to Equity Value - debt, cash and real estate within the perimeter - together with an assessment of the intended transaction structure.",
        },
        {
          numero: "07",
          titulo: "DCF valuation",
          texto:
            "Discounted cash flow valuation: explicit projections, a cost of capital (WACC) built on a prudent SME basis, and terminal value.",
        },
        {
          numero: "08",
          titulo: "DCF sensitivity matrices",
          texto:
            "Matrices crossing cost of capital with perpetual growth and with margin, isolating the impact of each assumption on value.",
        },
        {
          numero: "09",
          titulo: "Value drivers, risks and market readiness",
          texto:
            "Factors that expand or compress value, identified risks with mitigants, and an immediate action plan to maximise the business before going to market.",
        },
      ],
      cta: "View a sample of the full report",
      viewer: {
        title: "Sample of the full report",
        note: "Demonstration document. Viewing only.",
        close: "Close",
      },
    },
  },
  es: {
    hero: {
      titlePrefix: "¿Cuánto vale su empresa? ",
      titleAccent: "Reciba el informe preliminar gratuito.",
      lead: "Envíe los datos de su pyme en 5 minutos. Nuestro equipo analiza los indicadores clave y le envía un informe preliminar gratuito y confidencial en menos de 3 días hábiles.",
      ctaPrimary: "Valorar mi empresa ahora",
      ctaSecondary: "Hablar con el equipo",
    },
    howItWorks: {
      eyebrow: "Cómo funciona",
      heading: "Tres pasos, un análisis de valor",
      steps: [
        {
          n: "01",
          t: "Complete el cuestionario de siete pasos",
          d: "Siete pasos breves sobre sector, historial financiero y contexto. Se completa en menos de 5 minutos.",
        },
        {
          n: "02",
          t: "Reciba el informe preliminar gratuito",
          d: "Nuestro equipo valida y analiza los datos, elabora el informe de su empresa\ny le envía un adelanto del mismo por correo electrónico en menos de 3 días hábiles.",
        },
        {
          n: "03",
          t: "Adquiera el informe completo y comente la estrategia con nosotros",
          d: "Reciba el análisis detallado completo y programe una reunión de 20 minutos con nuestro equipo para comentar los resultados.",
        },
      ],
    },
    formSection: {
      eyebrow: "Valoración indicativa",
      heading: "Inicie el análisis de su empresa",
    },
    loading: "Registrando su envío…",
    sampleSection: {
      eyebrow: "Informe completo",
      heading: "Lo que recibe con un análisis Lealia",
    },
    thankYou: {
      eyebrow: "Envío recibido",
      heading: "Gracias por su envío",
      ok: {
        p1Prefix: "Hemos recibido los datos",
        p1CompanyPrefix: " de ",
        p1Suffix:
          ". Nuestro equipo trabajará ahora la información enviada y le remitiremos el informe de valoración indicativa por correo electrónico en menos de 3 días hábiles.",
        p2Prefix: "Para cualquier duda mientras tanto, puede contactarnos en",
        email: "valuations@lealiaap.com",
        nextStepEyebrow: "Próximo paso - reunión de 20 minutos",
        nextStepText: "Discusión estratégica y contexto de mercado con un Managing Partner.",
        cta: "Programar reunión",
      },
      notOk: {
        p1Prefix: "Hemos recibido los datos",
        p1CompanyPrefix: " de ",
        p1Suffix:
          ". La información indicada no permite, en esta fase, obtener una estimación automática fiable mediante el método del múltiplo de EBITDA.",
        p2: "Esto no significa que su empresa no tenga valor: hable con nosotros para analizar su situación concreta y ayudarle con un proceso de valoración personalizado.",
        nextStepEyebrow: "Próximo paso - reunión de 20 minutos",
        nextStepText:
          "Analizaremos el perfil de su empresa y le presentaremos las opciones de valoración más adecuadas.",
        cta: "Hablar con el equipo",
      },
    },
    sampleReport: {
      sections: [
        {
          numero: "01",
          titulo: "Resumen ejecutivo",
          texto:
            "Síntesis de la posición de la empresa, rango indicativo de Enterprise Value y Equity Value, y puntos clave del análisis.",
        },
        {
          numero: "02",
          titulo: "Perfil de la empresa y otros indicadores",
          texto:
            "Retrato del negocio, evolución de la facturación y del EBITDA en los últimos ejercicios, posición de deuda neta y otros indicadores operativos relevantes.",
        },
        {
          numero: "03",
          titulo: "Calidad de los resultados",
          texto:
            "Normalización del EBITDA, tratamiento de gastos extraordinarios y análisis de la sostenibilidad del margen a lo largo del periodo analizado.",
        },
        {
          numero: "04",
          titulo: "Ajustes al múltiplo",
          texto:
            "Detalle de cada ajuste aplicado al múltiplo base del sector: tamaño, crecimiento, recurrencia, concentración de clientes y dependencia de la dirección.",
        },
        {
          numero: "05",
          titulo: "Escenarios y sensibilidad",
          texto:
            "Análisis de sensibilidad del Enterprise Value ante variaciones del EBITDA y del múltiplo, con escenarios conservador, base y optimista.",
        },
        {
          numero: "06",
          titulo: "Equity bridge y contexto de la transacción",
          texto:
            "Paso de Enterprise Value a Equity Value -deuda, caja e inmueble dentro del perímetro- y análisis de la estructura de transacción prevista.",
        },
        {
          numero: "07",
          titulo: "Valoración por DCF",
          texto:
            "Valoración por flujos de caja descontados: proyecciones explícitas, coste de capital (WACC) construido con criterio prudente para pymes y valor terminal.",
        },
        {
          numero: "08",
          titulo: "Matriz de sensibilidades DCF",
          texto:
            "Matrices que cruzan el coste de capital con el crecimiento perpetuo y con el margen, aislando el impacto de cada hipótesis en el valor.",
        },
        {
          numero: "09",
          titulo: "Drivers de valor, riesgos y preparación para el mercado",
          texto:
            "Factores que amplían o reducen el valor, riesgos identificados con mitigantes y plan de acción inmediato para maximizar el negocio antes de salir al mercado.",
        },
      ],
      cta: "Vea aquí un ejemplo del informe completo",
      viewer: {
        title: "Ejemplo del informe completo",
        note: "Documento de demostración. Solo visualización.",
        close: "Cerrar",
      },
    },
  },
};
