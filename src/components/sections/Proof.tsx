import Image from "next/image";
import brokerLogo from "@/assets/logo_exp.jpeg";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Heading, Item } from "@/content/types";

export function Proof({ heading, items, note }: { heading: Heading; items: Item[]; note?: string }) {
  return (
    <section className="section section-proof">
      <div className="container">
        <SectionHeading {...heading} />
        <div className="proof-grid">
          {items.map(({ title, text }) => (
            <article className="proof-card reveal" key={title}><strong>{title}</strong><span>{text}</span></article>
          ))}
        </div>
        {note && (
          <div className="proof-logo-row reveal">
            <div className="proof-logo-box"><Image src={brokerLogo} alt="eXp Realty logo" sizes="250px" /></div>
            <p>{note}</p>
          </div>
        )}
      </div>
    </section>
  );
}
