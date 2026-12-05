import { PageShell } from "@/components/layout/PageShell";
import { Backing } from "@/components/sections/Backing";
import { BrandTrust } from "@/components/sections/BrandTrust";
import { Contact } from "@/components/sections/Contact";
import { ContactForm } from "@/components/sections/ContactForm";
import { DarkBand } from "@/components/sections/DarkBand";
import { Editorial } from "@/components/sections/Editorial";
import { FaqList } from "@/components/sections/FaqList";
import { Hero } from "@/components/sections/Hero";
import { Process } from "@/components/sections/Process";
import { Proof } from "@/components/sections/Proof";
import { Showcase } from "@/components/sections/Showcase";
import { VisualGrid } from "@/components/sections/VisualGrid";
import { JsonLd } from "@/components/ui/JsonLd";
import { heroImage } from "@/content/images";
import { cardsOf } from "@/content/cards";
import { concerns, faqs, formOptions, processes, proof } from "@/content/home";
import { homeCopy as copy } from "@/content/homeCopy";
import { homeSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Raíces Hogar Feliz | Hugo Basurto, asesor inmobiliario",
  description: "Hugo Basurto, asesor inmobiliario en Ciudad de México. Te ayudo a comprar, vender, rentar o invertir en bienes raíces con acompañamiento claro, cercano y profesional, respaldado por eXp Realty México.",
  path: "/",
});

export default function HomePage() {
  return (
    <PageShell whatsappMessage="Hola Hugo, quiero información sobre asesoría inmobiliaria">
      <JsonLd data={homeSchema(faqs)} />
      <Hero image={heroImage} {...copy.hero} />
      <Editorial {...copy.about} />
      <BrandTrust {...copy.brand} />
      <VisualGrid images={copy.gallery} />
      <Showcase id="servicios" tone="dark" heading={copy.services} cards={cardsOf("service")} />
      <Showcase id="zonas" layout="wide" heading={copy.zones} cards={cardsOf("zone")} />
      <Proof heading={copy.proof} items={proof} note={copy.proofNote} />
      <DarkBand {...copy.concerns} items={concerns} />
      <Process heading={copy.process} items={processes} />
      <Backing {...copy.backing} />
      <FaqList heading={copy.faq} items={faqs} />
      <Contact heading={copy.contact}>
        <ContactForm label="¿Qué necesitas?" options={formOptions} placeholder="Cuéntale a Hugo qué necesitas" />
      </Contact>
    </PageShell>
  );
}
