import type { Metadata } from "next";
import { ProjectCard } from "@/components/project-card";
import { getContent } from "@/data/content";
import { getPageLocale, pageAlternates, pageOpenGraph, type LocalePageParams } from "@/lib/locale-page";

type Props = { params: Promise<LocalePageParams> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = getPageLocale((await params).locale);
  const { site, messages } = getContent(locale);
  return {
    title: messages.projects,
    description: site.work.description,
    alternates: pageAlternates(locale, "/projects"),
    openGraph: pageOpenGraph(locale, "/projects", messages.projects, site.work.description),
  };
}

export default async function ProjectsPage({ params }: Props) {
  const locale = getPageLocale((await params).locale);
  const { projects, site, messages } = getContent(locale);
  return (
    <div className="container-page pt-32 pb-8 md:pt-44">
      <header className="max-w-3xl">
        <p className="label-mono">{messages.projects}</p>
        <h1 className="mt-4 text-display font-medium">{site.work.title}</h1>
        <p className="mt-6 max-w-[52ch] text-base leading-relaxed text-muted-foreground md:text-lg">
          {site.work.intro}
        </p>
      </header>

      <section aria-label={messages.allProjects} className="mt-14 md:mt-20">
        {projects.length > 0 ? <div className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} locale={locale} />
          ))}
        </div> : <p className="text-base text-muted-foreground">{messages.noProjects}</p>}
      </section>
    </div>
  );
}
