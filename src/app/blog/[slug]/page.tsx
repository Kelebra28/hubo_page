import Image from "next/image";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/PageShell";
import { ArticleBody } from "@/components/sections/ArticleBody";
import { FaqList } from "@/components/sections/FaqList";
import { Showcase } from "@/components/sections/Showcase";
import { JsonLd } from "@/components/ui/JsonLd";
import { site } from "@/config/site";
import { postPath, posts, toPostCard } from "@/content/posts";
import { postSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { whatsappUrl } from "@/lib/whatsapp";

export const dynamicParams = false;
export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }));

const find = async (params: PageProps<"/blog/[slug]">["params"]) => {
  const { slug } = await params;
  return posts.find((post) => post.slug === slug) ?? notFound();
};

const formatDate = (date: string) =>
  new Intl.DateTimeFormat("es-MX", { dateStyle: "long", timeZone: "UTC" }).format(new Date(date));

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">) {
  const post = await find(params);
  return buildMetadata({ title: post.metaTitle, description: post.description, path: postPath(post), image: post.ogImage, type: "article" });
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const post = await find(params);
  const { whatsappMessage, ...cta } = post.cta;

  return (
    <PageShell whatsappMessage={whatsappMessage}>
      <JsonLd data={postSchema(post)} />
      <article className="section page-top">
        <div className="container article-container">
          <p className="section-mini-title">{post.category}</p>
          <h1 className="article-title">{post.title}</h1>
          <p className="article-meta">
            Por {site.name} · Actualizado el <time dateTime={post.modified}>{formatDate(post.modified)}</time>
          </p>
          <div className="article-cover">
            <Image src={post.cover} alt={post.coverAlt} preload sizes="(max-width: 800px) 100vw, 800px" />
          </div>
          <ArticleBody
            intro={post.intro}
            sections={post.sections}
            sources={post.sources}
            note={post.note}
            cta={{ ...cta, action: { label: "Hablar con Hugo", href: whatsappUrl(whatsappMessage) } }}
          />
        </div>
      </article>
      <FaqList heading={{ eyebrow: "Preguntas frecuentes", title: "Dudas comunes" }} items={post.faqs} />
      <Showcase
        tone="dark"
        heading={{ eyebrow: "Sigue leyendo", title: "Más guías para tu patrimonio" }}
        cards={posts.filter(({ slug }) => slug !== post.slug).map(toPostCard)}
      />
    </PageShell>
  );
}
