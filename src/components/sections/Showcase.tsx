import Image from "next/image";
import Link from "next/link";
import type { Picture } from "@/content/images";
import type { Heading } from "@/content/types";

export type Card = { title: string; text: string; href: string; image: Picture };

type Props = { id?: string; heading: Heading; cards: Card[]; tone?: "dark" | "light"; layout?: "grid" | "wide" };

export function Showcase({ id, heading, cards, tone = "light", layout = "grid" }: Props) {
  return (
    <section className={`section showcase showcase-${tone}`} id={id}>
      <div className="container">
        <header className="showcase-head">
          <p className="section-mini-title">{heading.eyebrow}</p>
          <h2>{heading.title}</h2>
          {heading.text && <p>{heading.text}</p>}
        </header>
        <div className={`showcase-${layout}`}>
          {cards.map(({ title, text, href, image }) => (
            <Link href={href} className="photo-card" key={href}>
              <Image src={image} alt="" fill sizes="(max-width: 800px) 100vw, 620px" />
              <div className="photo-card-body">
                <h3>{title}</h3>
                <p>{text}</p>
                <span>Conocer más →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
