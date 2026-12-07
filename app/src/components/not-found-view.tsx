import Link from "next/link";
import { GlassButton } from "@/components/liquid-glass/glass-button";
import { getContent } from "@/data/content";
import { defaultLocale } from "@/lib/locale";

export function NotFoundView() {
  const { messages } = getContent(defaultLocale);

  return (
    <div className="container-page flex min-h-[60vh] flex-col justify-center py-32">
      <p className="label-mono">404</p>
      <h1 className="mt-4 text-display font-medium">{messages.notFoundTitle}</h1>
      <p className="mt-5 max-w-[46ch] text-muted-foreground">
        {messages.notFoundDescription}
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <GlassButton asChild size="lg" material="tinted" className="bg-primary text-primary-foreground">
          <Link href="/">{messages.backHome}</Link>
        </GlassButton>
        <GlassButton asChild size="lg">
          <Link href="/projects/">{messages.viewProjects}</Link>
        </GlassButton>
      </div>
    </div>
  );
}
