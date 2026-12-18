import type { ReactNode } from "react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { footerColumns, headerAction, headerNav, legalLinks } from "@/config/nav";
import { site } from "@/config/site";
import { whatsappUrl } from "@/lib/whatsapp";
import { CookieNotice } from "./CookieNotice";
import { Footer } from "./Footer";
import { Header } from "./Header";

type Props = {
  children: ReactNode; whatsappMessage: string;
  tagline?: string; legal?: string;
};

export function PageShell({
  children,
  whatsappMessage,
  tagline = "Asesor inmobiliario en CDMX · Powered by eXp Realty México",
  legal = "Asesor inmobiliario independiente respaldado por eXp Realty México.",
}: Props) {
  const contactHref = whatsappUrl(whatsappMessage);
  return (
    <>
      <a className="floating-whatsapp" href={contactHref} target="_blank" rel="noopener" aria-label="Enviar mensaje por WhatsApp">
        <WhatsAppIcon size={30} />
      </a>
      <Header name={site.name} tagline={`${site.brand} · eXp Realty`} items={headerNav} action={headerAction} />
      <main>{children}</main>
      <Footer
        brand={site.brand}
        name={site.name}
        tagline={tagline}
        legal={legal}
        columns={footerColumns}
        legalLinks={legalLinks}
        action={headerAction}
        contact={{ whatsappHref: contactHref, phoneHref: `tel:${site.phone}`, phoneLabel: site.phoneLabel, email: site.email }}
      />
      <CookieNotice privacyHref="/politica-de-cookies/" />
    </>
  );
}
