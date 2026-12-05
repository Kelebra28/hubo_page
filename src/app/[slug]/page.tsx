import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/PageShell";
import { FaqList } from "@/components/sections/FaqList";
import { LandingBody } from "@/components/sections/LandingBody";
import { JsonLd } from "@/components/ui/JsonLd";
import { landings } from "@/content/landings";
import { landingSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { whatsappUrl } from "@/lib/whatsapp";

export const dynamicParams = false;
export const generateStaticParams = () => landings.map(({ slug }) => ({ slug }));

const find = async (params: PageProps<"/[slug]">["params"]) => {
  const { slug } = await params;
  return landings.find((landing) => landing.slug === slug) ?? notFound();
};

export async function generateMetadata({ params }: PageProps<"/[slug]">) {
  const { slug, metaTitle, description } = await find(params);
  return buildMetadata({ title: metaTitle, description, path: `/${slug}/` });
}

export default async function LandingPage({ params }: PageProps<"/[slug]">) {
  const landing = await find(params);
  const related = landings
    .filter(({ slug }) => slug !== landing.slug)
    .map(({ slug, label }) => ({ label, href: `/${slug}/` }));

  return (
    <PageShell whatsappMessage={landing.whatsappMessage}>
      <JsonLd data={landingSchema(landing)} />
      <LandingBody
        title={landing.title}
        intro={landing.intro}
        sections={landing.sections}
        cta={{ label: "Hablar con Hugo", href: whatsappUrl(landing.whatsappMessage) }}
        related={related}
      />
      <FaqList heading={{ eyebrow: "Preguntas frecuentes", title: "Dudas comunes" }} items={landing.faqs} />
    </PageShell>
  );
}
