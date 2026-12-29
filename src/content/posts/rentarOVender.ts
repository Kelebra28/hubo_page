import cover from "@/assets/portada.jpg";
import { rentLawSources } from "./rentas";
import type { Post } from "./types";

export const rentOrSellPost: Post = {
  slug: "rentar-o-vender-propiedad-cdmx",
  category: "Decidir",
  title: "¿Rentar o vender tu propiedad en CDMX con la nueva ley de rentas?",
  metaTitle: "¿Rentar o vender tu casa en CDMX? Cómo decidir | Hugo Basurto",
  excerpt: "Cómo comparar los números de rentar y vender con calma, sin decidir por miedo a la nueva ley.",
  description: "¿Conviene rentar o vender tu casa o departamento en CDMX con la Ley de Rentas Justas? Cómo comparar números y qué revisar si ya tienes inquilino.",
  published: "2026-12-29",
  modified: "2026-12-29",
  cover,
  coverAlt: "Casa iluminada al anochecer, imagen ilustrativa",
  ogImage: "/og/inicio.jpg",
  intro: [
    "La nueva ley de rentas no obliga a nadie a vender ni hace imposible rentar. Si tu propiedad te deja un ingreso razonable y puedes administrarla con orden, rentar puede seguir teniendo sentido. Si necesitas el dinero o no quieres encargarte de ella, quizá convenga vender.",
    "La decisión depende de tus números y de tus planes, no de los titulares. Esta guía te ayuda a compararlos.",
  ],
  sections: [
    {
      title: "Qué tomar en cuenta de la ley",
      paragraphs: [
        "Entra en vigor el 19 de junio de 2027 y se enfoca en la vivienda en la Ciudad de México. Para decidir, estos son los puntos que más pesan:",
      ],
      items: [
        { text: "La renta podrá subir una vez al año, como máximo lo que haya subido la inflación, aunque cambie el inquilino." },
        { text: "Si hoy rentas muy por debajo del mercado, no podrás ponerte al día de golpe con un nuevo inquilino." },
        { text: "El contrato durará al menos un año y el inquilino al corriente podrá prorrogarlo hasta otro año. Si piensas vender o usar la casa pronto, considéralo." },
        { text: "Tendrás que registrar el contrato y absorber gastos como la póliza jurídica o la intermediación." },
      ],
      link: { label: "Lee la guía completa de la ley para propietarios", href: "/blog/ley-de-rentas-justas-cdmx-propietarios/" },
    },
    {
      title: "Haz las cuentas de rentar",
      paragraphs: [
        "Suma las rentas de un año y resta predial, mantenimiento, reparaciones, seguros, impuestos, administración y al menos un mes sin inquilino. Divide el resultado entre lo que vale hoy tu propiedad.",
        "Por ejemplo, con una renta de 15,000 pesos al mes recibes 180,000 al año. Si los gastos y un mes vacío suman 45,000, te quedan 135,000. En una propiedad de 3,000,000 de pesos, eso equivale a 4.5% anual, sin contar que el inmueble suba o baje de valor. Las cifras son solo un ejemplo.",
      ],
    },
    {
      title: "Haz las cuentas de vender",
      paragraphs: [
        "Parte de un precio realista, no del que te gustaría. Resta el posible ISR, la comisión, la cancelación de hipoteca si la hay y los arreglos necesarios. Lo que queda es el dinero con el que de verdad contarías.",
        "Luego pregúntate qué harías con él: pagar deudas, comprar otra propiedad, repartir una herencia o invertirlo. Vender sin un plan para ese dinero también tiene un costo.",
      ],
      link: { label: "Cuándo se paga ISR al vender una casa", href: "/blog/isr-por-venta-de-casa/" },
    },
    {
      title: "Puede convenirte rentar si…",
      items: [
        { text: "No necesitas el dinero de la venta en los próximos años." },
        { text: "La renta cubre los gastos y te deja un ingreso que te parece justo." },
        { text: "Quieres conservar la propiedad para ti o para tu familia." },
        { text: "Tienes tiempo de administrarla o alguien de confianza que lo haga." },
      ],
    },
    {
      title: "Puede convenirte vender si…",
      items: [
        { text: "Necesitas liquidez o quieres cambiarte a otra propiedad." },
        { text: "El inmueble requiere reparaciones que no quieres pagar." },
        { text: "Hay varios dueños y es difícil ponerse de acuerdo para administrarlo." },
        { text: "La renta que puedes cobrar es muy baja frente al valor de la propiedad." },
      ],
    },
    {
      title: "¿Se puede vender una propiedad rentada?",
      paragraphs: [
        "Sí. Por lo general el contrato continúa con el nuevo dueño, así que hay que informarlo desde el inicio. Para algunos compradores un buen inquilino es una ventaja; quien quiere mudarse ahí necesitará saber cuándo se desocupa.",
        "En vivienda, el inquilino puede tener preferencia para comprar en las mismas condiciones. Antes de aceptar una oferta, pide a la notaría que revise si aplica y cómo se le debe avisar por escrito.",
      ],
      link: { label: "Cómo es el proceso para vender tu propiedad", href: "/vender-propiedad/" },
    },
  ],
  faqs: [
    { question: "¿Tengo que vender antes de que entre en vigor la ley?", answer: "No. La ley no obliga a vender ni pone una fecha límite. Vender con prisa puede hacerte aceptar un precio menor. Compara primero tus números." },
    { question: "¿Los precios de venta van a bajar por esta ley?", answer: "Nadie puede asegurarlo. El precio depende de la zona, la demanda, el crédito disponible y el estado de cada inmueble. Lo más útil es revisar propiedades comparables a la tuya." },
    { question: "¿Puedo poner mi propiedad en venta y en renta al mismo tiempo?", answer: "Sí, mientras no te comprometas con las dos. Ten claro que si firmas un contrato de renta, su duración y la posible prórroga influirán en una venta posterior." },
  ],
  sources: rentLawSources,
  note: "Información al 29 de diciembre de 2026. Falta el reglamento de la ley. Este artículo es informativo y no sustituye la asesoría legal, fiscal o financiera para tu caso.",
  cta: {
    title: "¿Rentar o vender? Lo vemos con números",
    text: "Te doy una opinión de valor y una referencia de renta para que compares las dos opciones sin presión.",
    whatsappMessage: "Hola Hugo, tengo una propiedad en CDMX y no sé si rentarla o venderla",
  },
  landings: ["rentar-propiedad", "vender-propiedad", "asesor-inmobiliario-cdmx"],
};
