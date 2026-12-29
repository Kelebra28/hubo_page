import { documentsPost } from "./documentos";
import { taxPost } from "./isr";
import { rentOrSellPost } from "./rentarOVender";
import { rentLawPost } from "./rentas";
import { landPost } from "./terrenos";
import type { Post } from "./types";
import { valuePost } from "./valor";

export type { Post } from "./types";

export const posts: Post[] = [rentLawPost, rentOrSellPost, documentsPost, taxPost, valuePost, landPost];

export const postPath = ({ slug }: Post) => `/blog/${slug}/`;

export const toPostCard = (post: Post) => ({
  title: post.title,
  text: post.excerpt,
  href: postPath(post),
  image: post.cover,
});
