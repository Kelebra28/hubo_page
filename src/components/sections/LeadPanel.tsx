import type { ReactNode } from "react";
import { RootsLine } from "@/components/ui/RootsLine";

type Props = { eyebrow: string; title: string; intro: string; next: { eyebrow: string; steps: string[] }; children: ReactNode };

export function LeadPanel({ eyebrow, title, intro, next, children }: Props) {
  return (
    <section className="lead-panel">
      <RootsLine className="lead-roots" />
      <div className="container lead-grid">
        <div className="lead-copy">
          <p className="section-mini-title">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="lead-intro">{intro}</p>
          <p className="section-mini-title">{next.eyebrow}</p>
          <ol className="lead-next">{next.steps.map((item) => <li key={item}>{item}</li>)}</ol>
        </div>
        {children}
      </div>
    </section>
  );
}
