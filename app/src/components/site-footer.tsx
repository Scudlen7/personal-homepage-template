import Link from "next/link";
import type { Messages } from "@/data/messages";
import type { site as sourceSite } from "@/data/site";

export function SiteFooter({ site, messages, nav }: {
  site: typeof sourceSite;
  messages: Messages;
  nav: { label: string; href: string }[];
}) {
  return (
    <footer className="mt-24 border-t border-border/70 md:mt-32">
      <div className="container-page grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr] md:py-16">
        <div className="space-y-3">
          <p className="text-lg tracking-[-0.01em]">{site.name}</p>
          <p className="max-w-xs text-base leading-relaxed text-muted-foreground">
            {site.role}. {site.location}.
          </p>
        </div>

        <nav aria-label={messages.footerNav}>
          <p className="label-mono mb-4">{messages.pages}</p>
          <ul className="space-y-2.5 text-base">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  prefetch={false}
                  className="transition-colors duration-[220ms] ease-out hover:text-primary"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="label-mono mb-4">{messages.elsewhere}</p>
          <ul className="space-y-2.5 text-base">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  className="group inline-flex items-center gap-1.5 transition-colors duration-[220ms] ease-out hover:text-primary"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container-page flex flex-col gap-2 border-t border-border/70 py-6 text-label text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {site.name}. {messages.rights}
        </p>
        <p>{site.footerNote}</p>
      </div>
    </footer>
  );
}
