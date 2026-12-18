import { landings } from "./landings";
import type { Heading } from "./types";

export type Field =
  | { kind: "choice"; name: string; label: string; options: string[]; required?: boolean }
  | { kind: "text"; name: string; label: string; placeholder?: string; required?: boolean; type?: "text" | "tel" | "number"; autoComplete?: string }
  | { kind: "note"; name: string; label: string; placeholder?: string };

export type Step = { title: string; fields: Field[] };

export const valuationPath = "/cuanto-vale-mi-propiedad/";

export const valuationCopy = {
  metaTitle: "¿Cuánto vale tu propiedad? Opinión de valor | Hugo Basurto",
  description: "Cuéntale a Hugo Basurto qué propiedad tienes en CDMX o Estado de México y recibe una opinión de valor con propiedades comparables y tres escenarios de precio.",
  label: "¿Cuánto vale tu propiedad?",
  eyebrow: "Opinión de valor",
  title: "¿Cuánto vale tu propiedad?",
  intro: "Casa, departamento, terreno, local comercial, bodega o nave industrial. Comparte algunos datos y Hugo prepara una opinión de valor con propiedades comparables de la zona y tres escenarios de precio.",
  next: {
    eyebrow: "Qué sigue",
    steps: [
      "Hugo revisa los datos de tu propiedad.",
      "Te contacta para resolver dudas y, si hace falta, agendar una visita.",
      "Recibes una opinión de valor con un precio conservador, uno comercial y uno optimista.",
    ],
  },
  message: "Hola Hugo, quiero saber cuánto vale mi propiedad.",
  faq: { eyebrow: "Preguntas frecuentes", title: "Antes de poner precio" } satisfies Heading,
};

export const valuationSteps: Step[] = [
  {
    title: "Tu propiedad",
    fields: [
      { kind: "choice", name: "operacion", label: "¿Qué quieres hacer?", options: ["Venderla", "Rentarla"], required: true },
      { kind: "choice", name: "tipo", label: "Tipo de inmueble", options: ["Casa", "Departamento", "Terreno", "Local comercial", "Bodega", "Nave industrial"], required: true },
    ],
  },
  {
    title: "Ubicación",
    fields: [
      { kind: "text", name: "ubicacion", label: "Alcaldía o municipio", placeholder: "Ej. Azcapotzalco o Naucalpan", required: true },
      { kind: "text", name: "colonia", label: "Colonia", placeholder: "Opcional" },
    ],
  },
  {
    title: "Características",
    fields: [
      { kind: "text", name: "terreno", label: "Metros de terreno (aprox.)", type: "number", placeholder: "Opcional" },
      { kind: "text", name: "construccion", label: "Metros de construcción (aprox.)", type: "number", placeholder: "Opcional" },
      { kind: "choice", name: "escritura", label: "¿Cuenta con escritura?", options: ["Sí", "No", "No estoy seguro"] },
      { kind: "note", name: "detalles", label: "Algo más que Hugo deba saber", placeholder: "Estado de conservación, si está rentada, adeudos…" },
    ],
  },
  {
    title: "Tus datos",
    fields: [
      { kind: "text", name: "nombre", label: "Nombre", autoComplete: "name", required: true },
      { kind: "text", name: "telefono", label: "Teléfono", type: "tel", autoComplete: "tel", required: true },
    ],
  },
];

const sellerFaqs = landings.find(({ slug }) => slug === "vender-propiedad")?.faqs ?? [];
export const valuationFaqs = sellerFaqs.slice(0, 4);
