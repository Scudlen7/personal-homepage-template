import { HomeView } from "@/components/home-view";
import { getContent } from "@/data/content";
import { localizedPath } from "@/lib/locale";
import { getPageLocale, type LocalePageParams } from "@/lib/locale-page";

type Props = { params: Promise<LocalePageParams> };

export async function generateMetadata({ params }: Props) {
  const { site } = getContent(getPageLocale((await params).locale));
  return { title: { absolute: `${site.name} — ${site.role}` }, description: site.description };
}

export default async function Page({ params }: Props) {
  const locale = getPageLocale((await params).locale);
  const { site } = getContent(locale);
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: site.role,
    url: new URL(localizedPath(locale, "/"), site.url).href,
    email: site.email,
    description: site.description,
    sameAs: site.socials.filter((s) => !s.placeholder && s.href.startsWith("http")).map((s) => s.href),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
      />
      <HomeView locale={locale} />
    </>
  );
}
