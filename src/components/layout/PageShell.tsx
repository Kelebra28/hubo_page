import type { ReactNode } from "react";
import { footerNav, mainNav, site, type NavLink } from "@/config/site";
import { whatsappUrl } from "@/lib/whatsapp";
import { Footer } from "./Footer";
import { Header } from "./Header";

type Props = {
  children: ReactNode; whatsappMessage: string; contactHref?: string;
  footerLinks?: NavLink[]; tagline?: string; legal?: string;
};

export function PageShell({
  children,
  whatsappMessage,
  contactHref = "/#contacto",
  footerLinks = footerNav,
  tagline = "Asesor inmobiliario en CDMX · Powered by eXp Realty México",
  legal = "Sitio personal de asesoría inmobiliaria orientado a confianza, posicionamiento y contacto directo.",
}: Props) {
  return (
    <>
      <a className="floating-whatsapp" href={whatsappUrl(whatsappMessage)} target="_blank" rel="noopener">WhatsApp</a>
      <Header name={site.name} links={mainNav} contactHref={contactHref} />
      <main>{children}</main>
      <Footer links={footerLinks} tagline={tagline} legal={legal} />
    </>
  );
}
