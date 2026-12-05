import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { routes } from "@/content/routes";

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(({ path, ...entry }) => ({ url: `${site.url}${path}`, ...entry }));
}
