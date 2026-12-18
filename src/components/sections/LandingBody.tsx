import Image from "next/image";
import Link from "next/link";
import { SmartLink } from "@/components/ui/SmartLink";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import type { Picture } from "@/content/images";
import type { Action, Item } from "@/content/types";

type Props = { label: string; title: string; intro: string; image: Picture; sections: Item[]; cta: Action; secondary?: Action };

export function LandingBody({ label, title, intro, image, sections, cta, secondary }: Props) {
  const isChat = (action: Action) => action.href.startsWith("https://wa.me");
  const link = (action: Action, tone: string) => (
    <SmartLink href={action.href} className={`btn ${isChat(action) ? "btn-whatsapp" : tone}`}>
      {isChat(action) && <WhatsAppIcon />} {action.label}
    </SmartLink>
  );
  const button = (
    <div className="landing-actions">
      {link(cta, "btn-lamp")}
      {secondary && link(secondary, "btn-outline-light")}
    </div>
  );

  return (
    <>
      <section className="landing-hero">
        <Image src={image} alt="" fill preload fetchPriority="high" sizes="100vw" quality={60} />
        <div className="container landing-hero-body">
          <nav aria-label="Ruta de navegación"><Link href="/">Inicio</Link> / <span>{label}</span></nav>
          <h1>{title}</h1>
          <p>{intro}</p>
          {button}
        </div>
      </section>
      <section className="section">
        <div className="container">
          <ol className="step-list">
            {sections.map((section) => (
              <li key={section.title}><h2>{section.title}</h2><p>{section.text}</p></li>
            ))}
          </ol>
          <div className="landing-cta">
            <h2>¿Revisamos tu caso?</h2>
            {button}
          </div>
        </div>
      </section>
    </>
  );
}
