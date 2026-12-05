import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Heading, Item } from "@/content/types";

export function Services({ id, heading, items }: { id?: string; heading: Heading; items: Item[] }) {
  return (
    <section className="section services-section" id={id}>
      <div className="container">
        <SectionHeading {...heading} />
        <div className="services-grid">
          {items.map(({ title, text, href }, index) => (
            <article className="service-card reveal" key={title}>
              <span className="service-number">{String(index + 1).padStart(2, "0")}</span>
              <h3>{title}</h3>
              <p>{text}</p>
              {href && <Link href={href} className="link-action">Ver más sobre {title.toLowerCase()}</Link>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
