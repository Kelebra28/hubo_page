import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Heading, Item } from "@/content/types";

export function Process({ heading, steps }: { heading: Heading; steps: Item[] }) {
  return (
    <section className="section process-section">
      <div className="container process-layout">
        <SectionHeading {...heading} />
        <ol className="process-list">
          {steps.map(({ title, text }) => (
            <li key={title}><h3>{title}</h3><p>{text}</p></li>
          ))}
        </ol>
      </div>
    </section>
  );
}
