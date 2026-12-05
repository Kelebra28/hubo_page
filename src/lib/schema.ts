import { site } from "@/config/site";
import type { Faq } from "@/content/types";
import type { Post } from "@/content/posts";
import type { Landing } from "@/content/landings";

const context = "https://schema.org";
const absolute = (path: string) => `${site.url}${path}`;
const brokerage = "eXp Realty México";

const faqPage = (faqs: Faq[]) => ({
  "@type": "FAQPage",
  mainEntity: faqs.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
});

const person = {
  "@type": "Person",
  "@id": absolute("/#hugo"),
  name: site.name,
  jobTitle: "Asesor Inmobiliario",
  worksFor: { "@type": "Organization", name: brokerage },
  telephone: site.phone,
  url: absolute("/"),
};

export const homeSchema = (faqs: Faq[]) => ({
  "@context": context,
  "@graph": [
    {
      "@type": "RealEstateAgent",
      "@id": absolute("/#agent"),
      name: site.name,
      alternateName: site.brand,
      description: "Asesor inmobiliario en Ciudad de México para compra, venta, renta e inversión en bienes raíces.",
      areaServed: ["Ciudad de México", "Estado de México", "México"],
      telephone: site.phone,
      url: absolute("/"),
      image: absolute("/img/logo-hugo-basurto.jpeg"),
      address: { "@type": "PostalAddress", addressLocality: "Ciudad de México", addressRegion: "CDMX", addressCountry: "MX" },
      brand: { "@type": "Brand", name: brokerage },
    },
    person,
    faqPage(faqs),
  ],
});

export const teamSchema = (faqs: Faq[]) => ({ "@context": context, "@graph": [person, faqPage(faqs)] });

export const postSchema = (post: Post) => ({
  "@context": context,
  "@type": "BlogPosting",
  mainEntityOfPage: absolute(post.path),
  headline: post.title,
  description: post.description,
  image: absolute(post.ogImage),
  author: person,
  publisher: { "@type": "Organization", name: site.name },
  datePublished: post.published,
  dateModified: post.modified,
});

export const landingSchema = ({ slug, title, description, faqs, label }: Landing) => ({
  "@context": context,
  "@graph": [
    { "@type": "Service", name: title, description, url: absolute(`/${slug}/`), provider: person, areaServed: ["Ciudad de México", "Estado de México"] },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: absolute("/") },
        { "@type": "ListItem", position: 2, name: label, item: absolute(`/${slug}/`) },
      ],
    },
    faqPage(faqs),
  ],
});
