import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Post } from "@/data/site";
import { localizedPath, type Locale } from "@/lib/locale";
import { cn } from "@/lib/utils";

/**
 * Article row. On hover the arrow slides 4px right and the row turns accent
 * green — CSS only, 240ms ease-out, so the element has a single animation owner.
 */
export function PostRow({ post, locale, className, heading: Heading = "h2" }: {
  post: Post; locale: Locale; className?: string; heading?: "h2" | "h3";
}) {
  return (
    <li className={cn("group border-b border-border/70", className)}>
      <Link
        href={localizedPath(locale, `/blog/${post.slug}`)}
        prefetch={false}
        className="flex items-start justify-between gap-4 rounded-sm py-6 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background md:py-7"
      >
        <div className="min-w-0 space-y-1.5">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <time dateTime={post.isoDate} className="label-mono">
              {post.date}
            </time>
            <span className="label-mono hidden sm:inline">·</span>
            <span className="label-mono">{post.readingTime}</span>
          </div>
          <Heading className="text-xl leading-snug font-medium tracking-[-0.01em] transition-colors duration-[240ms] ease-out group-hover:text-primary md:text-[1.375rem]">
            {post.title}
          </Heading>
          <p className="max-w-[58ch] text-base leading-relaxed text-muted-foreground">
            {post.excerpt}
          </p>
        </div>
        <ArrowRight
          aria-hidden
          className="mt-1 size-4 shrink-0 text-muted-foreground transition-[translate,color] duration-[240ms] ease-out motion-safe:group-hover:translate-x-1 group-hover:text-primary"
        />
      </Link>
    </li>
  );
}
