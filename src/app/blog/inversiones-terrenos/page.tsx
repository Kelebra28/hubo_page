import Image from "next/image";
import { PageShell } from "@/components/layout/PageShell";
import { JsonLd } from "@/components/ui/JsonLd";
import { landPost as post } from "@/content/posts";
import { postSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { whatsappUrl } from "@/lib/whatsapp";

export const metadata = buildMetadata({
  title: "Inversiones de Terrenos: Guía de Plusvalía y Patrimonio | Hugo Basurto",
  description: post.description,
  path: post.path,
  image: post.ogImage,
  type: "article",
});

export default function PostPage() {
  return (
    <PageShell whatsappMessage="Hola Hugo, leí tu artículo sobre terrenos y quiero asesoría">
      <JsonLd data={postSchema(post)} />
      <article className="section page-top">
        <div className="container article-container">
          <p className="section-mini-title">{post.category}</p>
          <h1 className="article-title">{post.title}</h1>
          <div className="article-cover">
            <Image src={post.cover} alt="Inversión en terrenos en México" preload sizes="(max-width: 800px) 100vw, 800px" />
          </div>
          <div className="article-content">
            <p>{post.intro}</p>
            {post.sections.map(({ title, text }) => (
              <section key={title}><h2>{title}</h2><p>{text}</p></section>
            ))}
            <div className="article-cta">
              <h3>¿Estás buscando invertir en tierra?</h3>
              <p>Como asesor inmobiliario, mi objetivo es ayudarte a identificar las mejores oportunidades de inversión en terrenos con certeza jurídica y alta proyección de plusvalía.</p>
              <a href={whatsappUrl("Hola Hugo, leí tu artículo sobre terrenos y quiero asesoría")} className="btn btn-primary" target="_blank" rel="noopener">Hablar con Hugo</a>
            </div>
          </div>
        </div>
      </article>
    </PageShell>
  );
}
