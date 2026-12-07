import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CoverPlaceholder } from "@/components/cover-placeholder";
import { getContent } from "@/data/content";
import { projects as sourceProjects } from "@/data/site";
import { localizedPath } from "@/lib/locale";
import { getPageLocale, pageAlternates, pageOpenGraph, staticContentParams, type LocalePageParams } from "@/lib/locale-page";

type Props = { params: Promise<LocalePageParams & { slug: string }> };

export function generateStaticParams() {
  return staticContentParams(sourceProjects);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, locale: segment } = await params;
  const locale = getPageLocale(segment);
  const { projects, messages } = getContent(locale);
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) return { title: messages.project };
  const path = `/projects/${slug}`;
  return {
    title: project.title,
    description: project.summary,
    alternates: pageAlternates(locale, path),
    openGraph: pageOpenGraph(locale, path, project.title, project.summary),
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug, locale: segment } = await params;
  const locale = getPageLocale(segment);
  const { projects, messages } = getContent(locale);
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) notFound();

  const others = projects.filter((p) => p.slug !== project.slug).slice(0, 2);

  return (
    <article className="container-page pt-28 md:pt-36">
      <Link
        href={localizedPath(locale, "/projects")}
        className="label-mono group inline-flex min-h-11 items-center gap-2 rounded-sm transition-colors duration-[240ms] ease-out hover:text-primary"
      >
        <ArrowLeft
          aria-hidden
          className="size-3.5 transition-transform duration-[240ms] ease-out motion-safe:group-hover:-translate-x-1"
        />
        {messages.allProjects}
      </Link>

      <header className="mt-8 grid gap-8 md:mt-12 md:grid-cols-[1.4fr_1fr] md:items-end">
        <div>
          <p className="label-mono">{messages.project} — {project.year}</p>
          <h1 className="mt-3 text-display font-medium">{project.title}</h1>
        </div>
        <p className="max-w-[44ch] text-base leading-relaxed text-muted-foreground md:text-lg">
          {project.summary}
        </p>
      </header>

      <CoverPlaceholder
        transitionName={`project-${project.slug}-${locale}`}
        from={project.cover.from}
        to={project.cover.to}
        angle={project.cover.angle}
        image={project.image && {
          src: project.image.src,
          alt: typeof project.image.alt === "string" ? project.image.alt : project.image.alt[locale],
        }}
        className="mt-8 aspect-[4/3] max-h-[620px] w-full sm:aspect-[3/2] md:mt-12"
      />

      <section className="mt-10 grid gap-10 border-b border-border/70 pb-12 lg:mt-14 lg:grid-cols-[minmax(17rem,1fr)_2fr] lg:gap-14 lg:pb-16">
        <div className="space-y-4">
          <dl className="rounded-xl bg-secondary/65 px-4 sm:px-6">
            {[{ label: messages.role, value: project.role }, ...project.meta].map((m) => (
              <div key={m.label} className="grid grid-cols-[minmax(4.5rem,0.7fr)_minmax(0,1fr)] items-baseline gap-4 border-b border-border/80 py-3 last:border-b-0">
                <dt className="text-base leading-relaxed text-muted-foreground">{m.label}</dt>
                <dd className="text-base leading-relaxed font-medium">{m.value}</dd>
              </div>
            ))}
          </dl>
          <ul className="flex flex-wrap gap-x-3 gap-y-1 pt-1">
            {project.tags.map((t) => (
              <li
                key={t}
                className="topic-tag"
              >
                {t}
              </li>
            ))}
          </ul>
          {project.link && (
            <Button asChild variant="outline" size="sm">
              <a href={project.link}>
                {messages.visitProject}
                <ArrowUpRight aria-hidden />
              </a>
            </Button>
          )}
        </div>

        <div className="max-w-[62ch] space-y-6">
          {project.body.map((section, i) => (
            <section key={i} className="space-y-4">
              {section.heading && (
                <h2 className="text-title font-medium tracking-[-0.015em]">{section.heading}</h2>
              )}
              {section.paragraphs.map((p, j) => (
                <p key={j} className="text-[1.0625rem] leading-relaxed text-foreground/85">
                  {p}
                </p>
              ))}
            </section>
          ))}
        </div>
      </section>

      <section className="mt-14 md:mt-20" aria-labelledby="next-projects">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="next-projects" className="text-headline font-medium">
            {messages.relatedProjects}
          </h2>
          <Button asChild variant="ghost" size="sm">
            <Link href={`${localizedPath(locale, "/about")}#elsewhere`} prefetch={false}>
              {messages.discussProject}
              <ArrowRight aria-hidden />
            </Link>
          </Button>
        </div>
        <ul className="mt-8 divide-y divide-border/70 border-y border-border/70">
          {others.map((p) => (
            <li key={p.slug} className="group">
              <Link
                href={localizedPath(locale, `/projects/${p.slug}`)}
                className="flex items-center justify-between gap-6 py-6 outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <div>
                  <p className="label-mono">{p.tags.join(" · ")}</p>
                  <p className="mt-1.5 text-title font-medium tracking-[-0.015em] transition-colors duration-[240ms] ease-out group-hover:text-primary">
                    {p.title}
                  </p>
                </div>
                <ArrowUpRight
                  aria-hidden
                  className="size-5 shrink-0 text-muted-foreground transition-[translate,color] duration-[240ms] ease-out motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5 group-hover:text-primary"
                />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
