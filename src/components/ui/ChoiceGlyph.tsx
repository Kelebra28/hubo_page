import type { ChoiceIcon } from "@/content/types";

const paths: Record<ChoiceIcon, string> = {
  sell: "M4 15 16 5l12 10M7 13v14h18V13M13 27v-7h6v7",
  rent: "M6 16a5 5 0 1 0 10 0a5 5 0 1 0-10 0M16 16h12M24 16v4M28 16v3",
  buy: "M6 14a8 8 0 1 0 16 0a8 8 0 1 0-16 0M20 20l7 7",
  team: "M7 11a4 4 0 1 0 8 0a4 4 0 1 0-8 0M19 12a3 3 0 1 0 6 0a3 3 0 1 0-6 0M4 26c0-5 3-8 7-8s7 3 7 8M18 26c0-4 2-6 4-6s5 2 5 6",
  info: "M4 16a12 12 0 1 0 24 0a12 12 0 1 0-24 0M16 14v8M16 10v.5",
  start: "M16 28V14M16 14c0-5 4-8 9-8 0 5-4 8-9 8ZM16 18c0-4-3-7-8-7 0 4 3 7 8 7Z",
};

export function ChoiceGlyph({ icon }: { icon: ChoiceIcon }) {
  return (
    <svg className="choice-glyph" viewBox="0 0 32 32" aria-hidden="true">
      <path d={paths[icon]} />
    </svg>
  );
}
