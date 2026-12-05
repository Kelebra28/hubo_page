import type { Heading } from "@/content/types";

export function SectionHeading({ eyebrow, title, text, as: Tag = "h2" }: Heading & { as?: "h1" | "h2" }) {
  return (
    <div className="section-heading reveal">
      <p className="section-mini-title">{eyebrow}</p>
      <Tag>{title}</Tag>
      {text && <p>{text}</p>}
    </div>
  );
}
