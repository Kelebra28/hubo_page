import type { StaticImageData } from "next/image";
import { HeroImage } from "@/components/ui/HeroImage";
import { SmartLink } from "@/components/ui/SmartLink";
import type { Action, Heading, Item } from "@/content/types";

type Props = {
  image: StaticImageData;
  intro: Required<Heading>;
  actions: [Action, Action];
  points: string[];
  card: Required<Heading>;
  stats: Item[];
};

export function TeamHero({ image, intro, actions: [primary, secondary], points, card, stats }: Props) {
  return (
    <section className="team-hero" id="inicio">
      <HeroImage src={image} />
      <div className="team-hero-overlay" />
      <div className="container team-hero-grid">
        <div className="team-hero-copy">
          <p className="section-mini-title light">{intro.eyebrow}</p>
          <h1>{intro.title}</h1>
          <p className="team-hero-text">{intro.text}</p>
          <div className="hero-actions">
            <SmartLink href={primary.href} className="btn btn-light-solid">{primary.label}</SmartLink>
            <SmartLink href={secondary.href} className="btn btn-outline-light">{secondary.label}</SmartLink>
          </div>
          <div className="team-hero-points">
            {points.map((point) => <span key={point}>{point}</span>)}
          </div>
        </div>
        <div className="team-hero-side">
          <div className="team-side-card">
            <p className="mini-label">{card.eyebrow}</p>
            <h2>{card.title}</h2>
            <p>{card.text}</p>
            <div className="team-mini-stats">
              {stats.map(({ title, text }) => (
                <article key={title}><strong>{title}</strong><span>{text}</span></article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
