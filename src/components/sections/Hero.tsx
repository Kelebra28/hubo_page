import type { StaticImageData } from "next/image";
import { HeroImage } from "@/components/ui/HeroImage";
import { SmartLink } from "@/components/ui/SmartLink";
import type { Action } from "@/content/types";

type Props = { image: StaticImageData; kicker: string; title: string; text: string; primary: Action; secondary: Action };

export function Hero({ image, kicker, title, text, primary, secondary }: Props) {
  return (
    <section className="hero-luxury" id="inicio">
      <HeroImage src={image} />
      <div className="hero-overlay" />
      <div className="container hero-luxury-content">
        <div className="hero-glass-card">
          <p className="hero-kicker">{kicker}</p>
          <h1>{title}</h1>
          <p className="hero-description">{text}</p>
          <div className="hero-actions">
            <SmartLink href={primary.href} className="btn btn-light-solid">{primary.label}</SmartLink>
            <SmartLink href={secondary.href} className="btn btn-outline-light">{secondary.label}</SmartLink>
          </div>
        </div>
      </div>
      <a href={secondary.href} className="hero-scroll-indicator" aria-label="Bajar">↓</a>
    </section>
  );
}
