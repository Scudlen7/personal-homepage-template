"use client";

import { useEffect } from "react";
import { defaultLocale, isLocale, languageNames, locales, localizedPath, type Locale } from "@/lib/locale";

const preferenceKey = "site-language";

export function LanguageSelect({
  locale, label, isNotFound,
}: { locale: Locale; label: string; isNotFound: boolean }) {
  useEffect(() => {
    if (isNotFound || locale !== defaultLocale || window.location.pathname !== "/") return;

    let language: string | null = null;
    try {
      language = localStorage.getItem(preferenceKey);
    } catch {
      return;
    }
    if (language && isLocale(language) && language !== defaultLocale) {
      window.location.replace(localizedPath(language, "/") + window.location.search + window.location.hash);
    }
  }, [isNotFound, locale]);

  return (
    <select
      aria-label={label}
      value={locale}
      className="h-11 rounded-lg border border-border bg-background px-2 text-base text-foreground transition-colors duration-[240ms] ease-out hover:border-primary/40"
      onChange={(event) => {
        const language = event.currentTarget.value;
        if (!isLocale(language) || language === locale) return;
        try {
          localStorage.setItem(preferenceKey, language);
        } catch {
          // The URL still carries the language when storage is unavailable.
        }
        const path = isNotFound ? "/" : window.location.pathname;
        const suffix = isNotFound ? "" : window.location.search + window.location.hash;
        window.location.assign(localizedPath(language, path) + suffix);
      }}
    >
      {locales.map((language) => (
        <option key={language} value={language} lang={language}>{languageNames[language]}</option>
      ))}
    </select>
  );
}
