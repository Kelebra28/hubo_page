import Image from "next/image";
import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { posts } from "@/content/posts";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Blog Inmobiliario | Hugo Basurto | Consejos e Inversiones en CDMX",
  description: "Artículos y consejos sobre el sector inmobiliario en Ciudad de México. Aprende sobre inversiones de terrenos, compra, venta y renta con Hugo Basurto.",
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
              <article className="service-card" key={post.path}>
                <div className="post-thumb"><Image src={post.thumb} alt="" sizes="(max-width: 980px) 100vw, 300px" /></div>
                <h2>{post.title}</h2>
                <p>{post.excerpt}</p>
                <Link href={post.path} className="link-action">Leer artículo</Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
