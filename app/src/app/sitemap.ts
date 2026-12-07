import type { MetadataRoute } from "next";
import { isDemoSite, posts, projects, site } from "@/data/site";
import { locales, localizedPath } from "@/lib/locale";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  if (isDemoSite) return [];

  const paths = [
    "/", "/projects", "/blog", "/about",
    ...projects.map((project) => `/projects/${project.slug}`),
    ...posts.map((post) => `/blog/${post.slug}`),
  ];

  return paths.flatMap((path) => locales.map((locale) => ({
    url: new URL(localizedPath(locale, path), site.url).href,
  })));
}
