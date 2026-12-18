import type { Faq, Item, ContactChoice } from "./types";

export const faqs: Faq[] = [
  {
    "question": "¿Esta oportunidad es solo para asesores con experiencia?",
    "answer": "No necesariamente. Puede ser valiosa tanto para perfiles con experiencia como para personas que quieren entrar al sector con mejor estructura y acompañamiento."
  },
  {
    "question": "¿Hablaría directamente con Hugo Basurto?",
    "answer": "Sí. El contacto de esta página está pensado para que la conversación sea directa con Hugo."
  },
  {
    "question": "¿Esto significa trabajar dentro de eXp Realty México?",
    "answer": "Sí. La propuesta es integrarte al equipo de Hugo Basurto dentro del ecosistema y respaldo de eXp Realty México."
  },
  {
    "question": "¿Es solo para Ciudad de México?",
    "answer": "El enfoque principal está en CDMX, pero dependiendo del perfil y la conversación, puede haber apertura a otros contextos."
  }
];

export const services: Item[] = [
  {
    "title": "Asesores que ya venden",
    "text": "Pero sienten que todavía operan sin suficiente estructura, acompañamiento o visión de largo plazo."
  },
  {
    "title": "Personas que quieren entrar al sector",
    "text": "Y prefieren hacerlo con una ruta más clara, más seria y mejor respaldada desde el inicio."
  },
  {
    "title": "Perfiles comerciales",
    "text": "Que entienden el valor de las relaciones, la negociación y la construcción de confianza."
  },
  {
    "title": "Inmobiliarias o equipos",
    "text": "Que quieren evolucionar su manera de operar con una visión más flexible y rentable."
  }
];

export const proof: Item[] = [
  {
    "title": "Método",
    "text": "Producción con mayor orden y menos prueba-error."
  },
  {
    "title": "Soporte",
    "text": "Más tranquilidad en lo legal, documental y operativo."
  },
  {
    "title": "Visión",
    "text": "Pensar como profesional y no solo como comisionista."
  },
  {
    "title": "Marca",
    "text": "Construcción de posicionamiento personal más sólido."
  },
  {
    "title": "Escalabilidad",
    "text": "Una estructura más sana para crecer con el tiempo."
  },
  {
    "title": "Respaldo",
    "text": "Un ecosistema moderno dentro de eXp Realty México."
  }
];

export const concerns: string[] = [
  "Trato directo con Hugo Basurto",
  "Acompañamiento más cercano",
  "Enfoque profesional y patrimonial",
  "Más estructura operativa",
  "Menos improvisación y más visión"
];

export const contactChoices: ContactChoice[] = [
  { title: "Unirme al equipo", text: "Quiero dar el siguiente paso", icon: "team", hint: "Ej. llevo 3 años como asesor en CDMX y quiero crecer" },
  { title: "Conocer eXp Realty", text: "Modelo, comisiones y respaldo", icon: "info", hint: "Ej. quiero entender cómo funcionan las comisiones" },
  { title: "Ya soy asesor", text: "Tengo cartera y experiencia", icon: "sell", hint: "Ej. cierro 6 operaciones al año en Edomex" },
  { title: "Estoy empezando", text: "Quiero entrar al sector", icon: "start", hint: "Ej. vengo de ventas y quiero empezar en bienes raíces" },
];

