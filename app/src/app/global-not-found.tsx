import { NotFoundView } from "@/components/not-found-view";
import { SiteLayout } from "@/components/site-layout";
import { getContent } from "@/data/content";
import { defaultLocale } from "@/lib/locale";

const { messages } = getContent(defaultLocale);

export const metadata = { title: messages.notFoundTitle };

export default function GlobalNotFound() {
  return (
    <SiteLayout locale={defaultLocale} isNotFound>
      <NotFoundView />
    </SiteLayout>
  );
}
