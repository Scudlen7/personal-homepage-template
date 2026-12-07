export const languageNames = {
  "zh-CN": "简体中文",
  "zh-TW": "繁體中文",
  en: "English",
} as const;

export type Locale = keyof typeof languageNames;
export const defaultLocale: Locale = "zh-CN";
export const locales = Object.keys(languageNames) as Locale[];
export const localeSegments = { "zh-CN": "", "zh-TW": "zh-tw", en: "en" } as const;

export function isLocale(value: string): value is Locale {
  return Object.hasOwn(languageNames, value);
}

export function localizedPath(locale: Locale, pathname: string) {
  const segments = pathname.split("/").filter(Boolean);
  if (segments[0] === localeSegments.en || segments[0] === localeSegments["zh-TW"]) segments.shift();
  if (localeSegments[locale]) segments.unshift(localeSegments[locale]);
  return segments.length ? `/${segments.join("/")}/` : "/";
}
