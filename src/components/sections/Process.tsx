import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Heading } from "@/content/types";

type Props = { heading: Heading; items: { tag: string; title: string; steps: string[] }[] };

export function Process({ heading, items }: Props) {
  return (
    <section className="section process-section">
      <div className="container">
        <SectionHeading {...heading} />
        <div className="process-grid">
          {items.map(({ tag, title, steps }) => (
            <article className="process-card reveal" key={tag}>
              <span className="process-step">{tag}</span>
              <h3>{title}</h3>
              <ol>{steps.map((step) => <li key={step}>{step}</li>)}</ol>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
