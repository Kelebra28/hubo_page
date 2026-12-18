import type { StaticImageData } from "next/image";
import angel from "@/assets/cdmx.jpg";
import condesa from "@/assets/consdesa.jpg";
import comprar from "@/assets/comprar.jpg";
import hugo from "@/assets/hugo_basurto.jpeg";
import edomex from "@/assets/edomex.jpg";
import polanco from "@/assets/polanco.jpg";
import portada from "@/assets/portada.jpg";
import rentar from "@/assets/rentar.jpg";
import terrenos from "@/assets/terrenos.jpg";
import vender from "@/assets/vender.jpg";

export type Picture = StaticImageData;

// Salvo la de Ciudad de México, son imágenes de ambiente generadas con IA:
// no representan propiedades disponibles.
export const hugoPortrait: Picture = hugo;
export const heroImage: Picture = portada;
// Provisional hasta tener foto propia del equipo.
export const teamImage: Picture = condesa;

export const landingImages: Record<string, Picture> = {
  "vender-propiedad": vender,
  // Provisionales: faltan fotos propias de un local y de una nave.
  "vender-local-comercial": polanco,
  "vender-bodega-nave-industrial": edomex,
  "rentar-propiedad": rentar,
  "comprar-propiedad": comprar,
  "venta-de-terrenos": terrenos,
  "asesor-inmobiliario-cdmx": angel,
  "asesor-inmobiliario-estado-de-mexico": edomex,
};

const withoutOgImage = ["asesor-inmobiliario-cdmx", "vender-local-comercial", "vender-bodega-nave-industrial"];

export const landingOgImage = (slug: string) => (withoutOgImage.includes(slug) ? undefined : `/og/${slug}.jpg`);
