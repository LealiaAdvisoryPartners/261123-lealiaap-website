import type { Language } from "@/contexts/language-context";

export type CheckoutCopy = {
  eyebrow: string;
  heading: string;
  lead: string;
  priceNote: string;
  methods: { card: string; cardNote: string };
  invoiceToggle: string;
  invoiceNote: string;
  nifLabel: string;
  fiscalNameLabel: string;
  addressLabel: string;
  submit: string;
  waitingTitle: string;
  waitingText: string;
  redirectText: string;
  paidTitle: string;
  paidText: string;
  paidPendingText: string;
  paidPendingInvoice: string;
  openReport: string;
  terms: string;
  summary: {
    brand: string;
    product: string;
    reference: string;
    secure: string;
    confidential: string;
    support: string;
    invoiceInfo: string;
    paymentTitle: string;
    cta: string;
  };
  errors: {
    generic: string;
    missingRef: string;
    notFound: string;
    gateway: string;
    declined: string;
  };
};

export const checkoutCopy: Record<Language, CheckoutCopy> = {
  pt: {
    eyebrow: "RELATÓRIO COMPLETO",
    heading: "Desbloqueie o relatório completo",
    lead: "O relatório completo entrega a análise sem secções bloqueadas, com avaliação por múltiplos e por fluxos de caixa descontados, análises de sensibilidade e um plano concreto de preparação para o mercado.",
    priceNote: "Pagamento único · IVA incluído",
    methods: {
      card: "Cartão",
      cardNote: "Visa, Mastercard, Apple Pay e Google Pay",
    },
    invoiceToggle: "Pretendo fatura com dados fiscais",
    invoiceNote: "Sem estes dados, a fatura é emitida como consumidor final.",
    nifLabel: "NIF",
    fiscalNameLabel: "Nome ou designação social",
    addressLabel: "Morada de faturação",
    submit: "Pagar 299 €",
    waitingTitle: "A confirmar o pagamento",
    waitingText: "Estamos a confirmar o pagamento junto da Stripe. Demora apenas uns segundos.",
    redirectText: "A encaminhar para o pagamento seguro…",
    paidTitle: "Pagamento confirmado",
    paidText: "O relatório completo está disponível e seguiu também para o seu email.",
    paidPendingText:
      "O pagamento foi confirmado com sucesso. A nossa equipa está a consolidar as projeções financeiras, a análise de sensibilidades e o plano de preparação para o mercado. Receberá o relatório completo no seu e-mail assim que possível.",
    paidPendingInvoice: "A fatura será enviada para o seu e-mail no prazo máximo de 3 dias úteis.",
    openReport: "Abrir o relatório completo",
    summary: {
      brand: "LEALIA ADVISORY · AVALIAÇÃO DE EMPRESAS",
      product: "Relatório completo de avaliação",
      reference: "Avaliação associada",
      secure: "Pagamento encriptado e processado pela Stripe",
      confidential: "Sigilo profissional e confidencialidade estrita",
      support: "Dúvidas? geral@lealiaap.com",
      invoiceInfo:
        "A fatura será enviada para o e-mail indicado no prazo máximo de 3 dias úteis. Caso beneficie de alguma isenção de IVA, contacte-nos diretamente para a analisarmos e aplicarmos ao montante pago.",
      paymentTitle: "Pagamento",
      cta: "Prosseguir para pagamento seguro · 299 €",
    },
    terms: "Ao pagar, aceita os Termos e Condições e a Política de Privacidade.",
    errors: {
      generic: "Não foi possível concluir o pagamento. Tente novamente dentro de instantes.",
      missingRef: "Falta a referência da avaliação. Use o link que recebeu por email.",
      notFound: "Não encontrámos esta avaliação. Use o link que recebeu por email.",
      gateway: "O serviço de pagamentos não respondeu. Tente novamente dentro de instantes.",
      declined: "O pagamento não foi autorizado. Pode tentar de novo ou usar outro método.",
    },
  },
  en: {
    eyebrow: "FULL REPORT",
    heading: "Unlock the complete report",
    lead: "The full report delivers the analysis with no locked sections: market multiples and discounted cash flow valuation, sensitivity analyses and a concrete market-readiness plan.",
    priceNote: "One-off payment · VAT included",
    methods: {
      card: "Card",
      cardNote: "Visa, Mastercard, Apple Pay and Google Pay",
    },
    invoiceToggle: "I would like an invoice with tax details",
    invoiceNote: "Without these details, the invoice is issued to a final consumer.",
    nifLabel: "Tax number",
    fiscalNameLabel: "Name or company name",
    addressLabel: "Billing address",
    submit: "Pay €299",
    waitingTitle: "Confirming your payment",
    waitingText: "We are confirming your payment with Stripe. This only takes a few seconds.",
    redirectText: "Taking you to the secure payment page…",
    paidTitle: "Payment confirmed",
    paidText: "The full report is available and has also been sent to your email.",
    paidPendingText:
      "Your payment has been successfully confirmed. Our team is consolidating the financial projections, the sensitivity analysis and the market-readiness plan. You will receive the full report by email as soon as possible.",
    paidPendingInvoice: "The invoice will be sent to your email within 3 business days.",
    openReport: "Open the full report",
    summary: {
      brand: "LEALIA ADVISORY · BUSINESS VALUATION",
      product: "Full valuation report",
      reference: "Linked valuation",
      secure: "Encrypted payment processed by Stripe",
      confidential: "Professional secrecy and strict confidentiality",
      support: "Questions? geral@lealiaap.com",
      invoiceInfo:
        "The invoice will be sent to the email provided within 3 business days at most. If any VAT exemption applies to you, contact us directly so we can review it and apply it to the amount paid.",
      paymentTitle: "Payment",
      cta: "Continue to secure payment · €299",
    },
    terms: "By paying, you accept the Terms and Conditions and the Privacy Policy.",
    errors: {
      generic: "We could not complete the payment. Please try again shortly.",
      missingRef: "The valuation reference is missing. Please use the link we emailed you.",
      notFound: "We could not find this valuation. Please use the link we emailed you.",
      gateway: "The payment service did not respond. Please try again shortly.",
      declined: "The payment was not authorised. You can try again or use another method.",
    },
  },
  es: {
    eyebrow: "INFORME COMPLETO",
    heading: "Desbloquee el informe completo",
    lead: "El informe completo entrega el análisis sin secciones bloqueadas, con valoración por múltiplos y por flujos de caja descontados, análisis de sensibilidad y un plan concreto de preparación para el mercado.",
    priceNote: "Pago único · IVA incluido",
    methods: {
      card: "Tarjeta",
      cardNote: "Visa, Mastercard, Apple Pay y Google Pay",
    },
    invoiceToggle: "Deseo factura con datos fiscales",
    invoiceNote: "Sin estos datos, la factura se emite como consumidor final.",
    nifLabel: "NIF",
    fiscalNameLabel: "Nombre o razón social",
    addressLabel: "Dirección de facturación",
    submit: "Pagar 299 €",
    waitingTitle: "Confirmando el pago",
    waitingText: "Estamos confirmando el pago con Stripe. Solo tarda unos segundos.",
    redirectText: "Redirigiendo al pago seguro…",
    paidTitle: "Pago confirmado",
    paidText: "El informe completo está disponible y también se ha enviado a su email.",
    paidPendingText:
      "El pago se ha confirmado correctamente. Nuestro equipo está consolidando las proyecciones financieras, el análisis de sensibilidades y el plan de preparación para el mercado. Recibirá el informe completo en su correo electrónico lo antes posible.",
    paidPendingInvoice: "La factura se enviará a su correo electrónico en un plazo máximo de 3 días hábiles.",
    openReport: "Abrir el informe completo",
    summary: {
      brand: "LEALIA ADVISORY · VALORACIÓN DE EMPRESAS",
      product: "Informe completo de valoración",
      reference: "Valoración asociada",
      secure: "Pago cifrado y procesado por Stripe",
      confidential: "Secreto profesional y confidencialidad estricta",
      support: "¿Dudas? geral@lealiaap.com",
      invoiceInfo:
        "La factura se enviará al correo electrónico indicado en un plazo máximo de 3 días hábiles. Si le corresponde alguna exención de IVA, contáctenos directamente para analizarla y aplicarla al importe pagado.",
      paymentTitle: "Pago",
      cta: "Continuar al pago seguro · 299 €",
    },
    terms: "Al pagar, acepta los Términos y Condiciones y la Política de Privacidad.",
    errors: {
      generic: "No ha sido posible completar el pago. Inténtelo de nuevo en unos instantes.",
      missingRef: "Falta la referencia de la valoración. Utilice el enlace que recibió por email.",
      notFound: "No hemos encontrado esta valoración. Utilice el enlace que recibió por email.",
      gateway: "El servicio de pagos no ha respondido. Inténtelo de nuevo en unos instantes.",
      declined: "El pago no fue autorizado. Puede intentarlo de nuevo o usar otro método.",
    },
  },
};
