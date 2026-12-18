import { PageShell } from "@/components/layout/PageShell";
import { Backing } from "@/components/sections/Backing";
import { Contact } from "@/components/sections/Contact";
import { ContactForm } from "@/components/sections/ContactForm";
import { DarkBand } from "@/components/sections/DarkBand";
import { Editorial } from "@/components/sections/Editorial";
import { FaqList } from "@/components/sections/FaqList";
import { Hero } from "@/components/sections/Hero";
import { PhotoStrip } from "@/components/sections/PhotoStrip";
import { Process } from "@/components/sections/Process";
import { Proof } from "@/components/sections/Proof";
import { Showcase } from "@/components/sections/Showcase";
import { TypePicker } from "@/components/sections/TypePicker";
import { JsonLd } from "@/components/ui/JsonLd";
import { cardsOf, toPathCard } from "@/content/cards";
import { concerns, faqs, contactChoices, proof, propertyTypes, sellSteps } from "@/content/home";
import { homeCopy as copy } from "@/content/homeCopy";
import { heroImage, hugoPortrait, teamImage } from "@/content/images";
import { valuationMethod } from "@/content/landings";
import { homeSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Asesor inmobiliario para vender tu propiedad en CDMX y Edomex",
  description: "Vende, renta o compra casas, departamentos, terrenos, locales y bodegas en CDMX y Edomex con Hugo Basurto: opinión de valor y acompañamiento hasta la firma.",
  path: "/",
});

export default function HomePage() {
  return (
    <PageShell whatsappMessage={copy.whatsappMessage}>
      <JsonLd data={homeSchema(faqs)} />
      <Hero image={heroImage} {...copy.hero} />
      <TypePicker id="vender" heading={copy.types} items={propertyTypes} action={copy.typesAction} />
      <Editorial {...copy.about} photo={hugoPortrait} />
      <PhotoStrip title={copy.paths.title} cards={copy.paths.items.map(toPathCard)} />
      <Proof heading={valuationMethod.heading} items={valuationMethod.items} />
      <Process heading={copy.process} steps={sellSteps} />
      <DarkBand {...copy.concerns} items={concerns} />
      <Proof heading={copy.proof} items={proof} note={copy.proofNote} />
      <Showcase id="servicios" tone="dark" heading={copy.services} cards={[...cardsOf("service"), { ...copy.team, image: teamImage }]} />
      <Showcase id="zonas" layout="wide" heading={copy.zones} cards={cardsOf("zone")} />
      <Backing {...copy.backing} />
      <FaqList heading={copy.faq} items={faqs} />
      <Contact heading={copy.contact} portrait={hugoPortrait}>
        <ContactForm legend="¿Qué necesitas?" choices={contactChoices} privacyHref="/aviso-de-privacidad/" />
      </Contact>
    </PageShell>
  );
}
