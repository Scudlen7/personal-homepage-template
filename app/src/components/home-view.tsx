import Link from "next/link";
import { ArrowRight, ArrowDown } from "lucide-react";
import { GlassButton } from "@/components/liquid-glass/glass-button";
import { GlassCard } from "@/components/liquid-glass/glass-card";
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
      <section className="container-page pt-32 pb-14 text-center md:pt-40 md:pb-20 lg:pt-44">
        <p className="label-mono">{site.name} · {site.role}</p>

        <h1 className="mx-auto mt-6 max-w-5xl text-display font-semibold text-balance">
          {site.headline.map((line) => (
            <span key={line} className="block">{line}</span>
          ))}
        </h1>

        <p className="mx-auto mt-6 max-w-[54ch] text-lg leading-relaxed text-pretty text-muted-foreground md:text-xl">
          {site.intro}
        </p>

        {(featuredProjects.length > 0 || recentPosts.length > 0) && (
          <div
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            {featuredProjects.length > 0 && (
              <GlassButton asChild size="lg" material="tinted" className="bg-primary text-primary-foreground" icon={<ArrowDown aria-hidden />} iconPosition="end">
                <a href="#selected-work">{messages.viewSelectedWork}</a>
              </GlassButton>
            )}
            {recentPosts.length > 0 && (
              <GlassButton asChild size="lg" icon={<ArrowDown aria-hidden />} iconPosition="end">
                <a href="#recent-writing">{messages.readWriting}</a>
              </GlassButton>
            )}
          </div>
        )}

        {site.heroStats.length > 0 && (
          <GlassCard className="mx-auto mt-9 max-w-2xl p-5 md:mt-11 md:p-6">
            <dl className="grid grid-cols-3 gap-3">
              {site.heroStats.map((stat) => (
                <div key={stat.label} className="flex flex-col justify-between gap-1.5">
                  <dt className="label-mono">{stat.label}</dt>
                  <dd className="text-lg font-medium md:text-xl">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </GlassCard>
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
            <GlassButton asChild icon={<ArrowRight aria-hidden />} iconPosition="end">
              <Link href={projectsPath} prefetch={false}>{messages.allProjects}</Link>
            </GlassButton>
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
            <GlassButton asChild icon={<ArrowRight aria-hidden />} iconPosition="end">
              <Link href={blogPath} prefetch={false}>{messages.allPosts}</Link>
            </GlassButton>
          </header>

          <div className="mt-10 md:mt-12">
            <ul className="space-y-3">
              {recentPosts.map((post) => (
                <PostRow key={post.slug} post={post} locale={locale} heading="h3" />
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* ── Closing note ─────────────────────────────────────── */}
      <section className="container-page py-10 md:py-14">
        <GlassCard className="px-6 py-12 md:px-12 md:py-16">
          <div className="max-w-[38ch]">
            <p className="label-mono">{messages.collaboration}</p>
            <h2 className="mt-3 text-headline font-medium">{site.available}</h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              {site.collaboration}
            </p>
            <GlassButton asChild size="lg" material="tinted" className="mt-7 bg-primary text-primary-foreground" icon={<ArrowRight aria-hidden />} iconPosition="end">
              <a href={`mailto:${site.email}`}>{messages.sayHello}</a>
            </GlassButton>
          </div>
        </GlassCard>
      </section>
    </>
  );
}
