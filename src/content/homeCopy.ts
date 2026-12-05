import { whatsappUrl } from "@/lib/whatsapp";
import cdmx from "@/assets/cdmx.jpg";
import polanco from "@/assets/polanco.jpg";
import condesa from "@/assets/consdesa.jpg";

export const homeCopy = {
  hero: {
    kicker: "Hugo Basurto · Asesor Inmobiliario en CDMX",
    title: "Asesoría inmobiliaria con visión, confianza y respaldo profesional.",
    text: "Venta y renta de departamentos, casas, terrenos y otras propiedades en Ciudad de México y zona metropolitana. Te acompaño con una estrategia clara, atención personalizada y un proceso más seguro de principio a fin.",
    primary: { label: "Ponerse en contacto", href: whatsappUrl("Hola Hugo, quiero ponerme en contacto") },
    secondary: { label: "Conocer a Hugo", href: "#sobre-hugo" },
  },
  about: {
    id: "sobre-hugo",
    eyebrow: "Sobre Hugo Basurto",
    title: "Te ayudo a vender o rentar con más confianza.",
    paragraphs: [
      "Soy Hugo Basurto, asesor inmobiliario especializado en propiedades residenciales, comerciales y otras operaciones patrimoniales en Ciudad de México.",
      "Mi trabajo consiste en acompañarte desde la valoración del inmueble hasta la negociación y la firma, con un enfoque claro, profesional y cercano.",
      "La meta no es solo mover una propiedad. La meta es ayudarte a tomar una buena decisión, cuidar tu patrimonio y llevar el proceso con mayor seguridad.",
    ],
    actions: [
      { label: "Valorar mi propiedad", href: whatsappUrl("Hola Hugo, quiero valorar mi propiedad") },
      { label: "Agendar llamada", href: "#contacto" },
    ],
    photoAlt: "Hugo Basurto, profesional inmobiliario",
    name: "Hugo Basurto",
    caption: "Profesional inmobiliario",
  },
  brand: {
    eyebrow: "Identidad y respaldo",
    title: "Marca personal con respaldo profesional.",
    paragraphs: [
      "Hugo Basurto Inmobiliaria representa una atención cercana, profesional y enfocada en el patrimonio de cada cliente. A esto se suma el respaldo de eXp Realty México, una red global que aporta estructura, tecnología y colaboración.",
      "En otras palabras: aquí tienes el trato directo de Hugo, con el soporte de una plataforma inmobiliaria reconocida a nivel internacional.",
    ],
    brandText: "Marca personal enfocada en confianza, patrimonio y asesoría inmobiliaria cercana.",
    brokerText: "Respaldo profesional, red global y estructura inmobiliaria moderna para operar con mayor solidez.",
  },
  gallery: [
    { src: cdmx, alt: "Arquitectura moderna en Ciudad de México" },
    { src: polanco, alt: "Zona urbana y propiedades premium en CDMX" },
    { src: condesa, alt: "Entorno urbano y zonas de alta plusvalía en CDMX" },
  ],
  services: {
    eyebrow: "Servicios",
    title: "Asesoría inmobiliaria con enfoque patrimonial",
    text: "El objetivo principal es ayudarte a resolver decisiones inmobiliarias importantes con más claridad, mejor estrategia y atención directa.",
  },
  zones: {
    eyebrow: "Zonas",
    title: "Dónde trabajo",
    text: "Venta, renta y compra en Ciudad de México y Estado de México.",
  },
  proof: {
    eyebrow: "Confianza y experiencia",
    title: "Una trayectoria que transmite seguridad.",
    text: "La confianza también se construye con experiencia, resultados y respaldo. Estos son algunos de los elementos que fortalecen la propuesta de valor de Hugo Basurto.",
  },
  proofNote: "Respaldo de una red global con alcance, estructura y herramientas para ofrecer una asesoría inmobiliaria más completa.",
  concerns: { eyebrow: "Confianza y claridad", title: "Menos incertidumbre. Más seguridad para decidir." },
  process: { eyebrow: "Proceso", title: "Cómo trabajamos una operación inmobiliaria" },
  backing: {
    eyebrow: "Respaldo profesional",
    title: "Hugo es tu asesor. eXp es el respaldo detrás.",
    text: "Hugo Basurto trabaja como asesor inmobiliario independiente respaldado por eXp Realty México. Eso significa que la atención es personal y directa, mientras que la marca aporta estructura, red, tecnología y alcance profesional.",
    badgeText: "El protagonismo del sitio es Hugo. eXp aparece como respaldo serio y profesional detrás de su operación.",
  },
  faq: { eyebrow: "Preguntas frecuentes", title: "Respuestas claras antes de empezar" },
  contact: {
    eyebrow: "Contacto directo",
    title: "Habla directamente con Hugo Basurto",
    text: "Si quieres vender una propiedad, rentar con más seguridad, comprar o invertir, este es el punto de contacto directo con Hugo.",
  },
};
