import cover from "@/assets/rentar.jpg";
import type { Post } from "./types";

export const rentLawSources = [
  { label: "Gaceta Oficial de la Ciudad de México, No. 2014, 21 de diciembre de 2026: texto completo de la ley", href: "https://data.consejeria.cdmx.gob.mx/portal_old/uploads/gacetas/e446a55fae189bdac87293c8d565ffcf.pdf" },
];

export const rentLawPost: Post = {
  slug: "ley-de-rentas-justas-cdmx-propietarios",
  category: "Rentar",
  title: "Ley de Rentas Justas en CDMX: qué cambia si eres propietario",
  metaTitle: "Ley de Rentas Justas CDMX: guía para propietarios | Hugo Basurto",
  excerpt: "Qué podrás cobrar, qué debes registrar y qué derechos conservas si rentas tu casa o departamento en la ciudad.",
  description: "Qué cambia para propietarios con la Ley de Rentas Justas de CDMX: aumentos, depósito, registro de contratos, multas y cómo prepararte antes de junio de 2027.",
  published: "2026-12-29",
  modified: "2026-12-29",
  cover,
  coverAlt: "Terraza de un departamento con vista a la ciudad, imagen ilustrativa",
  ogImage: "/og/rentar-propiedad.jpg",
  intro: [
    "Si rentas tu casa o departamento en la Ciudad de México, puedes seguir haciéndolo. La Ley de Rentas Justas no congela las rentas ni te quita tu propiedad: pone límites a los aumentos y pide más orden en los contratos.",
    "Se publicó en la Gaceta Oficial el 21 de diciembre de 2026 y entra en vigor el 19 de junio de 2027. Hay tiempo para prepararse, pero sí trae obligaciones nuevas que conviene conocer.",
  ],
  sections: [
    {
      title: "Lo que conservas como propietario",
      items: [
        { title: "Tu propiedad y tu derecho a cobrar.", text: "La ley reconoce expresamente el respeto a la propiedad privada y tu derecho a recibir la renta en la forma y el tiempo convenidos." },
        { title: "La reparación de daños.", text: "Puedes pedir una indemnización si el inquilino daña el inmueble o le da un uso distinto, y retener del depósito los adeudos que compruebes." },
        { title: "La vía legal para recuperar el inmueble.", text: "La terminación y la rescisión siguen las reglas del Código Civil. Se crea un gabinete de apoyo social para los desalojos, pero no interviene en las decisiones del juez ni en su ejecución." },
        { title: "El acuerdo sobre la renta inicial.", text: "La ley no fija un precio por zona o por metro cuadrado. Si la vivienda ya estuvo rentada, el nuevo contrato parte de la renta del contrato anterior." },
        { title: "Asesoría gratuita.", text: "La nueva Defensoría de las Relaciones Inquilinarias también dará orientación y mediación a los propietarios." },
      ],
    },
    {
      title: "Lo que cambia",
      items: [
        { title: "Aumentos.", text: "Uno al año y sin rebasar la inflación del año anterior reportada por el INEGI, aunque cambie el inquilino. El Código Civil de la ciudad ya limitaba los aumentos a la inflación; la novedad es que ahora también cuenta entre un inquilino y otro." },
        { title: "Mejoras.", text: "Si inviertes en obras al menos 4% del valor catastral, puedes pedir autorización para aumentar hasta dos puntos por encima de la inflación. Se concede una vez cada cuatro años." },
        { title: "Duración.", text: "Mínimo un año, con prórroga de hasta otro año si el inquilino la quiere y está al corriente." },
        { title: "Depósito y garantía.", text: "El depósito equivale a un mes de renta. Aparte puedes pedir una sola garantía, como una fianza o un responsable solidario." },
        { title: "Gastos que no podrás cobrar al inquilino.", text: "Intermediación, elaboración del contrato, consulta de historial crediticio y póliza jurídica." },
        { title: "Selección del inquilino.", text: "Solo podrás investigar lo relacionado con su solvencia económica y con su autorización expresa." },
      ],
    },
    {
      title: "El registro de contratos, el punto más importante",
      paragraphs: [
        "Habrá un Registro Digital de Contratos de Arrendamiento Habitacional. Tendrás que inscribir el contrato en los 30 días siguientes a su firma y entregar la constancia al inquilino. También se registran los cambios de renta, plazo o garantía.",
        "No lo dejes pasar: la ley dice que el pago de la renta es exigible a partir de que entregas esa constancia. No registrar a tiempo puede costarte una multa de uno a tres meses de renta.",
        "La información será confidencial y solo podrá darse a conocer por resolución judicial. La plataforma todavía no existe: el gobierno tiene hasta 90 días después de la entrada en vigor para ponerla a funcionar.",
      ],
    },
    {
      title: "Multas que conviene conocer",
      items: [
        { title: "Aumentar más de lo permitido:", text: "de 100 a 400 UMA, es decir, de 11,731 a 46,924 pesos con el valor de 2026. Además, el excedente no es válido y el inquilino puede pedir que se lo devuelvas." },
        { title: "No entregar un original del contrato:", text: "de 25 a 50 UMA, unos 2,933 a 5,866 pesos." },
        { title: "También hay multas para el inquilino:", text: "por usar la vivienda para otro fin o modificarla sin tu consentimiento." },
      ],
    },
    {
      title: "¿Y si ya tengo un contrato firmado?",
      paragraphs: [
        "Los contratos anteriores siguen en vigor con las cláusulas que pactaste. Lo que sí tendrás que hacer es inscribirlos dentro de los 30 días siguientes a que el registro empiece a funcionar.",
      ],
    },
    {
      title: "Posibles beneficios para propietarios",
      paragraphs: [
        "La ley permite que el gobierno otorgue beneficios a quienes firmen contratos de varios años o aumenten la oferta de vivienda en renta asequible. Todavía no se definen, así que no los incluyas en tus cuentas, pero vale la pena estar pendiente.",
      ],
    },
    {
      title: "Cómo prepararte desde ahora",
      items: [
        { text: "Pon por escrito cualquier acuerdo de renta que hoy sea verbal." },
        { text: "Guarda el contrato original, los recibos y los comprobantes de cada aumento." },
        { text: "Haz un inventario con fotografías del estado del inmueble, firmado por ambas partes." },
        { text: "Prepara un programa anual de mantenimiento: será una obligación." },
        { text: "Define con cuidado la renta inicial, porque será la base de los aumentos siguientes." },
        { text: "Pide a un abogado que actualice tu contrato antes de junio de 2027. Deberá incluir una leyenda de no discriminación." },
      ],
      link: { label: "Cómo te ayudo a rentar tu propiedad", href: "/rentar-propiedad/" },
    },
  ],
  faqs: [
    { question: "¿La ley aplica a locales, oficinas o bodegas?", answer: "No. Regula el arrendamiento de inmuebles destinados a vivienda. Los que tienen otro uso se rigen por su contrato y por las reglas que les correspondan." },
    { question: "¿Aplica en el Estado de México?", answer: "No. Es una ley de la Ciudad de México. En el Estado de México se aplican las reglas de esa entidad." },
    { question: "¿Qué pasa si el inquilino deja de pagar?", answer: "Conservas el derecho a reclamar el pago y a pedir la recuperación del inmueble por la vía judicial. Tener el contrato registrado y los pagos documentados será clave. Consulta tu caso con un abogado." },
    { question: "¿Todavía puedo contratar una póliza jurídica?", answer: "Lo que se prohíbe es cobrársela al inquilino. Si te interesa contar con ese respaldo, considera el costo como un gasto tuyo y confirma con la empresa cómo adaptará su servicio." },
  ],
  sources: rentLawSources,
  note: "Información al 29 de diciembre de 2026, con base en el texto publicado en la Gaceta Oficial. Falta el reglamento, que puede precisar varios puntos. Este artículo no sustituye la asesoría de un abogado.",
  cta: {
    title: "¿Rentas o quieres rentar en CDMX?",
    text: "Cuéntame qué propiedad tienes y revisamos la renta, los requisitos y los pasos para rentarla con orden.",
    whatsappMessage: "Hola Hugo, leí tu artículo sobre la Ley de Rentas Justas y quiero rentar mi propiedad",
  },
  landings: ["rentar-propiedad", "asesor-inmobiliario-cdmx"],
};
