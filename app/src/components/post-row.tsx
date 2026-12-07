import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GlassCard } from "@/components/liquid-glass/glass-card";
import type { Post } from "@/data/site";
import { localizedPath, type Locale } from "@/lib/locale";
export function PostRow({ post, locale, className, heading: Heading = "h2" }: {
  post: Post; locale: Locale; className?: string; heading?: "h2" | "h3";
}) {
  return (
    <li className={className}>
      <Link
        href={localizedPath(locale, `/blog/${post.slug}`)}
        prefetch={false}
        className="group block rounded-3xl focus-visible:rounded-3xl"
      >
        <GlassCard>
          <div className="flex items-center justify-between gap-4 p-5 md:px-7 md:py-6">
            <div className="min-w-0 space-y-1.5">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <time dateTime={post.isoDate} className="label-mono">{post.date}</time>
                <span className="label-mono hidden sm:inline">·</span>
                <span className="label-mono">{post.readingTime}</span>
              </div>
              <Heading className="text-xl leading-snug font-medium tracking-[-0.01em] group-hover:text-primary md:text-[1.375rem]">
                {post.title}
              </Heading>
              <p className="max-w-[58ch] text-base leading-relaxed text-muted-foreground">{post.excerpt}</p>
            </div>
            <ArrowRight aria-hidden className="size-4 shrink-0 text-primary" />
          </div>
        </GlassCard>
      </Link>
    </li>
  );
}
