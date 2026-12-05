import type { ReactNode } from "react";
import type { LegalSection } from "@/content/legal";

export function LegalDocument({ title, sections, children }: { title: string; sections: LegalSection[]; children?: ReactNode }) {
  return (
    <article className="section page-top">
      <div className="container legal-layout">
        <nav className="legal-index" aria-label="Contenido">
          {sections.map((section, index) => <a key={section.title} href={`#s${index + 1}`}>{section.title}</a>)}
        </nav>
        <div className="article-content">
          <h1 className="article-title">{title}</h1>
          {sections.map(({ title: heading, paragraphs, list }, index) => (
            <section key={heading} id={`s${index + 1}`}>
              <h2>{heading}</h2>
              {paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {list && <ul>{list.map((item) => <li key={item}>{item}</li>)}</ul>}
            </section>
          ))}
          {children}
        </div>
      </div>
    </article>
  );
}
