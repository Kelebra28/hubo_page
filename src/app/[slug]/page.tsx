import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/PageShell";
import { DarkBand } from "@/components/sections/DarkBand";
import { FaqList } from "@/components/sections/FaqList";
import { LandingBody } from "@/components/sections/LandingBody";
import { Proof } from "@/components/sections/Proof";
import { Showcase } from "@/components/sections/Showcase";
import { JsonLd } from "@/components/ui/JsonLd";
import { toCard } from "@/content/cards";
import { landingImages, landingOgImage } from "@/content/images";
import { landings } from "@/content/landings";
import { posts, toPostCard } from "@/content/posts";
import { valuationCopy, valuationPath } from "@/content/valuation";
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
  return buildMetadata({ title: metaTitle, description, path: `/${slug}/`, image: landingOgImage(slug) });
}

export default async function LandingPage({ params }: PageProps<"/[slug]">) {
  const landing = await find(params);
  const chat = { label: "Hablar con Hugo", href: whatsappUrl(landing.whatsappMessage) };
  const valuation = { label: valuationCopy.label, href: valuationPath };
  const related = landings
    .filter(({ slug, group }) => group === landing.group && slug !== landing.slug)
    .map(toCard);
  const guides = posts.filter((post) => post.landings.includes(landing.slug)).map(toPostCard);

  return (
    <PageShell whatsappMessage={landing.whatsappMessage}>
      <JsonLd data={landingSchema(landing)} />
      <LandingBody
        label={landing.label}
        image={landingImages[landing.slug]}
        title={landing.title}
        intro={landing.intro}
        sections={landing.sections}
        cta={landing.offersValuation ? valuation : chat}
        secondary={landing.offersValuation ? chat : undefined}
      />
      {landing.extras?.map((extra) =>
        extra.type === "cards"
          ? <Proof key={extra.heading.title} heading={extra.heading} items={extra.items} />
          : <DarkBand key={extra.title} eyebrow={extra.eyebrow} title={extra.title} items={extra.items} />,
      )}
      <FaqList heading={{ eyebrow: "Preguntas frecuentes", title: "Dudas comunes" }} items={landing.faqs} />
      <Showcase tone="dark" heading={{ eyebrow: "Sigue explorando", title: "También te puede interesar" }} cards={related} />
      {guides.length > 0 && <Showcase heading={{ eyebrow: "Guías", title: "Antes de decidir, lee esto" }} cards={guides} />}
    </PageShell>
  );
}
