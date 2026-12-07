import { ArrowRight } from "lucide-react";
import { GlassCard } from "@/components/liquid-glass/glass-card";
import { CoverPlaceholder } from "@/components/cover-placeholder";
import type { Project } from "@/data/site";
import { localizedPath, type Locale } from "@/lib/locale";

export function ProjectCard({
  project,
  locale,
  className,
  heading: Heading = "h2",
}: {
  project: Project;
  locale: Locale;
  className?: string;
  heading?: "h2" | "h3";
}) {
  return (
    <article className={className}>
      {/* A document navigation lets the browser match the two exported covers. */}
      <a
        href={localizedPath(locale, `/projects/${project.slug}`)}
        className="group block rounded-3xl focus-visible:rounded-3xl"
      >
        <CoverPlaceholder
          from={project.cover.from}
          to={project.cover.to}
          angle={project.cover.angle}
          image={project.image && { ...project.image, alt: "" }}
          transitionName={`project-${project.slug}-${locale}`}
          className="aspect-[4/3] w-full"
        >
          <div className="pointer-events-none absolute inset-0 flex items-start justify-end p-3">
            <span className="rounded-full bg-black/75 px-2.5 py-1 text-label font-medium tabular-nums text-white">
              {project.year}
            </span>
          </div>
        </CoverPlaceholder>

        <GlassCard tint={0.94} className="relative mx-3 -mt-8 p-4 sm:p-5">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <Heading className="text-title font-medium group-hover:text-primary">{project.title}</Heading>
              <ArrowRight aria-hidden className="size-4 shrink-0 text-primary" />
            </div>
            <p className="text-base leading-relaxed text-muted-foreground">{project.summary}</p>
            <ul className="flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <li key={tag} className="topic-tag">{tag}</li>
              ))}
            </ul>
          </div>
        </GlassCard>
      </a>
    </article>
  );
}
