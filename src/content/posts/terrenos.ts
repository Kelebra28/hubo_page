import cover from "@/assets/inversion_terrenos_mexico.jpg";
import type { Post } from "./types";

export const landPost: Post = {
  slug: "inversiones-terrenos",
  category: "Inversión patrimonial",
  title: "Inversiones en terrenos: ventajas, riesgos y qué revisar antes de comprar",
  metaTitle: "Inversiones en terrenos: ventajas y riesgos | Hugo Basurto",
  excerpt: "Por qué un terreno puede ser una buena inversión, cuándo no lo es y qué revisar antes de dar un anticipo.",
  description: "¿Conviene invertir en terrenos en México? Ventajas, riesgos, costos y la lista de lo que debes revisar antes de comprar: escritura, uso de suelo y servicios.",
  published: "2026-04-22",
  modified: "2026-12-29",
  cover,
  coverAlt: "Inversión en terrenos en México",
  ogImage: "/og/inversiones-terrenos.jpg",
  intro: [
    "Invertir en un terreno puede ser una buena forma de construir patrimonio: cuesta poco mantenerlo, puedes darle distintos usos y su valor puede crecer si la zona se desarrolla. Pero la ganancia no está garantizada, y un terreno con problemas legales o sin servicios puede quedarse años sin venderse.",
    "Aquí te explico las ventajas, los riesgos y lo que conviene revisar antes de comprar.",
  ],
  sections: [
    {
      title: "Ventajas de invertir en terrenos",
      items: [
        { title: "Potencial de plusvalía.", text: "Nuevas vialidades, comercios, escuelas o servicios pueden aumentar el valor de una zona. Depende de que esos proyectos sucedan, no solo de que se anuncien." },
        { title: "Bajo mantenimiento.", text: "No hay construcción que reparar. Los gastos habituales son el predial, la limpieza y, en algunos casos, cuotas o vigilancia." },
        { title: "Flexibilidad.", text: "Puedes construir tu casa, desarrollar un proyecto, rentarlo o conservarlo para venderlo después, siempre dentro de lo que permita el uso de suelo." },
        { title: "Un bien tangible.", text: "Con la documentación en regla, es un patrimonio que puedes vender o heredar." },
      ],
    },
    {
      title: "Riesgos que debes considerar",
      items: [
        { title: "Puede tardar en venderse.", text: "Un terreno no es dinero disponible de inmediato. No inviertas lo que podrías necesitar pronto." },
        { title: "Normalmente no genera ingresos.", text: "Mientras no lo rentes o construyas, solo tendrás gastos." },
        { title: "Problemas de propiedad.", text: "Terrenos sin escritura, con varios dueños o en tierra ejidal pueden complicar la compra y la reventa." },
        { title: "Invasiones o linderos poco claros.", text: "Un predio sin cercar ni visitar es más vulnerable." },
        { title: "Promesas de rendimiento.", text: "Desconfía de quien te asegure un porcentaje de ganancia. Nadie puede garantizar cuánto subirá una zona." },
      ],
    },
    {
      title: "Qué revisar antes de comprar",
      items: [
        { title: "Escritura e inscripción.", text: "Que quien vende sea el propietario y que el inmueble esté inscrito en el registro público." },
        { title: "Libertad de gravamen.", text: "Que no tenga hipotecas, embargos u otras cargas." },
        { title: "Régimen de propiedad.", text: "La propiedad privada y la tierra ejidal o comunal siguen reglas distintas. Una cesión de derechos no equivale a una escritura." },
        { title: "Uso de suelo.", text: "Qué se puede construir y cuánto. En CDMX se consulta con el Certificado Único de Zonificación de Uso del Suelo; en el Estado de México, con el municipio." },
        { title: "Servicios y acceso.", text: "Agua, drenaje, electricidad y una entrada legalmente reconocida. Llevar servicios a un predio puede costar mucho." },
        { title: "Medidas reales.", text: "Que la superficie y las colindancias coincidan con la escritura y el plano." },
      ],
      link: { label: "Asesoría para comprar o vender terrenos", href: "/venta-de-terrenos/" },
    },
    {
      title: "Visita el terreno antes de decidir",
      paragraphs: [
        "Las fotografías no muestran todo. Recórrelo de día, revisa la pendiente, por dónde corre el agua cuando llueve, si hay construcciones u ocupantes y cuánto tardas en llegar. Habla con los vecinos.",
        "La topografía y el tipo de suelo también cambian el costo de construir. Un terreno barato con mucha pendiente puede salir más caro que uno plano.",
      ],
    },
    {
      title: "Calcula el costo completo",
      paragraphs: [
        "Además del precio, considera el impuesto por adquisición, los gastos notariales y de registro, el predial de cada año y, si hace falta, la barda, la limpieza o la conexión de servicios. Compara ese total con lo que piden por terrenos parecidos en la misma zona.",
        "Piensa también en la salida: quién te lo compraría después y para qué. Si no tienes una respuesta clara, quizá no sea la mejor inversión.",
      ],
    },
  ],
  faqs: [
    { question: "¿Es mejor invertir en un terreno o en un departamento?", answer: "Depende de tu objetivo. Un departamento puede generar renta desde el inicio, pero requiere mantenimiento y administración. Un terreno cuesta menos conservarlo, aunque normalmente no produce ingresos hasta que lo vendes o lo desarrollas." },
    { question: "¿Conviene comprar un terreno ejidal?", answer: "Tiene reglas propias y no se transmite como la propiedad privada. Antes de pagar, consulta con una notaría o un abogado especializado en materia agraria qué derechos estarías adquiriendo." },
    { question: "¿Puedo dar un anticipo para apartarlo?", answer: "Solo después de revisar los documentos y con un contrato que indique el monto, los plazos y las condiciones de devolución." },
  ],
  note: "Este artículo es informativo y no constituye una recomendación de inversión. Evalúa tu situación y verifica cada propiedad antes de comprar.",
  cta: {
    title: "¿Estás buscando un terreno?",
    text: "Cuéntame la zona, el presupuesto y para qué lo quieres, y te ayudo a revisar las opciones con cuidado.",
    whatsappMessage: "Hola Hugo, leí tu artículo sobre terrenos y quiero asesoría",
  },
  landings: ["venta-de-terrenos"],
};
