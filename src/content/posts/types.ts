import type { Picture } from "@/content/images";
import type { Action, Faq } from "@/content/types";

export type PostSection = {
  title: string;
  paragraphs?: string[];
  items?: { title?: string; text: string }[];
  link?: Action;
};

export type Post = {
  slug: string;
  category: string;
  title: string;
  metaTitle: string;
  excerpt: string;
  description: string;
  published: string;
  modified: string;
  cover: Picture;
  coverAlt: string;
  ogImage: string;
  intro: string[];
  sections: PostSection[];
  faqs: Faq[];
  sources?: Action[];
  /** Aviso cuando el tema es fiscal o legal. */
  note?: string;
  cta: { title: string; text: string; whatsappMessage: string };
  /** Páginas de servicio donde se recomienda el artículo. */
  landings: string[];
};
