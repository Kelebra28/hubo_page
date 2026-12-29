import { landings } from "./landings";
import { postPath, posts } from "./posts";
import { valuationPath } from "./valuation";

export const routes = [
  { path: "/", priority: 1 },
  { path: valuationPath, priority: 0.95 },
  ...landings.map(({ slug }) => ({ path: `/${slug}/`, priority: 0.9 })),
  { path: "/unete-equipo/", priority: 0.8 },
  { path: "/blog/", priority: 0.8 },
  { path: "/aviso-de-privacidad/", priority: 0.3 },
  { path: "/politica-de-cookies/", priority: 0.2 },
  ...posts.map((post) => ({ path: postPath(post), priority: 0.9, lastModified: post.modified })),
];
