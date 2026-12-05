import type { StaticImageData } from "next/image";
import angel from "@/assets/cdmx.jpg";
import condesa from "@/assets/consdesa.jpg";
import land from "@/assets/inversion_terrenos_mexico.jpg";
import towers from "@/assets/polanco.jpg";
import { site } from "@/config/site";

export type Picture = StaticImageData | string;

export const landingImages: Record<string, Picture> = {
  "vender-propiedad": condesa,
  "rentar-propiedad": towers,
  "comprar-propiedad": site.heroImage,
  "venta-de-terrenos": land,
  "asesor-inmobiliario-cdmx": angel,
  "asesor-inmobiliario-estado-de-mexico": site.heroImage,
};
