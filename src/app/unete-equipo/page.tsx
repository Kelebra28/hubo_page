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
import { heroImage, hugoPortrait } from "@/content/images";
import { concerns, faqs, contactChoices, proof, services } from "@/content/team";
import { teamCopy as copy, teamWhatsapp } from "@/content/teamCopy";
import { teamSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Trabaja como asesor inmobiliario con eXp Realty | Hugo Basurto",
  description: "Únete al equipo de Hugo Basurto en eXp Realty México: estructura, acompañamiento directo y respaldo para asesores inmobiliarios en CDMX.",
  path: "/unete-equipo/",
});

export default function TeamPage() {
  return (
    <PageShell
      whatsappMessage={teamWhatsapp}
      tagline="Equipo inmobiliario · Powered by eXp Realty México"
      legal="Asesor inmobiliario independiente respaldado por eXp Realty México."
    >
      <JsonLd data={teamSchema(faqs)} />
      <TeamHero image={heroImage} {...copy.hero} />
      <Editorial {...copy.why} photo={hugoPortrait} />
      <BrandTrust {...copy.brand} />
      <Services heading={copy.profiles} items={services} />
      <Proof heading={copy.proof} items={proof} />
      <DarkBand {...copy.difference} items={concerns} />
      <Backing {...copy.backing} />
      <FaqList heading={copy.faq} items={faqs} />
      <Contact heading={copy.contact} portrait={hugoPortrait}>
        <ContactForm legend="¿Qué te interesa?" choices={contactChoices} privacyHref="/aviso-de-privacidad/" />
      </Contact>
    </PageShell>
  );
}
