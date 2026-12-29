import cover from "@/assets/consdesa.jpg";
import type { Post } from "./types";

export const taxPost: Post = {
  slug: "isr-por-venta-de-casa",
  category: "Impuestos",
  title: "ISR por venta de casa: cuándo se paga y cuándo estás exento",
  metaTitle: "ISR por venta de casa: cuándo se paga y exención | Hugo Basurto",
  excerpt: "Cómo funciona la exención de 700 mil UDIS para casa habitación, qué documentos la respaldan y qué gastos puedes deducir.",
  description: "Cuándo se paga ISR al vender una casa en México, cómo funciona la exención de 700 mil UDIS, qué comprobantes piden y qué gastos puedes deducir.",
  published: "2026-12-29",
  modified: "2026-12-29",
  cover,
  coverAlt: "Banqueta arbolada junto a edificios de departamentos, imagen ilustrativa",
  ogImage: "/og/inicio.jpg",
  intro: [
    "Al vender una casa en México puede causarse el Impuesto Sobre la Renta (ISR), que se calcula sobre la ganancia y no sobre el precio completo. Si vendes la casa donde vives, la ley exenta hasta 700,000 UDIS del precio de venta, siempre que cumplas las condiciones.",
    "Como referencia, en noviembre de 2026 esa cantidad equivalía a unos 6.25 millones de pesos. La UDI cambia todos los días, así que cuenta el valor de la fecha en que vendas.",
  ],
  sections: [
    {
      title: "Requisitos para no pagar ISR",
      paragraphs: ["El artículo 93, fracción XIX, de la Ley del ISR pide lo siguiente:"],
      items: [
        { title: "Que sea tu casa habitación.", text: "La exención no es para locales, bodegas, terrenos sin casa ni propiedades que tienes como inversión." },
        { title: "Que el precio no pase de 700,000 UDIS.", text: "Si lo supera, no pierdes la exención: solo se calcula impuesto por el excedente." },
        { title: "Que se formalice ante fedatario público.", text: "Es decir, con una escritura ante notaría." },
        { title: "Que no hayas usado la exención en los tres años anteriores.", text: "Lo manifiestas bajo protesta de decir verdad, y la notaría consulta al SAT si ya la habías aplicado." },
      ],
    },
    {
      title: "Cómo demostrar que vives ahí",
      paragraphs: [
        "Según el artículo 155 del Reglamento de la Ley del ISR, puedes acreditarlo con cualquiera de estos documentos, siempre que el domicilio coincida con el del inmueble:",
      ],
      items: [
        { text: "Credencial para votar expedida por el INE." },
        { text: "Comprobantes fiscales de pago de energía eléctrica o de telefonía fija." },
        { text: "Estados de cuenta de instituciones financieras, casas comerciales o tarjetas de crédito no bancarias." },
      ],
    },
    {
      title: "¿A nombre de quién deben estar?",
      paragraphs: [
        "A tu nombre, al de tu cónyuge o al de tus ascendientes o descendientes en línea recta: padres, abuelos, hijos o nietos.",
        "Un detalle que pocos conocen: si tu casa tiene mucho terreno, se considera parte de la casa habitación solo la superficie que no exceda tres veces el área cubierta por la construcción.",
      ],
    },
    {
      title: "Qué puedes deducir si te toca pagar",
      paragraphs: ["El impuesto se calcula sobre la ganancia: el precio de venta menos las deducciones que permite el artículo 121 de la ley. Las principales son:"],
      items: [
        { text: "Lo que te costó la propiedad, actualizado por inflación." },
        { text: "Construcciones, mejoras y ampliaciones. Los gastos de conservación o mantenimiento no cuentan." },
        { text: "Gastos notariales, impuestos y derechos de las escrituras de compra y de venta, además del avalúo." },
        { text: "Comisiones que hayas pagado al comprar o al vender el inmueble." },
      ],
    },
    {
      title: "Un ejemplo sencillo",
      paragraphs: [
        "Supongamos que vendes tu casa en 8,000,000 de pesos y que la exención equivale a 6,250,000. El excedente es de 1,750,000, que representa 21.875% del precio.",
        "Si tus deducciones suman 4,000,000, solo se toma esa misma proporción: 875,000 pesos. La ganancia gravada sería de 1,750,000 menos 875,000, es decir, 875,000 pesos. Sobre esa cantidad se calcula el impuesto, no sobre los 8 millones.",
        "Las cifras son solo ilustrativas. El impuesto final depende también de los años que tuviste la propiedad y de tus demás ingresos.",
      ],
    },
    {
      title: "Quién lo calcula y cuándo se paga",
      paragraphs: [
        "En una venta con escritura, la notaría calcula el pago provisional y lo entera al SAT dentro de los quince días siguientes a la firma. También existe un pago de 5% sobre la ganancia para la entidad donde está el inmueble, que se acredita contra el pago provisional federal.",
        "Pide un cálculo estimado antes de aceptar una oferta. Así sabes cuánto dinero te queda en realidad y puedes fijar tu precio con esa información.",
      ],
      link: { label: "Pide una opinión de valor de tu propiedad", href: "/cuanto-vale-mi-propiedad/" },
    },
  ],
  faqs: [
    { question: "¿El comprador también paga impuestos?", answer: "Sí. Por lo general, el comprador paga el impuesto por adquisición de inmuebles, los derechos de registro y los honorarios notariales. El ISR corresponde a quien vende." },
    { question: "¿Qué pasa si no guardé las facturas de las mejoras?", answer: "Sin comprobantes es difícil deducirlas. Para inmuebles, la ley reconoce un costo actualizado de por lo menos 10% del precio de venta, pero suele ser menor que el costo real, por eso conviene buscar tus documentos con tiempo." },
    { question: "¿Puedo aplicar la exención si vendo un terreno?", answer: "La exención es para casa habitación, así que un terreno sin construcción no entra en ese supuesto. Consulta con la notaría qué deducciones puedes aplicar." },
  ],
  sources: [
    { label: "Ley del Impuesto sobre la Renta, artículos 93, 120, 121, 126 y 127 (Cámara de Diputados)", href: "https://www.diputados.gob.mx/LeyesBiblio/pdf/LISR.pdf" },
    { label: "Reglamento de la Ley del ISR, artículos 154 y 155 (Cámara de Diputados)", href: "https://www.diputados.gob.mx/LeyesBiblio/regley/Reg_LISR_060516.pdf" },
  ],
  note: "Este artículo es informativo y no sustituye la asesoría de una notaría o de un contador. Las reglas pueden cambiar: confirma tu caso antes de firmar.",
  cta: {
    title: "¿Quieres saber cuánto te quedaría?",
    text: "Empezamos por el valor de tu propiedad. Con ese dato, la notaría puede estimar tus impuestos antes de que aceptes una oferta.",
    whatsappMessage: "Hola Hugo, leí tu artículo sobre el ISR y quiero vender mi casa",
  },
  landings: ["vender-propiedad"],
};
