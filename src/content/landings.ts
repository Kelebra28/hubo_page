import type { Faq, Item } from "./types";

export type Landing = {
  slug: string;
  label: string;
  group: "service" | "zone";
  metaTitle: string;
  description: string;
  title: string;
  intro: string;
  sections: Item[];
  faqs: Faq[];
  whatsappMessage: string;
};

export const landings: Landing[] = [
  {
    slug: "vender-propiedad",
    label: "Vender tu propiedad",
    group: "service",
    metaTitle: "Vender casa o departamento en CDMX y Edomex | Hugo Basurto",
    description: "Asesoría para vender tu casa o departamento en CDMX y Estado de México: valor de mercado, documentos, promoción, negociación y cierre.",
    title: "Vende tu casa o departamento en CDMX y Estado de México",
    intro: "Vender bien empieza antes de publicar: con un precio sustentado, los papeles en orden y una estrategia para atraer compradores con posibilidad real de comprar.",
    sections: [
      { title: "Un precio que se pueda defender", text: "Un precio demasiado alto deja el inmueble meses sin movimiento; uno demasiado bajo te cuesta dinero. Revisamos referencias de la zona, el estado del inmueble y sus características para definir un rango realista y una estrategia de negociación." },
      { title: "Documentos que conviene reunir", text: "Escritura, boletas de predial y agua, identificación oficial y, según el caso, acta de matrimonio, régimen de condominio o carta de liberación de hipoteca. La lista exacta depende de tu inmueble y la confirma la notaría. Revisarla desde el inicio evita que la operación se detenga al final." },
      { title: "Promoción y filtro de interesados", text: "Preparamos la presentación del inmueble, lo publicamos y damos seguimiento a cada interesado. Antes de agendar visitas se pregunta por presupuesto y forma de pago, para cuidar tu tiempo y tu seguridad." },
      { title: "Negociación y firma", text: "Te acompaño en las ofertas, los acuerdos por escrito y la coordinación con la notaría hasta la firma y la entrega." },
    ],
    faqs: [
      { question: "¿Qué impuestos se pagan al vender una propiedad?", answer: "Al vender puede causarse el Impuesto Sobre la Renta, y existen supuestos de exención para casa habitación con condiciones. Cada caso es distinto, así que conviene revisarlo con la notaría o un contador antes de fijar el precio." },
      { question: "¿Puedo vender si todavía debo la hipoteca?", answer: "En muchos casos sí. El saldo se liquida como parte de la operación y se cancela la hipoteca. Hay que pedir el estado de adeudo a la institución y coordinarlo con la notaría." },
    ],
    whatsappMessage: "Hola Hugo, quiero vender una propiedad",
  },
  {
    slug: "rentar-propiedad",
    label: "Rentar tu propiedad",
    group: "service",
    metaTitle: "Rentar tu casa o departamento en CDMX y Edomex | Hugo Basurto",
    description: "Renta tu inmueble en CDMX o Estado de México con revisión del inquilino, contrato claro y entrega documentada.",
    title: "Renta tu propiedad con más orden y menos riesgo",
    intro: "Lo difícil de rentar no es encontrar interesados, sino elegir bien. El filtro, el contrato y la forma de entregar el inmueble marcan la diferencia.",
    sections: [
      { title: "Renta acorde al mercado", text: "Comparamos inmuebles similares en la zona para fijar una renta que no te deje meses vacío ni por debajo de lo que vale." },
      { title: "Revisión del solicitante", text: "Identificación, comprobantes de ingresos, referencias y la garantía que se acuerde, ya sea aval, fiador o póliza jurídica. Los datos personales se piden con su consentimiento y solo para evaluar la solicitud." },
      { title: "Contrato y depósito por escrito", text: "Plazo, monto, fecha de pago, depósito, mantenimiento, uso permitido y causas de terminación deben quedar claros desde el principio." },
      { title: "Entrega con inventario", text: "Un inventario con fotografías del estado del inmueble, firmado por ambas partes, evita discusiones al momento de la devolución." },
      { title: "Preparar el inmueble antes de publicar", text: "Revisa instalaciones de agua, luz y gas, humedad, cerraduras y electrodomésticos incluidos. Reparar antes de enseñar el inmueble ayuda a rentarlo y reduce reclamos durante el contrato." },
      { title: "Qué incluye la renta y qué se paga aparte", text: "Define desde el anuncio quién paga mantenimiento, agua, luz, gas e internet, si se aceptan mascotas y si hay estacionamiento. Las reglas claras evitan visitas que no van a prosperar." },
      { title: "Seguimiento durante el contrato", text: "Conviene entregar comprobante de cada pago, registrar por escrito las reparaciones y acordar con anticipación la renovación o la salida." },
    ],
    faqs: [
      { question: "¿Qué es una póliza jurídica de arrendamiento?", answer: "Es un servicio contratado con un tercero que suele investigar al solicitante y dar respaldo legal si hay incumplimiento. El alcance y el costo cambian según la empresa, por eso conviene leer las condiciones." },
      { question: "¿También ayudas a quien busca rentar?", answer: "Sí. Definimos zona, presupuesto y requisitos, seleccionamos opciones y coordinamos las visitas." },
      { question: "¿Cuánto puede subir la renta cada año en CDMX?", answer: "En vivienda, el Código Civil de la Ciudad de México limita el aumento anual a la inflación reportada por el Banco de México del año anterior. Para locales u otros usos, y para inmuebles en otros estados, revisa las reglas que correspondan a tu contrato." },
      { question: "¿Qué documentos necesito para rentar mi propiedad?", answer: "Normalmente identificación oficial, documento que acredite la propiedad o la facultad de rentar, comprobantes de predial y agua y, en condominios, el reglamento y el estado de las cuotas." },
    ],
    whatsappMessage: "Hola Hugo, quiero rentar una propiedad",
  },
  {
    slug: "comprar-propiedad",
    label: "Comprar casa o departamento",
    group: "service",
    metaTitle: "Comprar casa o departamento en CDMX y Edomex | Hugo Basurto",
    description: "Acompañamiento para comprar casa o departamento en CDMX y Estado de México: presupuesto, selección, visitas, revisión y firma.",
    title: "Compra tu casa o departamento con asesoría",
    intro: "Antes de enamorarte de una propiedad conviene saber cuánto puedes pagar, qué necesitas de verdad y qué hay que revisar antes de dar un anticipo.",
    sections: [
      { title: "Presupuesto completo", text: "Además del precio hay que considerar gastos de escrituración, impuestos, avalúo y, si usas crédito, comisiones y seguros. Contemplarlos desde el inicio evita sorpresas." },
      { title: "Selección y visitas", text: "Filtramos por zona, tamaño, uso y presupuesto. En las visitas se revisan estado físico, servicios, accesos y, en condominios, cuotas y reglamento." },
      { title: "Revisión antes de apartar", text: "Que quien vende pueda vender, que la escritura esté inscrita, que no haya adeudos ni gravámenes pendientes. La notaría confirma la situación legal del inmueble." },
      { title: "Oferta y cierre", text: "Te ayudo a plantear la oferta, dejar las condiciones por escrito y llegar a la firma con claridad." },
      { title: "Si vas a usar crédito", text: "Pide tu precalificación antes de buscar: así sabes el monto disponible, el enganche y los gastos que debes cubrir con recursos propios. El inmueble también tiene que cumplir los requisitos de la institución." },
      { title: "Documentos para pedir al vendedor", text: "Escritura inscrita, identificación del propietario, boletas de predial y agua y, según el caso, acta de matrimonio, poder notarial, régimen de condominio o carta de liberación de hipoteca." },
      { title: "Entrega de la propiedad", text: "Al recibir, comprueba llaves, medidores, adeudos de servicios y que se entregue lo acordado. Conviene dejarlo en un acta firmada con fotografías." },
    ],
    faqs: [
      { question: "¿Puedo comprar con crédito Infonavit, Fovissste o bancario?", answer: "Depende de tu precalificación y de que el inmueble cumpla los requisitos de la institución. Conviene conocer tu monto disponible antes de buscar." },
      { question: "¿Es seguro dar un anticipo antes de firmar?", answer: "Solo después de verificar la propiedad y con un documento que indique monto, plazos y qué pasa si la operación no se concreta." },
      { question: "¿Qué es un certificado de libertad de gravamen?", answer: "Es el documento del registro público que informa si el inmueble tiene hipotecas, embargos u otras cargas inscritas. En el Estado de México lo emite el Instituto de la Función Registral y en CDMX se tramita ante el Registro Público de la Propiedad." },
      { question: "¿Qué gastos paga el comprador además del precio?", answer: "Por lo general el impuesto por adquisición de inmuebles, derechos de registro, honorarios notariales y avalúo. El monto depende del valor y la ubicación, así que pide un cálculo a la notaría antes de comprometerte." },
    ],
    whatsappMessage: "Hola Hugo, quiero comprar una propiedad",
  },
  {
    slug: "venta-de-terrenos",
    label: "Terrenos",
    group: "service",
    metaTitle: "Compra y venta de terrenos en Edomex y CDMX | Hugo Basurto",
    description: "Asesoría para comprar o vender terrenos en Estado de México y CDMX: uso de suelo, régimen de propiedad, servicios y documentos.",
    title: "Compra y venta de terrenos en Estado de México y CDMX",
    intro: "En un terreno, lo que no se ve es lo que más importa: qué se puede construir, de quién es legalmente y con qué servicios cuenta.",
    sections: [
      { title: "Régimen de propiedad", text: "No es lo mismo propiedad privada con escritura que tierra ejidal o comunal, que sigue reglas distintas. Es lo primero que hay que aclarar." },
      { title: "Uso de suelo", text: "El uso de suelo define si se puede construir vivienda, comercio o industria, y con qué límites. Se consulta con la autoridad de desarrollo urbano que corresponda." },
      { title: "Medidas, accesos y servicios", text: "Superficie y colindancias que coincidan con los documentos, acceso reconocido y disponibilidad de agua, drenaje y electricidad." },
      { title: "Si vas a vender", text: "Reunir escritura, predial al corriente y plano facilita la promoción y da confianza a los compradores." },
      { title: "Visitar el terreno", text: "Recórrelo y observa pendiente, escurrimientos, linderos, construcciones u ocupantes y cómo se llega. Algunas condiciones no aparecen en los documentos y cambian el costo de construir." },
      { title: "Restricciones y afectaciones", text: "Pregunta si hay zonas de conservación, derechos de vía, líneas de alta tensión, cauces o proyectos de vialidad que limiten la parte aprovechable." },
      { title: "Antes de pagar un anticipo", text: "Confirma quién es el propietario, que no existan gravámenes y que el plano coincida con la escritura. Deja el monto, los plazos y las condiciones de devolución por escrito." },
    ],
    faqs: [
      { question: "¿Se puede comprar un terreno ejidal?", answer: "La tierra ejidal no se transmite como la propiedad privada mientras no haya adoptado el dominio pleno. Antes de pagar cualquier cantidad conviene que un especialista revise su situación." },
      { question: "¿Cómo sé qué puedo construir?", answer: "Solicitando la información de uso de suelo del predio ante la autoridad local de desarrollo urbano." },
      { question: "¿Qué documento informa el uso de suelo?", answer: "En CDMX, el Certificado Único de Zonificación de Uso del Suelo. En el Estado de México, el municipio expide la Cédula Informativa de Zonificación, que informa pero no autoriza una obra por sí misma." },
      { question: "¿Una cesión de derechos equivale a una escritura?", answer: "No. Una cesión de derechos no acredita por sí sola la propiedad privada inscrita. Antes de pagar, pide a una notaría que revise qué se está transmitiendo realmente." },
    ],
    whatsappMessage: "Hola Hugo, me interesa un terreno",
  },
  {
    slug: "asesor-inmobiliario-cdmx",
    label: "Ciudad de México",
    group: "zone",
    metaTitle: "Asesor inmobiliario en CDMX: venta y renta | Hugo Basurto",
    description: "Asesor inmobiliario en las alcaldías de Ciudad de México para vender, rentar o comprar casas, departamentos, locales y terrenos.",
    title: "Asesor inmobiliario en Ciudad de México",
    intro: "Atiendo operaciones de venta, renta y compra en las alcaldías de la Ciudad de México, con trato directo desde la primera llamada.",
    sections: [
      { title: "Alcaldías", text: "Álvaro Obregón, Azcapotzalco, Benito Juárez, Coyoacán, Cuajimalpa, Cuauhtémoc, Gustavo A. Madero, Iztacalco, Iztapalapa, La Magdalena Contreras, Miguel Hidalgo, Milpa Alta, Tláhuac, Tlalpan, Venustiano Carranza y Xochimilco." },
      { title: "Cada colonia se valora distinto", text: "Transporte, antigüedad de los edificios, uso de suelo y oferta disponible cambian mucho de una colonia a otra, así que las referencias de precio se buscan alrededor del inmueble y no como promedio de la ciudad." },
      { title: "Qué revisar en la ciudad", text: "En departamentos, el régimen de condominio y las cuotas; en casas y locales, el uso de suelo y las boletas de predial y agua al corriente." },
      { title: "Uso de suelo antes de abrir o construir", text: "El Certificado Único de Zonificación de Uso del Suelo indica qué actividades y qué niveles de construcción permite un predio. Conviene revisarlo antes de comprar o rentar un local o un terreno." },
      { title: "Rentas de vivienda", text: "En la ciudad, el aumento anual de la renta de vivienda no puede superar la inflación reportada por el Banco de México del año anterior. Es un punto que debe cuidarse al redactar o renovar el contrato." },
      { title: "Cómo empezamos", text: "Compárteme la colonia, el tipo de inmueble y lo que quieres hacer. Con eso revisamos documentos disponibles, referencias cercanas y los siguientes pasos." },
    ],
    faqs: [
      { question: "¿Atiendes en toda la Ciudad de México?", answer: "Sí. Escríbeme con la colonia y el tipo de inmueble para revisar tu caso." },
      { question: "¿Qué necesitas para revisar mi propiedad?", answer: "La colonia, el tipo de inmueble, metros aproximados, si tiene escritura y si quieres vender o rentar." },
      { question: "¿También trabajas con locales y terrenos?", answer: "Sí. En esos casos el uso de suelo es de lo primero que conviene revisar." },
    ],
    whatsappMessage: "Hola Hugo, tengo una propiedad en CDMX",
  },
  {
    slug: "asesor-inmobiliario-estado-de-mexico",
    label: "Estado de México",
    group: "zone",
    metaTitle: "Asesor inmobiliario en Estado de México | Hugo Basurto",
    description: "Asesoría para vender, rentar o comprar casas, departamentos y terrenos en el Estado de México.",
    title: "Asesor inmobiliario en el Estado de México",
    intro: "Casas, departamentos y terrenos en el Estado de México, con revisión de documentos y acompañamiento en cada paso.",
    sections: [
      { title: "Cada municipio tiene sus trámites", text: "El predial, el agua, el uso de suelo y las constancias se gestionan ante cada municipio, con requisitos y tiempos propios. Conviene identificarlos antes de publicar o apartar." },
      { title: "Casas en conjuntos y fraccionamientos", text: "Revisa reglamento, cuotas de mantenimiento, entrega de servicios y que la escritura individual esté disponible." },
      { title: "Terrenos", text: "Antes de comprar hay que confirmar si es propiedad privada o tierra ejidal, su uso de suelo y el acceso a servicios." },
      { title: "Revisión en el registro público", text: "El Instituto de la Función Registral del Estado de México emite el certificado que informa si un inmueble tiene gravámenes inscritos. Es una revisión importante antes de apartar." },
      { title: "Uso de suelo municipal", text: "La Cédula Informativa de Zonificación que expide el municipio indica usos permitidos y densidad. Es informativa: para construir se necesitan las licencias correspondientes." },
      { title: "Traslados y servicios", text: "Antes de elegir, haz el recorrido a tu trabajo o escuela en horario real y confirma cómo funcionan el agua, el drenaje y la recolección de basura en esa colonia." },
    ],
    faqs: [
      { question: "¿En qué municipios trabajas?", answer: "Atiendo propiedades en el Estado de México. Compárteme el municipio y el tipo de inmueble para confirmar cómo puedo ayudarte." },
      { question: "¿Qué revisar antes de comprar en un fraccionamiento?", answer: "Escritura individual, reglamento, cuotas de mantenimiento, adeudos y si los servicios ya fueron entregados al municipio." },
      { question: "¿Atiendes terrenos ejidales?", answer: "Primero hay que confirmar su situación. Mientras la parcela no haya adoptado el dominio pleno, no se transmite como propiedad privada y conviene que un especialista la revise." },
    ],
    whatsappMessage: "Hola Hugo, tengo interés en una propiedad en el Estado de México",
  },
];
