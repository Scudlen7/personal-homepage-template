import type { Metadata } from "next";
import { PostRow } from "@/components/post-row";
import { getContent } from "@/data/content";
import { getPageLocale, pageAlternates, pageOpenGraph, type LocalePageParams } from "@/lib/locale-page";

type Props = { params: Promise<LocalePageParams> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = getPageLocale((await params).locale);
  const { site, messages } = getContent(locale);
  return {
    title: messages.writing,
    description: site.writing.description,
    alternates: pageAlternates(locale, "/blog"),
    openGraph: pageOpenGraph(locale, "/blog", messages.writing, site.writing.description),
  };
}

export default async function BlogPage({ params }: Props) {
  const locale = getPageLocale((await params).locale);
  const { posts, site, messages } = getContent(locale);

  return (
    <div className="container-page pt-32 pb-8 md:pt-44">
      <header className="max-w-3xl">
        <p className="label-mono">{messages.writing}</p>
        <h1 className="mt-4 text-display font-medium">{site.writing.title}</h1>
        <p className="mt-6 max-w-[52ch] text-base leading-relaxed text-muted-foreground md:text-lg">
          {site.writing.intro}
        </p>
      </header>

      <section aria-label={messages.allPosts} className="mt-10 border-t border-border/70 md:mt-14">
        {posts.length > 0 ? <ul>
          {posts.map((post) => (
            <PostRow key={post.slug} post={post} locale={locale} />
          ))}
        </ul> : <p className="py-6 text-base text-muted-foreground">{messages.noPosts}</p>}
      </section>
    </div>
  );
}
