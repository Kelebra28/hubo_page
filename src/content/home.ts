import { landings } from "./landings";
import type { Faq, Item, ContactChoice } from "./types";

const sellerPage = landings.find(({ slug }) => slug === "vender-propiedad");

export const sellSteps: Item[] = sellerPage?.sections ?? [];

export const propertyTypes: Required<Item>[] = [
  { title: "Casa", text: "Ubicación, terreno, construcción y estado de conservación definen su valor.", href: "/vender-propiedad/" },
  { title: "Departamento", text: "Régimen de condominio, cuotas y amenidades presentados con claridad.", href: "/vender-propiedad/" },
  { title: "Terreno", text: "Régimen de propiedad, uso de suelo, medidas y servicios en orden.", href: "/venta-de-terrenos/" },
  { title: "Local comercial", text: "Uso de suelo, ubicación y flujo; rentado o desocupado.", href: "/vender-local-comercial/" },
  { title: "Bodega", text: "Ficha técnica, accesos y documentos listos para el comprador.", href: "/vender-bodega-nave-industrial/" },
  { title: "Nave industrial", text: "Altura, andenes, energía y ubicación en el corredor industrial.", href: "/vender-bodega-nave-industrial/" },
];

export const faqs: Faq[] = [
  {
    "question": "¿Hugo Basurto me puede ayudar a vender una propiedad en CDMX?",
    "answer": "Sí. Hugo acompaña el proceso desde la valoración del inmueble, estrategia de precio, promoción, negociación y cierre, buscando que la operación se lleve con mayor claridad y seguridad."
  },
  {
    "question": "¿También ayuda a personas que quieren comprar o rentar?",
    "answer": "Sí. Hugo apoya a personas, familias e inversionistas que buscan comprar o rentar con mejor filtro, más claridad en el proceso y un acompañamiento más profesional."
  },
  {
    "question": "¿Puedo recibir asesoría si quiero invertir en bienes raíces?",
    "answer": "Sí. Se revisa tu presupuesto, objetivo, perfil de riesgo y horizonte de inversión para encontrar opciones más alineadas a tu visión patrimonial."
  },
  {
    "question": "¿La atención es directa con Hugo?",
    "answer": "Sí. Hablas con Hugo Basurto desde el primer mensaje y es quien da seguimiento a tu operación."
  },
  {
    "question": "¿Hugo Basurto trabaja solo en Ciudad de México?",
    "answer": "Aunque su base principal está en Ciudad de México, Hugo puede apoyar operaciones, conexiones y oportunidades inmobiliarias en otras zonas del país gracias a su red de trabajo y al respaldo de eXp Realty México."
  },
  {
    "question": "¿Puede ayudarme si mi propiedad está fuera de CDMX?",
    "answer": "Sí. Dependiendo del tipo de propiedad y la ubicación, Hugo puede orientarte directamente o apoyarse en la red profesional de eXp Realty para dar seguimiento a la operación con mayor alcance."
  },
  {
    "question": "¿Qué tipo de propiedades trabaja Hugo Basurto?",
    "answer": "Puede apoyar en propiedades residenciales, comerciales y otro tipo de operaciones patrimoniales, siempre buscando una estrategia adecuada según el perfil del inmueble y del cliente."
  },
  {
    "question": "¿Solo trabaja ventas o también rentas?",
    "answer": "Hugo puede apoyar tanto en venta como en renta de propiedades, así como en procesos de compra e inversión inmobiliaria."
  },
  {
    "question": "¿Me puede ayudar a saber cuánto vale mi propiedad?",
    "answer": "Sí. Parte del acompañamiento consiste en analizar el mercado, revisar referencias reales y ayudarte a entender mejor el valor comercial de tu inmueble para tomar decisiones más informadas."
  },
  {
    "question": "¿Qué diferencia a Hugo de una inmobiliaria tradicional?",
    "answer": "La diferencia está en la atención directa, el acompañamiento más cercano y el enfoque patrimonial de cada operación, con el respaldo profesional de eXp Realty México."
  },
  {
    "question": "¿Trabaja con eXp Realty México?",
    "answer": "Sí. Hugo Basurto trabaja como asesor inmobiliario independiente respaldado por eXp Realty México, lo que le permite combinar atención personal con estructura, herramientas y red profesional."
  },
  {
    "question": "¿Puedo contactarlo aunque todavía no esté seguro de vender o comprar?",
    "answer": "Sí. Muchas veces una buena conversación inicial ayuda a entender mejor el panorama antes de tomar una decisión. La idea es orientarte con mayor claridad desde el inicio."
  }
];

export const proof: Item[] = [
  {
    "title": "10+",
    "text": "Años de experiencia"
  },
  {
    "title": "250",
    "text": "Operaciones cerradas"
  },
  {
    "title": "Residencial",
    "text": "Comercial e industrial"
  },
  {
    "title": "27+",
    "text": "Países en red eXp"
  },
  {
    "title": "87,000+",
    "text": "Agentes a nivel global"
  },
  {
    "title": "360°",
    "text": "Asesoría integral"
  }
];

export const concerns: string[] = [
  "Miedo a vender por debajo del valor real",
  "Dudas sobre documentos, trámites y tiempos",
  "Clientes no calificados y tiempo perdido",
  "Negociaciones mal llevadas",
  "Riesgos por falta de estructura en la operación"
];

export const contactChoices: ContactChoice[] = [
  { title: "Vender mi propiedad", text: "Valor, promoción y cierre", icon: "sell", hint: "Ej. casa de 3 recámaras en Coyoacán, quiero vender este año" },
  { title: "Rentar mi propiedad", text: "Inquilino revisado, contrato claro", icon: "rent", hint: "Ej. departamento amueblado en la Narvarte" },
  { title: "Comprar o rentar", text: "Busco dónde vivir o invertir", icon: "buy", hint: "Ej. busco casa en Naucalpan, presupuesto de 4 millones" },
  { title: "Unirme al equipo", text: "Soy asesor inmobiliario", icon: "team", hint: "Ej. llevo 3 años como asesor en CDMX" },
];
