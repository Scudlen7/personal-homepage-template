import { SiteLayout, siteMetadata } from "@/components/site-layout";
import { locales, localeSegments } from "@/lib/locale";
import { getPageLocale } from "@/lib/locale-page";

type Props = { params: Promise<{ locale: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => localeSegments[locale] ? [{ locale: localeSegments[locale] }] : []);
}

export async function generateMetadata({ params }: Props) {
  return siteMetadata(getPageLocale((await params).locale));
}

export default async function LocaleLayout({ children, params }: Props & { children: React.ReactNode }) {
  return <SiteLayout locale={getPageLocale((await params).locale)}>{children}</SiteLayout>;
}
