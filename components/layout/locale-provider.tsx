"use client";

import type { ReactNode } from "react";
import { createContext, useContext, useEffect, useState } from "react";
import { copy, type Locale } from "@/lib/copy";

type LocaleContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children, initialLocale }: { children: ReactNode; initialLocale: Locale }) {
  const [locale, setCurrentLocale] = useState<Locale>(initialLocale);

  useEffect(() => {
    const stored = window.localStorage.getItem("portfolio-locale");
    if (stored === "en" || stored === "cs") {
      setCurrentLocale(stored);
    }
  }, []);

  useEffect(() => {
    const { title, description } = copy[locale].meta;
    document.documentElement.lang = locale;
    document.title = title;

    const tags = {
      'meta[name="description"]': description,
      'meta[property="og:title"]': title,
      'meta[property="og:description"]': description,
      'meta[property="og:locale"]': locale === "cs" ? "cs_CZ" : "en_US",
      'meta[name="twitter:title"]': title,
      'meta[name="twitter:description"]': description
    };
    for (const [selector, value] of Object.entries(tags)) {
      document.querySelector(selector)?.setAttribute("content", value);
    }
  }, [locale]);

  function setLocale(next: Locale) {
    window.localStorage.setItem("portfolio-locale", next);
    const secure = window.location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `portfolio-locale=${next}; Path=/; Max-Age=31536000; SameSite=Lax${secure}`;
    setCurrentLocale(next);
  }

  return <LocaleContext.Provider value={{ locale, setLocale }}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const context = useContext(LocaleContext);

  if (!context) {
    throw new Error("useLocale must be used within LocaleProvider");
  }

  return context;
}

export function useCopy() {
  const { locale } = useLocale();
  return copy[locale];
}
