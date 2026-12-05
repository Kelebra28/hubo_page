import { whatsappUrl } from "@/lib/whatsapp";

export const teamWhatsapp = "Hola Hugo, me interesa unirme a tu equipo";

export const teamCopy = {
  hero: {
    intro: {
      eyebrow: "Forma parte del equipo",
      title: "Únete al equipo de Hugo Basurto y crece con más estructura inmobiliaria.",
      text: "Si te interesa desarrollar tu carrera dentro del sector inmobiliario con un enfoque más profesional, más claro y mejor respaldado, esta puede ser una oportunidad para ti dentro de eXp Realty México.",
    },
    actions: [
      { label: "Hablar con Hugo", href: whatsappUrl(teamWhatsapp) },
      { label: "Conocer la oportunidad", href: "#porque-unirte" },
    ] as [{ label: string; href: string }, { label: string; href: string }],
    points: ["Respaldo profesional", "Estructura inmobiliaria", "Crecimiento con visión de largo plazo"],
    card: {
      eyebrow: "Oportunidad profesional",
      title: "Más que reclutamiento",
      text: "Esta página no está pensada para prometer dinero fácil. Está pensada para personas que buscan crecer con más método, mejor acompañamiento y una visión más sólida dentro del sector inmobiliario.",
    },
    stats: [
      { title: "1 a 1", text: "Contacto directo con Hugo" },
      { title: "eXp", text: "Respaldo de red global" },
      { title: "CDMX", text: "Enfoque local y profesional" },
    ],
  },
  why: {
    id: "porque-unirte",
    eyebrow: "¿Por qué unirte?",
    title: "No necesitas otra oficina. Necesitas estructura.",
    paragraphs: [
      "Muchos asesores no fracasan por falta de talento. Lo que les falta es estructura, guía y una forma más clara de operar.",
      "Aquí la intención no es que cambies de logo por emoción. La intención es que puedas construir una carrera más sólida, con respaldo profesional y mejor visión de crecimiento.",
      "Si estás cansado de improvisar, de aprender a prueba y error o de sentirte solo en operaciones complejas, vale la pena conversar.",
    ],
    photoAlt: "Hugo Basurto, liderazgo y acompañamiento inmobiliario",
    name: "Hugo Basurto",
    caption: "Liderazgo cercano y visión profesional",
  },
  brand: {
    eyebrow: "Marca y respaldo",
    title: "Un equipo con identidad propia y soporte global.",
    paragraphs: [
      "Al integrarte con Hugo Basurto, no solo te acercas a una marca personal bien definida, también accedes al ecosistema, respaldo y herramientas de eXp Realty México.",
      "La diferencia no está solo en la empresa. La diferencia está en cómo operas dentro de ella, con quién te acompañas y qué visión construyes.",
    ],
    brandText: "Una identidad cercana, profesional y orientada a construir relaciones de confianza dentro del sector.",
    brokerText: "Respaldo de una red global moderna que aporta estructura, tecnología y colaboración inmobiliaria.",
  },
  profiles: {
    eyebrow: "¿Para quién es esta oportunidad?",
    title: "Perfiles que pueden encajar bien en esta propuesta.",
    text: "No se trata de hablarle a todo el mundo. Se trata de encontrar personas que realmente quieran crecer con más claridad y menos improvisación.",
  },
  proof: {
    eyebrow: "Lo que puedes encontrar aquí",
    title: "Más claridad, menos improvisación.",
    text: "El valor no está en frases motivacionales. Está en una estructura mejor pensada para crecer con seriedad.",
  },
  difference: { eyebrow: "Lo que diferencia esta propuesta", title: "No es solo “unirte a una red”. Es cómo vas a operar dentro de ella." },
  backing: {
    eyebrow: "Respaldo de eXp Realty México",
    title: "Una plataforma global. Una conversación directa con Hugo.",
    text: "eXp Realty aporta la estructura, la tecnología y la red. Hugo aporta la cercanía, el criterio, la experiencia y el acompañamiento para ayudarte a integrarte con mayor claridad.",
    badgeText: "La diferencia no está solo en pertenecer a una empresa reconocida, sino en tener una guía más humana y profesional durante el proceso.",
  },
  faq: { eyebrow: "Preguntas frecuentes", title: "Lo que normalmente querrías saber antes de escribir." },
  contact: {
    eyebrow: "Contacto directo",
    title: "Habla con Hugo si quieres explorar esta oportunidad.",
    text: "Si te interesa conocer más sobre cómo integrarte a su equipo y crecer dentro de eXp Realty México, este es el punto de contacto directo.",
  },
};
