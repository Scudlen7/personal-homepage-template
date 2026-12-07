"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight } from "lucide-react";
import type { Messages } from "@/data/messages";
import { localizedPath, type Locale } from "@/lib/locale";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { LanguageSelect } from "@/components/language-select";
import {
  Dialog, DialogClose, DialogContent, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";

type HeaderLabels = Pick<Messages, "home" | "mainNav" | "mobileNav" | "contact" | "openMenu" | "closeMenu" | "siteMenu" | "language">;

export function SiteHeader({ name, alternateName, locale, nav, labels, isNotFound }: {
  name: string;
  alternateName: string;
  locale: Locale;
  nav: { label: string; href: string }[];
  labels: HeaderLabels;
  isNotFound: boolean;
}) {
  const pathname = usePathname() || "/";
  const home = localizedPath(locale, "/");
  const contact = `${localizedPath(locale, "/about")}#elsewhere`;
  const currentPath = localizedPath(locale, pathname);
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);

  function isActive(href: string) {
    return !isNotFound && (href === home ? currentPath === home : currentPath.startsWith(href));
  }

  /* Nav background: after 80px of scroll it becomes a translucent blur. */
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Close the phone menu on route change. */
  React.useEffect(() => {
    setOpen(false);
  }, [pathname]);

  React.useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 64rem)");
    const closeOnDesktop = () => {
      if (desktop.matches) setOpen(false);
    };
    closeOnDesktop();
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, [open]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50",
          "transition-[background-color,backdrop-filter,border-color] duration-[250ms] ease-out",
          scrolled
            ? "border-b border-border/70 bg-background/75 backdrop-blur-md supports-backdrop-filter:bg-background/60"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <div className="container-page flex h-16 items-center justify-between gap-3 lg:h-20 lg:gap-4">
          <Link
            href={home}
            className="group flex min-w-0 flex-wrap items-baseline gap-x-2 rounded-sm"
            aria-label={`${name} — ${labels.home}`}
            prefetch={false}
          >
            <span className="text-lg font-semibold tracking-[-0.01em]">
              {name}
            </span>
            <span className="label-mono hidden lg:inline">
              {alternateName}
            </span>
          </Link>

          {/* Desktop navigation */}
          <nav aria-label={labels.mainNav} className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {nav.map((link) => {
                const active = isActive(link.href);
                return (
                  <li key={link.href} className="relative">
                    <Link
                      href={link.href}
                      prefetch={false}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "relative block rounded-full px-3.5 py-2 text-base transition-colors duration-[220ms] ease-out",
                        active
                          ? "bg-primary/[0.08] font-medium text-foreground"
                          : "text-muted-foreground hover:text-foreground",
                      )}
                    >
                      <span className="relative">{link.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Button asChild variant="outline" size="sm" className="hidden lg:inline-flex">
              <Link href={contact} prefetch={false}>
                {labels.contact}
                <ArrowRight aria-hidden />
              </Link>
            </Button>

            <LanguageSelect locale={locale} label={labels.language} isNotFound={isNotFound} />
            <DialogTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden" aria-label={labels.openMenu}>
                <Menu aria-hidden />
              </Button>
            </DialogTrigger>
          </div>
        </div>
      </header>

      <DialogContent
        aria-describedby={undefined}
        className="top-0 left-0 z-[60] flex h-dvh max-w-none translate-x-0 translate-y-0 flex-col gap-0 overflow-y-auto rounded-none p-0 shadow-none data-[state=closed]:animate-none data-[state=open]:animate-none sm:max-w-none lg:hidden"
        showCloseButton={false}
      >
        <div className="container-page flex min-h-16 items-center justify-between border-b border-border/70">
          <DialogTitle className="sr-only">{labels.siteMenu}</DialogTitle>
          <span className="text-lg font-semibold">{name}</span>
          <DialogClose asChild>
            <Button variant="ghost" size="icon" aria-label={labels.closeMenu}>
              <X aria-hidden />
            </Button>
          </DialogClose>
        </div>
        <nav aria-label={labels.mobileNav} className="container-page flex flex-1 flex-col pt-8 pb-12">
          <ul className="flex flex-col">
            {nav.map((link) => (
              <li
                key={link.href}
                className="border-b border-border/60"
              >
                <Link
                  href={link.href}
                  prefetch={false}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className="flex items-baseline justify-between py-5 text-3xl tracking-[-0.02em] aria-[current=page]:text-primary"
                >
                  <span>{link.label}</span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-auto pt-10">
            <Button asChild size="lg" className="w-full">
              <Link href={contact} prefetch={false} onClick={() => setOpen(false)}>
                {labels.contact}
                <ArrowRight aria-hidden />
              </Link>
            </Button>
          </div>
        </nav>
      </DialogContent>
    </Dialog>
  );
}
