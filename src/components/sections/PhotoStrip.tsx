import Image from "next/image";
import Link from "next/link";
import type { Picture } from "@/content/images";

type StripCard = { title: string; text: string; href: string; image: Picture };

type Props = { title: string; cards: StripCard[] };

export function PhotoStrip({ title, cards }: Props) {
  return (
    <section className="photo-strip" aria-labelledby="photo-strip-title">
      <h2 id="photo-strip-title" className="sr-only">{title}</h2>
      <ul className="photo-strip-list">
        {cards.map(({ title: cardTitle, text, href, image }) => (
          <li key={href}>
            <Link href={href}>
              <Image src={image} alt="" fill sizes="(max-width: 640px) 100vw, 50vw" />
              <div>
                <h3>{cardTitle}</h3>
                <p>{text}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
