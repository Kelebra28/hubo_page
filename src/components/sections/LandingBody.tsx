import { SmartLink } from "@/components/ui/SmartLink";
import type { Action, Item } from "@/content/types";

type Props = { title: string; intro: string; sections: Item[]; cta: Action; related: Action[] };

export function LandingBody({ title, intro, sections, cta, related }: Props) {
  return (
    <article className="section page-top">
      <div className="container article-container">
        <h1 className="article-title">{title}</h1>
        <div className="article-content">
          <p>{intro}</p>
          {sections.map((section) => (
            <section key={section.title}><h2>{section.title}</h2><p>{section.text}</p></section>
          ))}
          <div className="article-cta">
            <h2>¿Revisamos tu caso?</h2>
            <SmartLink href={cta.href} className="btn btn-primary">{cta.label}</SmartLink>
          </div>
          <nav aria-label="Páginas relacionadas">
            <h2>También te puede interesar</h2>
            <ul>{related.map(({ label, href }) => <li key={href}><SmartLink href={href}>{label}</SmartLink></li>)}</ul>
          </nav>
        </div>
      </div>
    </article>
  );
}
