import type { Metadata } from "next";
import { site } from "@/config/site";

type Options = { title: string; description: string; path: string; image?: string; type?: "website" | "article" };

export const defaultOgImage = "/og/inicio.jpg";

export function buildMetadata({ title, description, path, image = defaultOgImage, type = "website" }: Options): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title, description, url: path, type, locale: "es_MX",
      siteName: `${site.brand} | ${site.name}`,
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
