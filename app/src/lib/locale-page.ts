import { notFound } from "next/navigation";
import { getContent } from "@/data/content";
import { defaultLocale, locales, localeSegments, localizedPath, type Locale } from "./locale";

export type LocalePageParams = { locale?: string };

export const shareImage = "/opengraph-image.jpg";

export function staticContentParams(entries: { slug: string }[]) {
  // shortcut: static export requires a slug even for an empty collection, remove this fallback when Next.js supports empty exports.
  return entries.length ? entries.map(({ slug }) => ({ slug })) : [{ slug: "__empty__" }];
}

export function pageOpenGraph(locale: Locale, pathname: string, title: string, description: string) {
  return {
    title,
    description,
    url: localizedPath(locale, pathname),
    siteName: getContent(locale).site.name,
    images: [shareImage],
  };
}

export function getPageLocale(segment?: string) {
  if (segment === undefined) return defaultLocale;
  return locales.find((locale) => localeSegments[locale] === segment) ?? notFound();
}

export function pageAlternates(locale: Locale, pathname: string) {
  return {
    canonical: localizedPath(locale, pathname),
    languages: {
      ...Object.fromEntries(locales.map((language) => [language, localizedPath(language, pathname)])),
      "x-default": localizedPath(defaultLocale, pathname),
    },
  };
}
