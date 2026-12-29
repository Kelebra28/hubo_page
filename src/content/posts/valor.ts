import cover from "@/assets/polanco.jpg";
import type { Post } from "./types";

export const valuePost: Post = {
  slug: "opinion-de-valor-o-avaluo",
  category: "Precio",
  title: "Opinión de valor o avalúo: cuál necesitas para vender",
  metaTitle: "Opinión de valor o avalúo: diferencias | Hugo Basurto",
  excerpt: "No son lo mismo. Una te ayuda a poner precio y el otro es un dictamen formal para créditos, impuestos o juicios.",
  description: "Diferencias entre una opinión de valor y un avalúo inmobiliario: quién los hace, para qué sirven y cuál necesitas para vender tu casa, terreno o local.",
  published: "2026-12-29",
  modified: "2026-12-29",
  cover,
  coverAlt: "Edificios modernos en la ciudad, imagen ilustrativa",
  ogImage: "/og/inicio.jpg",
  intro: [
    "Si quieres saber en cuánto ofrecer tu propiedad, normalmente te basta una opinión de valor. Si necesitas un documento formal para un crédito, una escritura o un juicio, lo que te van a pedir es un avalúo.",
    "Se confunden mucho porque los dos hablan del valor de un inmueble, pero los hace gente distinta y sirven para cosas distintas.",
  ],
  sections: [
    {
      title: "Qué es una opinión de valor",
      paragraphs: [
        "Es una estimación comercial que prepara un asesor inmobiliario a partir de propiedades parecidas, la demanda de la zona y las condiciones del inmueble. Sirve para decidir un precio de salida y una estrategia de venta.",
        "No es un dictamen oficial. Un banco no la acepta para otorgar un crédito y no sustituye al avalúo que pueda pedir la notaría.",
      ],
    },
    {
      title: "Qué es un avalúo",
      paragraphs: [
        "Es un dictamen técnico elaborado por un perito valuador o una unidad de valuación, con una metodología y un formato definidos. Quien lo firma responde por él.",
        "Hay avalúos con distintos fines: para crédito hipotecario, para efectos fiscales, para un juicio o para una empresa. Antes de pagar uno, pregunta a quien te lo pide qué tipo necesita y quién puede hacerlo. Un avalúo hecho para un fin puede no servir para otro.",
      ],
    },
    {
      title: "Cuál necesitas según tu caso",
      items: [
        { title: "Quieres poner tu casa en venta:", text: "opinión de valor." },
        { title: "Quieres saber si una oferta es razonable:", text: "opinión de valor." },
        { title: "El comprador usará crédito:", text: "avalúo, solicitado conforme a las reglas de la institución que presta." },
        { title: "Vas a escriturar:", text: "pregunta a la notaría si requiere avalúo y de qué tipo." },
        { title: "Hay una herencia, un divorcio o un juicio:", text: "lo más probable es que necesites un avalúo formal. Consúltalo con tu abogado o notaría." },
      ],
    },
    {
      title: "Por qué el valor y el precio no siempre coinciden",
      paragraphs: [
        "El avalúo de un crédito puede salir por debajo del precio que acordaste con el comprador. Como el banco suele prestar con base en su propio avalúo, el comprador tendría que cubrir la diferencia o habría que renegociar.",
        "Por eso conviene fijar el precio con comparables reales. Un precio muy alto aleja compradores y puede atorar el crédito; uno muy bajo te hace perder dinero.",
      ],
    },
    {
      title: "Cómo preparo una opinión de valor",
      items: [
        { title: "Reviso el inmueble.", text: "Ubicación, superficie de terreno y construcción, antigüedad, conservación, distribución, acabados y situación documental." },
        { title: "Comparo con el mercado.", text: "Propiedades similares en venta y renta, y operaciones comparables de la zona. Si el inmueble lo amerita, también uso capitalización de rentas y costo de construcción." },
        { title: "Te presento tres escenarios.", text: "Un precio conservador, uno comercial y uno optimista, para que decidas según tu prisa y tus objetivos." },
      ],
      link: { label: "Pide tu opinión de valor", href: "/cuanto-vale-mi-propiedad/" },
    },
    {
      title: "Qué tener a la mano",
      paragraphs: ["Con estos datos la opinión de valor es más precisa:"],
      items: [
        { text: "Colonia y tipo de inmueble." },
        { text: "Metros de terreno y de construcción, según la escritura o la boleta predial." },
        { text: "Año aproximado de construcción y remodelaciones importantes." },
        { text: "Recámaras, baños, estacionamientos y nivel, si es departamento." },
        { text: "Fotografías recientes y cualquier detalle que haya que reparar." },
      ],
      link: { label: "Documentos que necesitas para vender", href: "/blog/documentos-para-vender-casa/" },
    },
  ],
  faqs: [
    { question: "¿Las calculadoras en línea sirven para poner precio?", answer: "Sirven como primera referencia. Muchas se basan en precios anunciados y no conocen el estado, la orientación, los acabados ni la situación legal de tu propiedad, que pueden cambiar bastante el resultado." },
    { question: "¿El valor catastral es el precio de mi casa?", answer: "No. El valor catastral lo usa la autoridad para calcular contribuciones como el predial y puede ser muy diferente del valor de mercado." },
    { question: "¿Cada cuánto conviene actualizar una opinión de valor?", answer: "Cuando pasan varios meses, cambia la oferta de tu zona o haces una remodelación. Si tu propiedad lleva tiempo anunciada sin interesados, también es buen momento para revisarla." },
  ],
  cta: {
    title: "¿Cuánto vale tu propiedad hoy?",
    text: "Cuéntame qué inmueble tienes y en qué zona está, y revisamos el precio con propiedades comparables.",
    whatsappMessage: "Hola Hugo, leí tu artículo sobre opinión de valor y quiero saber cuánto vale mi propiedad",
  },
  landings: ["vender-propiedad", "vender-local-comercial", "vender-bodega-nave-industrial"],
};
