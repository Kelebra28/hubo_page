import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Action, Heading, Item } from "@/content/types";

type Props = { id?: string; heading: Heading; items: Required<Item>[]; action: Action };

export function TypePicker({ id, heading, items, action }: Props) {
  return (
    <section className="section type-picker" id={id}>
      <div className="container">
        <SectionHeading {...heading} />
        <ul className="type-grid">
          {items.map(({ title, text, href }) => (
            <li key={title}>
              <Link href={href}>
                <h3>{title}</h3>
                <p>{text}</p>
                <span aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
        <Link href={action.href} className="btn btn-lamp type-action">{action.label}</Link>
      </div>
    </section>
  );
}
