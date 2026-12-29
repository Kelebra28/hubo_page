import portrait from "@/assets/hugo_basurto.jpeg";
import { site } from "@/config/site";
import { defaultOgImage } from "./seo";
import type { Faq } from "@/content/types";
import { postPath, type Post } from "@/content/posts";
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
  email: site.email,
  url: absolute("/"),
  image: absolute(portrait.src),
  sameAs: [site.inventoryUrl, ...site.profiles],
};

const website = {
  "@type": "WebSite",
  "@id": absolute("/#website"),
  name: site.brand,
  alternateName: site.name,
  url: absolute("/"),
  inLanguage: "es-MX",
  publisher: { "@id": absolute("/#agent") },
};

const breadcrumb = (...items: { name: string; path: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: [{ name: "Inicio", path: "/" }, ...items].map(({ name, path }, index) => ({
    "@type": "ListItem", position: index + 1, name, item: absolute(path),
  })),
});

export const homeSchema = (faqs: Faq[]) => ({
  "@context": context,
  "@graph": [
    website,
    {
      "@type": "RealEstateAgent",
      "@id": absolute("/#agent"),
      name: site.name,
      alternateName: site.brand,
      description: "Asesor inmobiliario en Ciudad de México para compra, venta, renta e inversión en bienes raíces.",
      areaServed: ["Ciudad de México", "Estado de México"],
      telephone: site.phone,
      email: site.email,
      employee: { "@id": absolute("/#hugo") },
      url: absolute("/"),
      image: absolute(defaultOgImage),
      logo: absolute("/img/logo-hugo-basurto.jpeg"),
      sameAs: [site.inventoryUrl, ...site.profiles],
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
  "@graph": [
    {
      "@type": "BlogPosting",
      mainEntityOfPage: absolute(postPath(post)),
      headline: post.title,
      description: post.description,
      image: absolute(post.ogImage),
      inLanguage: "es-MX",
      author: person,
      publisher: { "@type": "Organization", name: site.brand, logo: absolute("/img/logo-hugo-basurto.jpeg") },
      datePublished: post.published,
      dateModified: post.modified,
    },
    breadcrumb({ name: "Blog", path: "/blog/" }, { name: post.title, path: postPath(post) }),
    faqPage(post.faqs),
  ],
});

type ServicePage = { name: string; label: string; description: string; path: string; faqs: Faq[] };

export const serviceSchema = ({ name, label, description, path, faqs }: ServicePage) => ({
  "@context": context,
  "@graph": [
    { "@type": "Service", name, description, url: absolute(path), provider: person, areaServed: ["Ciudad de México", "Estado de México"] },
    breadcrumb({ name: label, path }),
    faqPage(faqs),
  ],
});

export const landingSchema = ({ slug, title, description, faqs, label }: Landing) =>
  serviceSchema({ name: title, label, description, path: `/${slug}/`, faqs });
