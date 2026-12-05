import Image from "next/image";
import brokerMark from "@/assets/exp-realty-logo.png";
import { SmartLink } from "@/components/ui/SmartLink";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import type { NavLink } from "@/config/site";

type Props = {
  brand: string; name: string; tagline: string; legal: string;
  columns: { title: string; links: NavLink[] }[];
  contact: { whatsappHref: string; phoneHref: string; phoneLabel: string; email: string };
  legalLinks: NavLink[];
};

export function Footer({ brand, name, tagline, legal, columns, contact, legalLinks }: Props) {
  return (
    <footer className="footer">
      <div className="container footer-cta">
        <h2>¿Listo para mover tu propiedad?</h2>
        <a href={contact.whatsappHref} className="menu-cta" target="_blank" rel="noopener"><WhatsAppIcon /> Escribir por WhatsApp</a>
      </div>
      <div className="container footer-columns">
        <div className="footer-about">
          <Image src={brokerMark} alt="Powered by eXp Realty" sizes="120px" className="footer-mark" />
          <strong>{brand}</strong>
          <p>{name} · {tagline}</p>
          <a href={contact.phoneHref}>{contact.phoneLabel}</a>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </div>
        {columns.map(({ title, links }) => (
          <nav key={title} aria-label={title}>
            <h3>{title}</h3>
            {links.map(({ label, href }) => <SmartLink key={href} href={href}>{label}</SmartLink>)}
          </nav>
        ))}
      </div>
      <div className="container footer-legal">
        <p>© {new Date().getFullYear()} {name}. {legal} Algunas imágenes son ilustrativas.</p>
        <div>{legalLinks.map(({ label, href }) => <SmartLink key={href} href={href}>{label}</SmartLink>)}</div>
      </div>
    </footer>
  );
}
