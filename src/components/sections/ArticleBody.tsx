import { SmartLink } from "@/components/ui/SmartLink";
import type { PostSection } from "@/content/posts/types";
import type { Action } from "@/content/types";

type Props = {
  intro: string[];
  sections: PostSection[];
  sources?: Action[];
  note?: string;
  cta: { title: string; text: string; action: Action };
};

export function ArticleBody({ intro, sections, sources, note, cta }: Props) {
  return (
    <div className="article-content">
      {intro.map((text) => <p key={text}>{text}</p>)}
      {sections.map(({ title, paragraphs, items, link }) => (
        <section key={title}>
          <h2>{title}</h2>
          {paragraphs?.map((text) => <p key={text}>{text}</p>)}
          {items && (
            <ul>
              {items.map((item) => (
                <li key={item.text}>{item.title && <strong>{item.title} </strong>}{item.text}</li>
              ))}
            </ul>
          )}
          {link && <p><SmartLink href={link.href} className="link-action">{link.label}</SmartLink></p>}
        </section>
      ))}
      {sources && (
        <section>
          <h2>Fuentes</h2>
          <ul>
            {sources.map(({ label, href }) => (
              <li key={href}><SmartLink href={href} className="article-source">{label}</SmartLink></li>
            ))}
          </ul>
        </section>
      )}
      {note && <p className="article-note">{note}</p>}
      <div className="article-cta">
        <h2>{cta.title}</h2>
        <p>{cta.text}</p>
        <SmartLink href={cta.action.href} className="btn btn-primary">{cta.action.label}</SmartLink>
      </div>
    </div>
  );
}
