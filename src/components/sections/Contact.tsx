import type { ReactNode } from "react";
import { site } from "@/config/site";
import type { Heading } from "@/content/types";
import { whatsappUrl } from "@/lib/whatsapp";

export function Contact({ heading, children }: { heading: Required<Heading>; children: ReactNode }) {
  return (
    <section className="section contact-section" id="contacto">
      <div className="container contact-grid">
        <div className="contact-copy reveal">
          <p className="section-mini-title">{heading.eyebrow}</p>
          <h2>{heading.title}</h2>
          <p>{heading.text}</p>
          <ul className="contact-list">
            <li><strong>Teléfono:</strong> <a href={`tel:${site.phone}`}>{site.phoneLabel}</a></li>
            <li><strong>WhatsApp:</strong> <a href={whatsappUrl()} target="_blank" rel="noopener">Enviar mensaje</a></li>
            <li><strong>Zona principal:</strong> Ciudad de México</li>
            <li><strong>Respaldo:</strong> eXp Realty México</li>
          </ul>
        </div>
        {children}
      </div>
    </section>
  );
}
