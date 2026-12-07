import { ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { CoverPlaceholder } from "@/components/cover-placeholder";
import type { Project } from "@/data/site";
import { localizedPath, type Locale } from "@/lib/locale";
import { cn } from "@/lib/utils";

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
    <Card className={cn("group relative gap-4 bg-transparent p-0", className)}>
      {/* A document navigation lets the browser match the two exported covers. */}
      <a
        href={localizedPath(locale, `/projects/${project.slug}`)}
        className="block rounded-[12px] outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
      >
        <div
          className="relative rounded-[12px] transition-[translate,box-shadow] duration-[240ms] ease-out group-hover:shadow-[0_24px_60px_-32px_rgba(26,26,26,0.30)] motion-safe:group-hover:-translate-y-1.5"
        >
          <CoverPlaceholder
            from={project.cover.from}
            to={project.cover.to}
            angle={project.cover.angle}
            image={project.image && { ...project.image, alt: "" }}
            transitionName={`project-${project.slug}-${locale}`}
            className="aspect-[4/3] w-full"
          >
            <div className="pointer-events-none absolute inset-0 flex items-end justify-end p-5">
              <span className="rounded-md bg-black/75 px-2.5 py-1 text-label font-medium tabular-nums text-white">
                {project.year}
              </span>
            </div>
          </CoverPlaceholder>
        </div>

        <CardContent className="space-y-2 pt-4">
          <div className="flex items-baseline justify-between gap-3">
            <Heading className="text-title font-medium tracking-[-0.02em]">{project.title}</Heading>
            <ArrowRight
              aria-hidden
              className="size-4 shrink-0 text-muted-foreground transition-[translate,color] duration-[240ms] ease-out motion-safe:group-hover:translate-x-1 group-hover:text-primary"
            />
          </div>
          <p className="max-w-[44ch] text-base leading-relaxed text-muted-foreground">
            {project.summary}
          </p>
          <ul className="flex flex-wrap gap-x-3 gap-y-1 pt-1">
            {project.tags.map((t) => (
              <li key={t} className="topic-tag">
                {t}
              </li>
            ))}
          </ul>
        </CardContent>
      </a>
    </Card>
  );
}
