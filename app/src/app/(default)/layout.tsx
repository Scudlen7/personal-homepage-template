import { SiteLayout, siteMetadata } from "@/components/site-layout";
import { defaultLocale } from "@/lib/locale";

export const metadata = siteMetadata(defaultLocale);

export default function DefaultLayout({ children }: { children: React.ReactNode }) {
  return <SiteLayout locale={defaultLocale}>{children}</SiteLayout>;
}
