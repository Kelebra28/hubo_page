import { landingImages } from "./images";
import { landings, type Landing } from "./landings";

export const toCard = ({ slug, label, description }: Landing) => ({
  title: label,
  text: description,
  href: `/${slug}/`,
  image: landingImages[slug],
});

export const cardsOf = (group: Landing["group"]) => landings.filter((landing) => landing.group === group).map(toCard);

type Path = { title: string; text: string; slug: string };

export const toPathCard = ({ title, text, slug }: Path) => ({ title, text, href: `/${slug}/`, image: landingImages[slug] });
