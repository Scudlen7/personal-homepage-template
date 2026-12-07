import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ArticleBlocks, getArticleHeadings, TableOfContents } from "@/components/article";
import { GlassButton } from "@/components/liquid-glass/glass-button";
import { GlassCard } from "@/components/liquid-glass/glass-card";
import { getContent } from "@/data/content";
import { getAdjacentPosts, posts as sourcePosts } from "@/data/site";
import { localizedPath } from "@/lib/locale";
import { getPageLocale, pageAlternates, pageOpenGraph, staticContentParams, type LocalePageParams } from "@/lib/locale-page";

type Props = { params: Promise<LocalePageParams & { slug: string }> };

export function generateStaticParams() {
  return staticContentParams(sourcePosts);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, locale: segment } = await params;
  const locale = getPageLocale(segment);
  const { posts, messages } = getContent(locale);
  const post = posts.find((entry) => entry.slug === slug);
  if (!post) return { title: messages.article };
  const path = `/blog/${slug}`;
  return {
    title: post.title,
    description: post.excerpt,
    alternates: pageAlternates(locale, path),
    openGraph: {
      type: "article",
      ...pageOpenGraph(locale, path, post.title, post.excerpt),
      publishedTime: post.isoDate,
    },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug, locale: segment } = await params;
  const locale = getPageLocale(segment);
  const { posts, site, messages } = getContent(locale);
  const post = posts.find((entry) => entry.slug === slug);
  if (!post) notFound();

  const { previous, next } = getAdjacentPosts(posts, slug);
  const headings = getArticleHeadings(post.blocks);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.isoDate,
    inLanguage: locale,
    author: { "@type": "Person", name: site.name },
    keywords: post.tags.join(", "),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <article className="container-page pt-28 md:pt-36">
        <GlassButton asChild icon={<ArrowLeft aria-hidden />} iconPosition="start">
          <Link href={localizedPath(locale, "/blog")}>{messages.writing}</Link>
        </GlassButton>

        <header className="mt-8 max-w-[46rem] md:mt-12">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <time dateTime={post.isoDate} className="label-mono">
              {post.date}
            </time>
            <span className="label-mono">·</span>
            <span className="label-mono">{post.readingTime}</span>
          </div>
          <h1 className="mt-4 text-headline font-medium text-balance">{post.title}</h1>
          <p className="mt-5 max-w-[56ch] text-base leading-relaxed text-muted-foreground md:text-lg">
            {post.excerpt}
          </p>
          <ul className="mt-6 flex flex-wrap gap-x-3 gap-y-1">
            {post.tags.map((t) => (
              <li
                key={t}
                className="topic-tag"
              >
                {t}
              </li>
            ))}
          </ul>
        </header>

        <div className="mt-12 grid gap-12 border-t border-border/70 pt-10 md:mt-16 lg:has-[aside]:grid-cols-[minmax(0,1fr)_15rem]">
          {headings.size > 0 && (
            <aside className="lg:order-last">
              <TableOfContents headings={[...headings.values()]} label={messages.onThisPage} />
            </aside>
          )}
          <ArticleBlocks blocks={post.blocks} headings={headings} />
        </div>

        <nav
          aria-label={messages.morePosts}
          className="mt-16 grid gap-3 sm:grid-cols-2 md:mt-24"
        >
          {previous ? (
            <Link href={localizedPath(locale, `/blog/${previous.slug}`)} className="group block rounded-3xl focus-visible:rounded-3xl">
              <GlassCard className="h-full p-6">
                <span className="label-mono flex items-center gap-1.5">
                  <ArrowLeft aria-hidden className="size-3 text-primary" />
                  {messages.previous}
                </span>
                <p className="mt-3 text-lg leading-snug font-medium group-hover:text-primary">
                  {previous.title}
                </p>
              </GlassCard>
            </Link>
          ) : (
            <p className="label-mono self-center p-6">{messages.startArchive}</p>
          )}
          {next ? (
            <Link href={localizedPath(locale, `/blog/${next.slug}`)} className="group block rounded-3xl focus-visible:rounded-3xl sm:text-right">
              <GlassCard className="h-full p-6">
                <span className="label-mono flex items-center gap-1.5 sm:justify-end">
                  {messages.next}
                  <ArrowRight aria-hidden className="size-3 text-primary" />
                </span>
                <p className="mt-3 text-lg leading-snug font-medium group-hover:text-primary">
                  {next.title}
                </p>
              </GlassCard>
            </Link>
          ) : (
            <p className="label-mono self-center p-6 sm:text-right">{messages.endArchive}</p>
          )}
        </nav>
      </article>
    </>
  );
}
