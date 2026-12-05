import { posts } from "./posts";

export const routes = [
  { path: "/", priority: 1 },
  { path: "/unete-equipo/", priority: 0.8 },
  { path: "/blog/", priority: 0.8 },
  ...posts.map((post) => ({ path: post.path, priority: 0.9, lastModified: post.modified })),
];
