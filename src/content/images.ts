import type { StaticImageData } from "next/image";
import angel from "@/assets/cdmx.jpg";
import comprar from "@/assets/comprar.jpg";
import edomex from "@/assets/edomex.jpg";
import portada from "@/assets/portada.jpg";
import rentar from "@/assets/rentar.jpg";
import terrenos from "@/assets/terrenos.jpg";
import vender from "@/assets/vender.jpg";

export type Picture = StaticImageData;

// Salvo la de Ciudad de México, son imágenes de ambiente generadas con IA:
// no representan propiedades disponibles.
export const heroImage: Picture = portada;

export const landingImages: Record<string, Picture> = {
  "vender-propiedad": vender,
  "rentar-propiedad": rentar,
  "comprar-propiedad": comprar,
  "venta-de-terrenos": terrenos,
  "asesor-inmobiliario-cdmx": angel,
  "asesor-inmobiliario-estado-de-mexico": edomex,
};
