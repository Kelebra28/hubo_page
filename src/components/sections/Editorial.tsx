import Image from "next/image";
import { SmartLink } from "@/components/ui/SmartLink";
import type { Picture } from "@/content/images";
import type { Action } from "@/content/types";

type Props = {
  id: string; eyebrow: string; title: string; paragraphs: string[];
  actions?: Action[]; photo: Picture; photoAlt: string; caption: string; name: string;
};

export function Editorial({ id, eyebrow, title, paragraphs, actions, photo, photoAlt, caption, name }: Props) {
  return (
    <section className="section section-editorial" id={id}>
      <div className="container editorial-grid">
        <div className="editorial-copy reveal">
          <p className="section-mini-title">{eyebrow}</p>
          <h2>{title}</h2>
          {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          {actions && (
            <div className="editorial-actions">
              {actions.map((action, index) => (
                <SmartLink key={action.href} href={action.href} className={index ? "link-action secondary" : "link-action"}>
                  {action.label}
                </SmartLink>
              ))}
            </div>
          )}
        </div>
        <div className="editorial-photo-block reveal">
          <div className="editorial-photo-frame">
            <Image src={photo} alt={photoAlt} placeholder="blur" sizes="(max-width: 980px) 100vw, 560px" />
          </div>
          <div className="editorial-nameplate"><strong>{name}</strong><span>{caption}</span></div>
        </div>
      </div>
    </section>
  );
}
