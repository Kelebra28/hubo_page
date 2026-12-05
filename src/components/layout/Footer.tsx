import Image from "next/image";
import brokerMark from "@/assets/exp-realty-logo.png";
import { SmartLink } from "@/components/ui/SmartLink";
import { site, type NavLink } from "@/config/site";
import { landings } from "@/content/landings";
import { whatsappUrl } from "@/lib/whatsapp";

export function Footer({ links, tagline, legal }: { links: NavLink[]; tagline: string; legal: string }) {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <span className="footer-logo"><Image src={brokerMark} alt="Powered by eXp Realty" sizes="80px" /></span>
          <div><strong>{site.name}</strong><p>{tagline}</p></div>
        </div>
        <div className="footer-column">
          <h3>Secciones</h3>
          {links.map(({ label, href }) => <SmartLink key={href} href={href}>{label}</SmartLink>)}
          <SmartLink href={site.privacyPath}>Aviso de Privacidad</SmartLink>
        </div>
        <div className="footer-column">
          <h3>Contacto</h3>
          <a href={`tel:${site.phone}`}>{site.phoneLabel}</a>
          <SmartLink href={whatsappUrl()}>WhatsApp directo</SmartLink>
          <span>Ciudad de México</span>
        </div>
      </div>
      <nav className="container footer-landings" aria-label="Servicios y zonas">
        {landings.map(({ slug, label }) => <SmartLink key={slug} href={`/${slug}/`}>{label}</SmartLink>)}
      </nav>
      <div className="container footer-bottom"><p>© {new Date().getFullYear()} {site.name}. {legal}</p></div>
    </footer>
  );
}
