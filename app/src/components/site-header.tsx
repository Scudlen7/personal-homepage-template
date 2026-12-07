"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import { LanguageSelect } from "@/components/language-select";
import { GlassButton } from "@/components/liquid-glass/glass-button";
import { GlassCard } from "@/components/liquid-glass/glass-card";
import {
  GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger,
} from "@/components/liquid-glass/glass-dialog";
import type { Messages } from "@/data/messages";
import { localizedPath, type Locale } from "@/lib/locale";
import { cn } from "@/lib/utils";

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
  const [open, setOpen] = React.useState(false);

  function isActive(href: string) {
    return !isNotFound && (href === home ? currentPath === home : currentPath.startsWith(href));
  }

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
    <GlassDialog open={open} onOpenChange={setOpen}>
      <header className="pointer-events-none fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-5 lg:px-8">
        <GlassCard
          tint={0.76}
          className="pointer-events-auto relative isolate mx-auto flex min-h-16 max-w-[69rem] items-center justify-between gap-2 rounded-[2rem] px-3 sm:px-4 lg:px-5"
        >
          <Link
            href={home}
            className="flex min-w-0 items-baseline gap-x-2 rounded-sm text-foreground"
            aria-label={`${name} — ${labels.home}`}
            prefetch={false}
          >
            <span className="truncate text-base font-semibold tracking-tight sm:text-lg">
              {name}
            </span>
            <span className="label-mono hidden whitespace-nowrap xl:inline">
              {alternateName}
            </span>
          </Link>

          <nav aria-label={labels.mainNav} className="hidden lg:block">
            <ul className="flex items-center gap-2">
              {nav.map((link) => {
                const active = isActive(link.href);
                return (
                  <li key={link.href}>
                    <GlassButton
                      asChild
                      size="lg"
                      material={active ? "tinted" : "clear"}
                      className={cn("px-3! xl:px-4!", active && "bg-secondary text-primary")}
                    >
                      <Link href={link.href} prefetch={false} aria-current={active ? "page" : undefined}>
                        {link.label}
                      </Link>
                    </GlassButton>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <GlassButton asChild size="lg" material="tinted" icon={<ArrowRight aria-hidden />} className="hidden! bg-primary px-4! text-primary-foreground lg:inline-flex!">
              <Link href={contact} prefetch={false}>
                {labels.contact}
              </Link>
            </GlassButton>

            <LanguageSelect locale={locale} label={labels.language} isNotFound={isNotFound} />
            <GlassDialogTrigger size="lg" icon={<Menu aria-hidden />} className="w-12 px-0! lg:hidden" aria-label={labels.openMenu} />
          </div>
        </GlassCard>
      </header>

      <GlassDialogContent tint={0.92} className="lg:hidden">
        <div className="flex items-center justify-between gap-3">
          <GlassDialogTitle className="sr-only">{labels.siteMenu}</GlassDialogTitle>
          <span className="text-lg font-semibold text-foreground">{name}</span>
          <GlassDialogClose aria-label={labels.closeMenu} className="w-12 px-0!">
            <X aria-hidden />
          </GlassDialogClose>
        </div>
        <nav aria-label={labels.mobileNav} className="min-h-0 overflow-y-auto px-1 pt-1 pb-2">
          <ul className="flex flex-col gap-2">
            {nav.map((link) => {
              const active = isActive(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    prefetch={false}
                    onNavigate={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex min-h-12 items-center rounded-full px-5 font-medium focus-visible:rounded-full focus-visible:outline-offset-[-2px]",
                      active ? "bg-secondary text-primary" : "text-foreground hover:bg-secondary/75",
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mt-4">
            <Link
              href={contact}
              prefetch={false}
              onNavigate={() => setOpen(false)}
              className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-5 font-semibold text-primary-foreground hover:bg-primary/90 focus-visible:rounded-full"
            >
              {labels.contact}
              <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>
        </nav>
      </GlassDialogContent>
    </GlassDialog>
  );
}
