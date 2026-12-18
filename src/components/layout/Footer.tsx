import Image from "next/image";
import brokerMark from "@/assets/exp-realty-logo.png";
import { BrandMark } from "@/components/ui/BrandMark";
import { RootsLine } from "@/components/ui/RootsLine";
import { SmartLink } from "@/components/ui/SmartLink";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import type { NavLink } from "@/config/site";

type Props = {
  brand: string; name: string; tagline: string; legal: string;
  columns: { title: string; links: NavLink[] }[];
  contact: { whatsappHref: string; phoneHref: string; phoneLabel: string; email: string };
  legalLinks: NavLink[];
  action: NavLink;
};

export function Footer({ brand, name, tagline, legal, columns, contact, legalLinks, action }: Props) {
  return (
    <footer className="footer">
      <div className="container footer-cta">
        <h2>¿Pensando en vender tu propiedad?</h2>
        <div className="footer-cta-actions">
          <SmartLink href={action.href} className="btn btn-lamp">{action.label}</SmartLink>
          <a href={contact.whatsappHref} className="btn btn-whatsapp" target="_blank" rel="noopener"><WhatsAppIcon /> Escribir por WhatsApp</a>
        </div>
      </div>
      <RootsLine className="footer-roots" />
      <div className="container footer-columns">
        <div className="footer-about">
          <BrandMark className="footer-brand" />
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
        <Image src={brokerMark} alt="Powered by eXp Realty" sizes="120px" className="footer-mark" />
        <div>{legalLinks.map(({ label, href }) => <SmartLink key={href} href={href}>{label}</SmartLink>)}</div>
      </div>
    </footer>
  );
}
