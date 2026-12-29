import Image from "next/image";
import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { postPath, posts } from "@/content/posts";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Blog inmobiliario en CDMX y Edomex | Hugo Basurto",
  description: "Guías claras para vender, valuar e invertir en CDMX y Estado de México: documentos, ISR por venta de casa, opinión de valor y terrenos, con Hugo Basurto.",
  path: "/blog/",
});

export default function BlogPage() {
  return (
    <PageShell whatsappMessage="Hola Hugo, vengo del blog y quiero información">
      <section className="section section-editorial page-top">
        <div className="container">
          <SectionHeading as="h1" eyebrow="Blog" title="Artículos y Guías Inmobiliarias" text="Información de valor para ayudarte a tomar mejores decisiones en tu patrimonio." />
          <div className="services-grid">
            {posts.map((post) => (
              <article className="service-card" key={post.slug}>
                <div className="post-thumb"><Image src={post.cover} alt="" sizes="(max-width: 980px) 100vw, 300px" /></div>
                <h2>{post.title}</h2>
                <p>{post.excerpt}</p>
                <Link href={postPath(post)} className="link-action">Leer artículo</Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
