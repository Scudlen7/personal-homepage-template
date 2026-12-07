import { englishMessages, type Messages } from "./messages";
import { site, projects, posts, type Project, type Post } from "./site";
import simplified from "./site.zh-CN";
import traditional from "./site.zh-TW";
import type { Locale } from "@/lib/locale";

export type Translation = {
  messages: Messages;
  site: Omit<typeof site, "name" | "nameZh" | "email" | "url" | "socials">;
  projects: Record<string, Pick<Project, "summary" | "role" | "tags" | "meta" | "body">>;
  posts: Record<string, Pick<Post, "title" | "excerpt" | "readingTime" | "tags" | "blocks">>;
};

const translations = { "zh-CN": simplified, "zh-TW": traditional };

export function getContent(locale: Locale) {
  if (locale === "en") return { site, projects, posts, messages: englishMessages };

  const translation: Translation = translations[locale];
  const dates = new Intl.DateTimeFormat(locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });

  return {
    messages: translation.messages,
    site: {
      ...site,
      ...translation.site,
      name: site.nameZh,
      nameZh: site.name,
      socials: site.socials.map((social) => social.icon === "Mail"
        ? { ...social, label: locale === "zh-CN" ? "邮箱" : "電子郵件" }
        : social),
    },
    projects: projects.map((project) => ({ ...project, ...translation.projects[project.slug] })),
    posts: posts.map((post) => ({
      ...post,
      ...translation.posts[post.slug],
      date: dates.format(new Date(post.isoDate)),
    })),
  };
}
