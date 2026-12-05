import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Faq, Heading } from "@/content/types";

export function FaqList({ heading, items }: { heading: Heading; items: Faq[] }) {
  return (
    <section className="section faq-section" id="faq">
      <div className="container faq-layout">
        <SectionHeading {...heading} />
        <div className="faq-list">
          {items.map(({ question, answer }) => (
            <details className="faq-item" key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
