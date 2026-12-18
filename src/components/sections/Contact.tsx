import type { ReactNode } from "react";
import Image from "next/image";
import { RootsLine } from "@/components/ui/RootsLine";
import { site } from "@/config/site";
import type { Picture } from "@/content/images";
import type { Heading } from "@/content/types";
import { whatsappUrl } from "@/lib/whatsapp";

type Props = { heading: Required<Heading>; portrait: Picture; children: ReactNode };

export function Contact({ heading, portrait, children }: Props) {
  return (
    <section className="section contact-section" id="contacto">
      <div className="container contact-grid">
        <aside className="contact-person">
          <figure className="contact-portrait">
            <Image src={portrait} alt="Hugo Basurto" placeholder="blur" sizes="(max-width: 980px) 70vw, 440px" />
            <figcaption>
              <b>{site.name}</b>
              <span>Asesor inmobiliario · eXp Realty México</span>
            </figcaption>
          </figure>
          <RootsLine className="contact-roots" />
          <p className="contact-promise">Te responde Hugo en persona.</p>
          <ul className="contact-channels">
            <li><a href={`tel:${site.phone}`}>Llamar al {site.phoneLabel}</a></li>
            <li><a href={whatsappUrl()} target="_blank" rel="noopener">Abrir WhatsApp</a></li>
          </ul>
        </aside>
        <div className="contact-main">
          <p className="section-mini-title">{heading.eyebrow}</p>
          <h2>{heading.title}</h2>
          <p className="contact-lede">{heading.text}</p>
          {children}
        </div>
      </div>
    </section>
  );
}
