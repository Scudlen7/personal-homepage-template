"use client";

import { useEffect } from "react";
import { GlassSelect } from "@/components/liquid-glass/glass-select";
import { defaultLocale, isLocale, languageNames, locales, localizedPath, type Locale } from "@/lib/locale";

const preferenceKey = "site-language";
const options = locales.map((language) => ({
  value: language,
  label: <span lang={language}>{languageNames[language]}</span>,
}));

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
    <GlassSelect
      label={<span className="sr-only">{label}</span>}
      options={options}
      value={locale}
      className="w-32! shrink-0 gap-0! [&>button]:gap-2 [&>button]:px-3!"
      onValueChange={(language) => {
        if (!language || !isLocale(language) || language === locale) return;
        try {
          localStorage.setItem(preferenceKey, language);
        } catch {
          // The URL still carries the language when storage is unavailable.
        }
        const path = isNotFound ? "/" : window.location.pathname;
        const suffix = isNotFound ? "" : window.location.search + window.location.hash;
        window.location.assign(localizedPath(language, path) + suffix);
      }}
    />
  );
}
