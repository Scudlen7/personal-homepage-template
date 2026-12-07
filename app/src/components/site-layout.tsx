import type { Metadata } from "next";
import localFont from "next/font/local";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { getContent } from "@/data/content";
import { isDemoSite } from "@/data/site";
import { localizedPath, type Locale } from "@/lib/locale";
import { pageAlternates, pageOpenGraph, shareImage } from "@/lib/locale-page";
import "@/app/globals.css";

/*
 * Fonts are loaded through next/font from files that ship with the project,
 * so the site never waits on Google Fonts. Same two families as specified:
 * Inter for text, JetBrains Mono for code.
 */
const inter = localFont({
  src: [
    { path: "../fonts/inter-400.woff2", weight: "400", style: "normal" },
    { path: "../fonts/inter-500.woff2", weight: "500", style: "normal" },
    { path: "../fonts/inter-600.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-inter",
  display: "swap",
  preload: false,
  fallback: ["ui-sans-serif", "system-ui", "Segoe UI", "Arial", "sans-serif"],
});

const jetbrains = localFont({
  src: "../fonts/jetbrains-mono-400.woff2",
  variable: "--font-jetbrains",
  display: "swap",
  preload: false,
  fallback: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
});

export function siteMetadata(locale: Locale): Metadata {
  const { site } = getContent(locale);
  return {
    metadataBase: new URL(site.url),
    title: {
      default: `${site.name} — ${site.role}`,
      template: `%s — ${site.name}`,
    },
    description: site.description,
    robots: isDemoSite ? { index: false } : undefined,
    openGraph: { ...pageOpenGraph(locale, "/", `${site.name} — ${site.role}`, site.description), type: "website" },
    twitter: { card: "summary_large_image", images: [shareImage] },
    alternates: pageAlternates(locale, "/"),
  };
}

export function SiteLayout({
  children,
  locale,
  isNotFound = false,
}: { children: React.ReactNode; locale: Locale; isNotFound?: boolean }) {
  const { site, messages } = getContent(locale);
  const nav = [
    { label: messages.home, href: localizedPath(locale, "/") },
    { label: messages.work, href: localizedPath(locale, "/projects") },
    { label: messages.writing, href: localizedPath(locale, "/blog") },
    { label: messages.about, href: localizedPath(locale, "/about") },
  ];

  return (
    <html lang={locale} className={`${inter.variable} ${jetbrains.variable}`}>
      <head>
        {/* Register the navigation opt-in before the browser reveals the new document. */}
        <style>{"@media (prefers-reduced-motion: no-preference) { @view-transition { navigation: auto; } }"}</style>
      </head>
      <body className="flex min-h-dvh flex-col antialiased">
        <a
          href="#main"
          className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:top-4 focus-visible:left-4 focus-visible:z-100 focus-visible:rounded-md focus-visible:bg-primary focus-visible:px-4 focus-visible:py-2 focus-visible:text-sm focus-visible:text-primary-foreground"
        >
          {messages.skipContent}
        </a>
        <SiteHeader
          name={site.name}
          alternateName={site.nameZh}
          locale={locale}
          nav={nav}
          isNotFound={isNotFound}
          labels={{
            home: messages.home,
            mainNav: messages.mainNav,
            mobileNav: messages.mobileNav,
            contact: messages.contact,
            openMenu: messages.openMenu,
            closeMenu: messages.closeMenu,
            siteMenu: messages.siteMenu,
            language: messages.language,
          }}
        />
        <main id="main" tabIndex={-1} className="flex-1">
          {children}
        </main>
        <SiteFooter site={site} messages={messages} nav={nav} />
      </body>
    </html>
  );
}
