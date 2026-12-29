import cover from "@/assets/vender.jpg";
import type { Post } from "./types";

export const documentsPost: Post = {
  slug: "documentos-para-vender-casa",
  category: "Vender",
  title: "¿Qué documentos necesitas para vender tu casa?",
  metaTitle: "Documentos para vender una casa en CDMX y Edomex | Hugo Basurto",
  excerpt: "La lista de papeles para vender casa o departamento en CDMX y Estado de México, y qué hacer si te falta alguno.",
  description: "Lista de documentos para vender tu casa o departamento en CDMX y Estado de México: escritura, predial, agua, gravámenes y casos con hipoteca o herencia.",
  published: "2026-12-29",
  modified: "2026-12-29",
  cover,
  coverAlt: "Sala amplia con ventanales, imagen ilustrativa",
  ogImage: "/og/vender-propiedad.jpg",
  intro: [
    "Para vender una casa normalmente necesitas la escritura inscrita en el Registro Público de la Propiedad, tu identificación oficial, las boletas de predial y agua al corriente y un certificado de libertad de gravamen. Según tu caso, la notaría puede pedir algunos papeles más.",
    "Lo ideal es reunirlos antes de anunciar la propiedad. Si algo falta o tiene un error, tienes tiempo de corregirlo sin un comprador esperando.",
  ],
  sections: [
    {
      title: "Documentos de la propiedad",
      items: [
        { title: "Escritura inscrita.", text: "Acredita quién es el dueño. Revisa que tenga los datos de inscripción en el registro público y que la superficie y las colindancias coincidan con la realidad." },
        { title: "Boleta predial.", text: "Debe estar al corriente. Ten a la mano también los comprobantes de años anteriores, porque pueden pedirlos." },
        { title: "Boleta de agua.", text: "Igual que el predial, sin adeudos. La notaría puede solicitar una constancia de no adeudo." },
        { title: "Certificado de libertad de gravamen.", text: "Informa si el inmueble tiene hipotecas, embargos u otras cargas inscritas. En CDMX se tramita ante el Registro Público de la Propiedad y en el Estado de México ante el Instituto de la Función Registral. La notaría suele pedir uno reciente para la firma." },
        { title: "Planos y permisos, si los tienes.", text: "Son útiles cuando hubo ampliaciones o la construcción no coincide con la escritura." },
      ],
    },
    {
      title: "Documentos del propietario",
      items: [
        { title: "Identificación oficial vigente.", text: "De todas las personas que aparecen como dueñas en la escritura." },
        { title: "CURP y RFC.", text: "La notaría los usa para la escritura y para los impuestos de la operación." },
        { title: "Acta de matrimonio, si aplica.", text: "El régimen matrimonial importa: en sociedad conyugal, tu pareja puede tener que firmar aunque no aparezca en la escritura." },
        { title: "Poder notarial, si alguien firma por ti.", text: "Debe permitir vender el inmueble. Pide a la notaría que lo revise antes de comprometerte con un comprador." },
        { title: "Comprobantes de que vives ahí.", text: "Tu credencial para votar, recibos de luz o teléfono fijo, o estados de cuenta con ese domicilio pueden servir para solicitar la exención del ISR." },
      ],
      link: { label: "Cuándo se paga ISR al vender una casa", href: "/blog/isr-por-venta-de-casa/" },
    },
    {
      title: "Casos que piden algo más",
      items: [
        { title: "Departamento o casa en condominio.", text: "Régimen de propiedad en condominio, reglamento y constancia de no adeudo de las cuotas de mantenimiento." },
        { title: "Casa con hipoteca.", text: "Se puede vender, pero hay que coordinar el pago y la cancelación con la institución. Pide tu saldo actualizado. Si ya terminaste de pagar, confirma que la cancelación esté inscrita en el registro." },
        { title: "Casa heredada.", text: "Primero hay que saber en qué etapa va la sucesión y quién tiene facultades para vender. Si hay varios herederos, todos deben estar de acuerdo para vender la propiedad completa." },
        { title: "Casa rentada.", text: "Ten listo el contrato de arrendamiento. El plazo, la renta y los derechos del inquilino influyen en la venta." },
        { title: "Terreno.", text: "Además de la escritura, conviene tener un plano y la información de uso de suelo. Si la tierra es ejidal o comunal, el proceso es distinto." },
      ],
    },
    {
      title: "¿Y si falta un documento?",
      paragraphs: [
        "No siempre significa que no puedas vender. Un testimonio perdido, un nombre mal escrito o una hipoteca pagada sin cancelar suelen tener un trámite para resolverse. Lo que cambia es el tiempo.",
        "Lo que no conviene es ocultarlo. Si el problema aparece cuando ya hay un comprador con anticipo, la operación se retrasa o se cae. Es mejor detectarlo al inicio y consultarlo con la notaría.",
      ],
    },
    {
      title: "Por dónde empezar",
      items: [
        { text: "Busca tu escritura y revisa que tu nombre, la dirección y la superficie estén correctos." },
        { text: "Ponte al corriente en predial, agua y mantenimiento." },
        { text: "Identifica si tu caso tiene hipoteca, herencia, copropietarios o inquilinos." },
        { text: "Consulta con una notaría qué impuestos y trámites aplican." },
        { text: "Pide una opinión de valor para definir el precio de salida." },
      ],
      link: { label: "Cómo es el proceso para vender tu propiedad", href: "/vender-propiedad/" },
    },
  ],
  faqs: [
    { question: "¿Puedo vender mi casa sin escritura?", answer: "Sin escritura inscrita a tu nombre es difícil hacer una compraventa ante notario, y muchos compradores, sobre todo con crédito, no podrán avanzar. Primero hay que revisar qué documento tienes y cuál es la vía para regularizar la propiedad." },
    { question: "¿Puedo vender si debo predial o agua?", answer: "Puedes empezar el proceso, pero los adeudos deben quedar cubiertos para escriturar. Conviene pedir el monto exacto y acordar por escrito cómo y cuándo se pagará." },
    { question: "¿Quién elige la notaría?", answer: "Por costumbre la elige el comprador, porque paga los gastos de escrituración, aunque las partes pueden acordarlo. Si hay crédito, la institución puede tener sus propias reglas." },
  ],
  note: "Esta es una guía general. Cada notaría y cada inmueble puede requerir documentos distintos, así que confirma la lista de tu caso antes de firmar.",
  cta: {
    title: "¿No sabes si tus papeles están completos?",
    text: "Cuéntame qué documentos tienes y revisamos juntos qué falta antes de poner tu propiedad en venta.",
    whatsappMessage: "Hola Hugo, leí tu artículo sobre documentos y quiero vender mi propiedad",
  },
  landings: ["vender-propiedad", "vender-local-comercial", "asesor-inmobiliario-cdmx", "asesor-inmobiliario-estado-de-mexico"],
};
