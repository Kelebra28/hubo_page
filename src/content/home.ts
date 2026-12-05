import type { Faq, Item } from "./types";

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
    "answer": "Sí. El enfoque de esta página es que el contacto sea personal, claro y directo con Hugo Basurto, para ofrecer una atención más cercana y menos impersonal."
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

export const services: Item[] = [
  {
    "title": "Venta de propiedades",
    "text": "Te ayudo a definir el valor de tu inmueble, preparar la operación y conectar con compradores serios para vender con mejor estrategia.",
    "href": "/vender-propiedad/"
  },
  {
    "title": "Renta de inmuebles",
    "text": "Apoyo tanto a propietarios como a personas que buscan rentar con mejor filtrado, mayor orden y menor desgaste.",
    "href": "/rentar-propiedad/"
  },
  {
    "title": "Compra de propiedades",
    "text": "Si estás buscando una propiedad para vivir o invertir, te acompaño a evaluar opciones, revisar condiciones y negociar mejor.",
    "href": "/comprar-propiedad/"
  },
  {
    "title": "Inversión inmobiliaria",
    "text": "Reviso contigo el objetivo, perfil del inmueble y contexto de la operación para encontrar opciones más alineadas a tu visión patrimonial.",
    "href": "/venta-de-terrenos/"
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

export const formOptions: string[] = [
  "Quiero vender una propiedad",
  "Quiero rentar una propiedad",
  "Quiero comprar una propiedad",
  "Quiero invertir en bienes raíces",
  "Quiero hablar con Hugo"
];

export const processes: { tag: string; title: string; steps: string[] }[] = [
  {
    "tag": "Vender",
    "title": "Si quieres vender una propiedad",
    "steps": [
      "Entender el objetivo y el inmueble",
      "Definir valor comercial",
      "Preparar documentos",
      "Diseñar estrategia de salida",
      "Promoción y seguimiento",
      "Negociación y cierre"
    ]
  },
  {
    "tag": "Comprar / Rentar",
    "title": "Si buscas comprar o rentar",
    "steps": [
      "Definir necesidad y presupuesto",
      "Seleccionar opciones",
      "Coordinar visitas",
      "Revisar condiciones",
      "Negociar mejor",
      "Firmar con más claridad"
    ]
  }
];

