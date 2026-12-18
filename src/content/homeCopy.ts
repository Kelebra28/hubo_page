import { whatsappUrl } from "@/lib/whatsapp";
import { valuationCopy, valuationPath } from "./valuation";

const sellMessage = "Hola Hugo, quiero vender mi propiedad";

export const homeCopy = {
  whatsappMessage: sellMessage,
  hero: {
    kicker: "Hugo Basurto · Raíces Hogar Feliz",
    title: "Vende tu propiedad en CDMX y Estado de México",
    text: "Casas, departamentos, terrenos, locales comerciales, bodegas y naves industriales. Precio con opinión de valor, compradores filtrados y acompañamiento directo de Hugo hasta la firma de escrituras.",
    primary: { label: valuationCopy.label, href: valuationPath },
    secondary: { label: "Hablar con Hugo", href: whatsappUrl(sellMessage) },
  },
  types: {
    eyebrow: "Qué quieres vender",
    title: "Cada inmueble se vende distinto.",
    text: "Elige el tuyo y conoce cómo se prepara su venta.",
  },
  typesAction: { label: "Calcular cuánto vale mi propiedad", href: valuationPath },
  about: {
    id: "sobre-hugo",
    eyebrow: "Sobre Hugo Basurto",
    title: "Sabe cómo se vende una propiedad porque sabe cómo se construye.",
    paragraphs: [
      "Soy Hugo Basurto, asesor inmobiliario en Ciudad de México y Estado de México. Tengo más de 10 años en el sector inmobiliario y más de 30 de trayectoria en ingeniería civil, construcción y dirección de proyectos.",
      "Por eso reviso cada propiedad desde lo comercial, lo técnico, lo financiero y lo documental, y te acompaño desde la valoración hasta la firma de escrituras.",
      "La meta no es solo mover una propiedad: es ayudarte a tomar una buena decisión y cuidar tu patrimonio.",
    ],
    actions: [
      { label: "Valorar mi propiedad", href: valuationPath },
      { label: "Escribir a Hugo", href: whatsappUrl(sellMessage) },
    ],
    photoAlt: "Hugo Basurto, asesor inmobiliario",
    name: "Hugo Basurto",
    caption: "Asesor inmobiliario · eXp Realty México",
  },
  process: {
    eyebrow: "Cómo vendemos",
    title: "De la primera llamada a la firma de escrituras.",
    text: "Un mismo responsable en cada paso, de principio a fin.",
  },
  paths: {
    title: "¿Qué quieres hacer con tu propiedad?",
    items: [
      { title: "Vender", text: "Valor, promoción y cierre", slug: "vender-propiedad" },
      { title: "Rentar", text: "Inquilino revisado, contrato claro", slug: "rentar-propiedad" },
      { title: "Comprar", text: "Presupuesto, visitas y revisión", slug: "comprar-propiedad" },
      { title: "Terrenos", text: "Uso de suelo y documentos", slug: "venta-de-terrenos" },
    ],
  },
  services: {
    eyebrow: "También te ayudo",
    title: "Rentar, encontrar propiedad o crecer como asesor",
    text: "Si no vas a vender, también puedo acompañarte.",
  },
  team: {
    title: "Asesores: únete al equipo",
    text: "Para asesores inmobiliarios productivos que quieren aumentar sus ganancias y disminuir sus costos.",
    href: "/unete-equipo/",
  },
  zones: {
    eyebrow: "Zonas",
    title: "Dónde trabajo",
    text: "Venta, renta y compra en Ciudad de México y Estado de México.",
  },
  proof: {
    eyebrow: "Confianza y experiencia",
    title: "Una trayectoria que transmite seguridad.",
    text: "La confianza también se construye con experiencia, resultados y respaldo.",
  },
  proofNote: "Respaldo de una red global con alcance, estructura y herramientas para ofrecer una asesoría inmobiliaria más completa.",
  concerns: { eyebrow: "Lo que preocupa al vender", title: "Menos incertidumbre. Más seguridad para decidir." },
  backing: {
    eyebrow: "Respaldo profesional",
    title: "Hugo es tu asesor. eXp es el respaldo detrás.",
    text: "Hugo Basurto trabaja como asesor inmobiliario independiente respaldado por eXp Realty México. La atención es personal y directa, y la marca aporta estructura, red, tecnología y alcance profesional.",
    badgeText: "Tratas siempre con Hugo. La red, la tecnología y la estructura de eXp trabajan detrás de cada operación.",
  },
  faq: { eyebrow: "Preguntas frecuentes", title: "Respuestas claras antes de empezar" },
  contact: {
    eyebrow: "Contacto directo",
    title: "Cuéntale a Hugo qué quieres hacer.",
    text: "Elige una opción y deja tus datos: se abrirá WhatsApp con tu mensaje listo y tú decides cuándo enviarlo.",
  },
};
