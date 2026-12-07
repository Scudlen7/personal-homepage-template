import Link from "next/link";
import { ArrowRight, ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProjectCard } from "@/components/project-card";
import { PostRow } from "@/components/post-row";
import { getContent } from "@/data/content";
import { localizedPath, type Locale } from "@/lib/locale";

export function HomeView({ locale }: { locale: Locale }) {
  const { site, projects, posts, messages } = getContent(locale);
  const featuredProjects = projects.filter((project) => project.featured).slice(0, 3);
  const recentPosts = posts.slice(0, 3);
  const projectsPath = localizedPath(locale, "/projects");
  const blogPath = localizedPath(locale, "/blog");

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="container-page pt-28 pb-10 md:pt-36 md:pb-14 lg:pt-40">
        <p className="hero-fade label-mono flex items-center gap-2" style={{ ["--d" as string]: "0ms" }}>
          <span className="inline-block size-1.5 rounded-full bg-primary" aria-hidden />
          {site.name} · {site.role}
        </p>

        <h1 className="mt-6 text-display font-medium tracking-[-0.035em] text-balance">
          {site.headline.map((line, i) => (
            <span key={line} className="block overflow-hidden pb-[0.06em]">
              <span
                className="hero-line block"
                style={{ ["--d" as string]: `${i * 120}ms` }}
              >
                {line}
              </span>
            </span>
          ))}
        </h1>

        <div className="mt-8 grid gap-8 md:mt-12 md:grid-cols-[1.15fr_1fr] md:items-end">
          <p
            className="hero-fade max-w-[48ch] text-lg leading-relaxed text-muted-foreground md:text-xl"
            style={{ ["--d" as string]: "300ms" }}
          >
            {site.intro}
          </p>

          <div
            className="hero-fade flex flex-wrap items-center gap-3 md:justify-end"
            style={{ ["--d" as string]: "380ms" }}
          >
            {featuredProjects.length > 0 && (
              <Button asChild size="lg">
                <a href="#selected-work">
                  {messages.viewSelectedWork}
                  <ArrowDown aria-hidden />
                </a>
              </Button>
            )}
            {recentPosts.length > 0 && (
              <Button asChild variant="ghost" size="lg">
                <a href="#recent-writing">
                  {messages.readWriting}
                  <ArrowDown aria-hidden />
                </a>
              </Button>
            )}
          </div>
        </div>

        {site.heroStats.length > 0 && (
          <dl
            className="hero-fade mt-10 grid grid-cols-3 gap-4 border-t border-border/70 pt-6 md:mt-14 md:max-w-2xl"
            style={{ ["--d" as string]: "460ms" }}
          >
            {site.heroStats.map((stat) => (
              <div key={stat.label}>
                <dt className="label-mono">{stat.label}</dt>
                <dd className="mt-1.5 text-lg tracking-[-0.01em] md:text-xl">{stat.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </section>

      {/* ── Selected work ────────────────────────────────────── */}
      {featuredProjects.length > 0 && (
        <section
          id="selected-work"
          className="container-page scroll-mt-24 py-10 md:py-14"
          aria-labelledby="selected-work-heading"
        >
          <header className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="selected-work-heading" className="mt-3 text-headline font-medium">
              {site.work.featuredTitle}
            </h2>
            <Button asChild variant="ghost" size="sm">
              <Link href={projectsPath} prefetch={false}>
                {messages.allProjects}
                <ArrowRight aria-hidden />
              </Link>
            </Button>
          </header>

          <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 md:mt-14">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} locale={locale} heading="h3" />
            ))}
          </div>
        </section>
      )}

      {/* ── Recent writing ───────────────────────────────────── */}
      {recentPosts.length > 0 && (
        <section
          id="recent-writing"
          className="container-page scroll-mt-24 py-10 md:py-14"
          aria-labelledby="recent-writing-heading"
        >
          <header className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="label-mono">{messages.recentWriting}</p>
              <h2 id="recent-writing-heading" className="mt-3 text-headline font-medium">
                {site.writing.title}
              </h2>
            </div>
            <Button asChild variant="ghost" size="sm">
              <Link href={blogPath} prefetch={false}>
                {messages.allPosts}
                <ArrowRight aria-hidden />
              </Link>
            </Button>
          </header>

          <div className="mt-10 md:mt-12">
            <ul>
              {recentPosts.map((post) => (
                <PostRow key={post.slug} post={post} locale={locale} heading="h3" />
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* ── Closing note ─────────────────────────────────────── */}
      <section className="container-page py-10 md:py-14">
        <div className="rounded-[12px] bg-secondary/70 px-6 py-12 md:px-12 md:py-16">
          <div className="max-w-[38ch]">
            <p className="label-mono">{messages.collaboration}</p>
            <h2 className="mt-3 text-headline font-medium">{site.available}</h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              {site.collaboration}
            </p>
            <Button asChild size="lg" className="mt-7">
              <a href={`mailto:${site.email}`}>
                {messages.sayHello}
                <ArrowRight aria-hidden />
              </a>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
