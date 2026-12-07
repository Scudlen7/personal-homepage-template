import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Mail, AtSign, Link2, Globe, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { getContent } from "@/data/content";
import { localizedPath } from "@/lib/locale";
import { getPageLocale, pageAlternates, pageOpenGraph, type LocalePageParams } from "@/lib/locale-page";

type Props = { params: Promise<LocalePageParams> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = getPageLocale((await params).locale);
  const { site, messages } = getContent(locale);
  return {
    title: messages.about,
    description: site.about.lead,
    alternates: pageAlternates(locale, "/about"),
    openGraph: pageOpenGraph(locale, "/about", messages.about, site.about.lead),
  };
}

const icons: Record<string, React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>> = {
  Mail,
  AtSign,
  Link2,
  Globe,
};

export default async function AboutPage({ params }: Props) {
  const locale = getPageLocale((await params).locale);
  const { site, messages } = getContent(locale);
  return (
    <div className="container-page pt-32 pb-8 md:pt-44">
      <header className="grid gap-10 md:grid-cols-[1.3fr_1fr] md:items-end">
        <div>
          <p className="label-mono">{messages.about}</p>
          <h1 className="mt-4 text-display font-medium text-balance">{site.about.title}</h1>
        </div>
        <p className="max-w-[44ch] text-lg leading-relaxed text-muted-foreground md:text-xl">{site.about.lead}</p>
      </header>

      <section className="mt-12 grid gap-10 md:mt-16 md:grid-cols-[1fr_1.25fr] md:gap-16">
        <div className="space-y-4">
          <p className="label-mono">{messages.now}</p>
          <ul className="space-y-3 text-base">
            <li className="flex items-baseline justify-between gap-4 border-b border-border/60 pb-3">
              <span className="text-muted-foreground">{messages.basedIn}</span>
              <span>{site.location}</span>
            </li>
            <li className="flex items-baseline justify-between gap-4 border-b border-border/60 pb-3">
              <span className="text-muted-foreground">{messages.role}</span>
              <span>{site.role}</span>
            </li>
            <li className="flex items-baseline justify-between gap-4 border-b border-border/60 pb-3">
              <span className="text-muted-foreground">{messages.status}</span>
              <span className="text-primary">{site.available}</span>
            </li>
          </ul>
        </div>

        <div className="max-w-[62ch] space-y-5">
          {site.about.paragraphs.map((p, i) => (
            <p key={i} className="text-[1.0625rem] leading-relaxed text-foreground/85">
              {p}
            </p>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section className="mt-16 md:mt-24" aria-labelledby="skills">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border/70 pb-4">
          <h2 id="skills" className="text-headline font-medium">
            {messages.skills}
          </h2>
        </div>
        <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {site.about.skills.map((group) => (
            <div key={group.group}>
              <p className="label-mono">{group.group}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item}>
                    <span className="lift inline-block rounded-full bg-muted px-3 py-1.5 text-[0.8125rem] motion-safe:hover:-translate-y-0.5 hover:bg-secondary hover:text-primary">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="mt-16 md:mt-24" aria-labelledby="timeline">
        <h2 id="timeline" className="text-headline font-medium">
          {messages.history}
        </h2>
        <ol className="mt-8 divide-y divide-border/70 border-y border-border/70">
          {site.about.timeline.map((entry) => (
            <li key={entry.year} className="grid gap-1 py-5 sm:grid-cols-[10rem_1fr] sm:items-baseline sm:gap-6">
              <p className="label-mono">{entry.year}</p>
              <p className="text-[1.0625rem]">
                {entry.title}
                <span className="text-muted-foreground"> — {entry.place}</span>
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* Social */}
      <section className="mt-16 md:mt-24" aria-labelledby="elsewhere">
        <div className="rounded-[12px] bg-secondary/70 px-6 py-10 md:px-12 md:py-14">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div className="max-w-[36ch]">
              <p className="label-mono">{messages.contact}</p>
              <h2 id="elsewhere" className="mt-3 scroll-mt-24 text-headline font-medium">
                {messages.letsTalk}
              </h2>
              <p className="mt-3 text-muted-foreground">
                {site.about.contactNote}
              </p>
            </div>
            <Button asChild size="lg">
              <a href={`mailto:${site.email}`}>
                {site.email}
                <ArrowUpRight aria-hidden />
              </a>
            </Button>
          </div>

          <ul className="mt-10 grid gap-3 empty:hidden sm:grid-cols-2 lg:grid-cols-4">
            {site.socials.filter((social) => social.icon !== "Mail").map((s) => {
              const Icon = icons[s.icon] ?? Mail;
              return (
                <li key={s.label}>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <a
                        href={s.href}
                        className="lift group flex items-center justify-between gap-3 rounded-[12px] bg-background px-4 py-3 text-base motion-safe:hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-28px_rgba(26,26,26,0.35)]"
                      >
                        <span className="flex items-center gap-2.5">
                          <Icon aria-hidden className="size-4 text-primary" />
                          {s.label}
                        </span>
                        <ArrowUpRight
                          aria-hidden
                          className="size-3.5 text-muted-foreground transition-transform duration-[240ms] ease-out motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
                        />
                      </a>
                    </TooltipTrigger>
                    <TooltipContent sideOffset={8}>{s.value}</TooltipContent>
                  </Tooltip>
                </li>
              );
            })}
          </ul>

          <Button asChild variant="ghost" size="sm" className="mt-8">
            <Link href={localizedPath(locale, "/projects")}>
              {messages.seeProjects}
              <ArrowRight aria-hidden />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
