import type { StaticImageData } from "next/image";
import { HeroImage } from "@/components/ui/HeroImage";
import { SmartLink } from "@/components/ui/SmartLink";
import type { Action } from "@/content/types";

type Props = { image: StaticImageData; kicker: string; title: string; text: string; primary: Action; secondary: Action };

export function Hero({ image, kicker, title, text, primary, secondary }: Props) {
  return (
    <section className="hero" id="inicio">
      <HeroImage src={image} />
      <div className="container hero-body">
        <div>
          <p className="section-mini-title">{kicker}</p>
          <h1>{title}</h1>
        </div>
        <div className="hero-side">
          <p>{text}</p>
          <div className="hero-actions">
            <SmartLink href={primary.href} className="btn btn-lamp">{primary.label}</SmartLink>
            <SmartLink href={secondary.href} className="btn btn-outline-light">{secondary.label}</SmartLink>
          </div>
        </div>
      </div>
    </section>
  );
}
