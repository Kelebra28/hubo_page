import { PageShell } from "@/components/layout/PageShell";
import { Backing } from "@/components/sections/Backing";
import { BrandTrust } from "@/components/sections/BrandTrust";
import { Contact } from "@/components/sections/Contact";
import { ContactForm } from "@/components/sections/ContactForm";
import { DarkBand } from "@/components/sections/DarkBand";
import { Editorial } from "@/components/sections/Editorial";
import { FaqList } from "@/components/sections/FaqList";
import { Proof } from "@/components/sections/Proof";
import { Services } from "@/components/sections/Services";
import { TeamHero } from "@/components/sections/TeamHero";
import { JsonLd } from "@/components/ui/JsonLd";
import { teamFooterNav } from "@/config/site";
import { concerns, faqs, formOptions, proof, services } from "@/content/team";
import { teamCopy as copy, teamWhatsapp } from "@/content/teamCopy";
import { teamSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Únete al Equipo de Hugo Basurto | Crece como Asesor Inmobiliario en CDMX",
  description: "Únete al equipo de Hugo Basurto dentro de eXp Realty México. Una oportunidad para asesores inmobiliarios que buscan estructura, respaldo, visión profesional y crecimiento en CDMX.",
  path: "/unete-equipo/",
});

export default function TeamPage() {
  return (
    <PageShell
      whatsappMessage={teamWhatsapp}
      contactHref="#contacto"
      footerLinks={teamFooterNav}
      tagline="Equipo inmobiliario · Powered by eXp Realty México"
      legal="Página orientada a atracción de asesores y crecimiento profesional dentro de eXp Realty México."
    >
      <JsonLd data={teamSchema(faqs)} />
      <TeamHero {...copy.hero} />
      <Editorial {...copy.why} />
      <BrandTrust {...copy.brand} />
      <Services heading={copy.profiles} items={services} />
      <Proof heading={copy.proof} items={proof} />
      <DarkBand {...copy.difference} items={concerns} />
      <Backing {...copy.backing} />
      <FaqList heading={copy.faq} items={faqs} />
      <Contact heading={copy.contact}>
        <ContactForm label="Interés principal" options={formOptions} placeholder="Cuéntale a Hugo qué te interesa y cuál es tu perfil" />
      </Contact>
    </PageShell>
  );
}
