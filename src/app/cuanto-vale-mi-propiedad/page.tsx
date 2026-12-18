import { PageShell } from "@/components/layout/PageShell";
import { FaqList } from "@/components/sections/FaqList";
import { LeadPanel } from "@/components/sections/LeadPanel";
import { Proof } from "@/components/sections/Proof";
import { StepForm } from "@/components/sections/StepForm";
import { JsonLd } from "@/components/ui/JsonLd";
import { valuationMethod } from "@/content/landings";
import { valuationCopy as copy, valuationFaqs, valuationPath, valuationSteps } from "@/content/valuation";
import { serviceSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({ title: copy.metaTitle, description: copy.description, path: valuationPath });

export default function ValuationPage() {
  return (
    <PageShell whatsappMessage={copy.message}>
      <JsonLd data={serviceSchema({ name: copy.label, label: copy.label, description: copy.description, path: valuationPath, faqs: valuationFaqs })} />
      <LeadPanel eyebrow={copy.eyebrow} title={copy.title} intro={copy.intro} next={copy.next}>
        <StepForm steps={valuationSteps} greeting={copy.message} privacyHref="/aviso-de-privacidad/" />
      </LeadPanel>
      <Proof heading={valuationMethod.heading} items={valuationMethod.items} />
      <FaqList heading={copy.faq} items={valuationFaqs} />
    </PageShell>
  );
}
