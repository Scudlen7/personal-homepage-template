import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ArticleBlocks, getArticleHeadings, TableOfContents } from "@/components/article";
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
        <Link
          href={localizedPath(locale, "/blog")}
          className="group inline-flex items-center gap-2 rounded-sm label-mono min-h-11 transition-colors duration-[240ms] ease-out hover:text-primary"
        >
          <ArrowLeft
            aria-hidden
            className="size-3.5 transition-transform duration-[240ms] ease-out motion-safe:group-hover:-translate-x-1"
          />
          {messages.writing}
        </Link>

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
          className="mt-16 grid gap-px overflow-hidden rounded-[12px] border border-border/70 sm:grid-cols-2 md:mt-24"
        >
          <div className="group min-h-[7.5rem] p-6">
            {previous ? (
              <Link href={localizedPath(locale, `/blog/${previous.slug}`)} className="block rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <span className="label-mono flex items-center gap-1.5">
                  <ArrowLeft aria-hidden className="size-3 transition-transform duration-[240ms] ease-out motion-safe:group-hover:-translate-x-1" />
                  {messages.previous}
                </span>
                <p className="mt-3 text-lg leading-snug font-medium transition-colors duration-[240ms] ease-out group-hover:text-primary">
                  {previous.title}
                </p>
              </Link>
            ) : (
              <p className="label-mono">{messages.startArchive}</p>
            )}
          </div>
          <div className="group min-h-[7.5rem] p-6 sm:border-l sm:border-border/70 sm:text-right">
            {next ? (
              <Link href={localizedPath(locale, `/blog/${next.slug}`)} className="block rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <span className="label-mono flex items-center gap-1.5 sm:justify-end">
                  {messages.next}
                  <ArrowRight aria-hidden className="size-3 transition-transform duration-[240ms] ease-out motion-safe:group-hover:translate-x-1" />
                </span>
                <p className="mt-3 text-lg leading-snug font-medium transition-colors duration-[240ms] ease-out group-hover:text-primary">
                  {next.title}
                </p>
              </Link>
            ) : (
              <p className="label-mono sm:text-right">{messages.endArchive}</p>
            )}
          </div>
        </nav>
      </article>
    </>
  );
}
