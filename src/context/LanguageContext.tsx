"use client";

import React, { createContext, useContext, useEffect, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { en, TranslationKeys } from "@/i18n/locales/en";
import { ar } from "@/i18n/locales/ar";
import { ROUTE_TITLES } from "@/lib/seo";

type Locale = "en" | "ar";

interface LanguageContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  t: (path: string) => string;
  isRTL: boolean;
}

const LOCALE_EVENT = "portfolio-locale-change";
const dictionaries: Record<Locale, TranslationKeys> = { en, ar };

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const subscribeLocale = (onStoreChange: () => void) => {
  window.addEventListener(LOCALE_EVENT, onStoreChange);
  window.addEventListener("storage", onStoreChange);
  return () => {
    window.removeEventListener(LOCALE_EVENT, onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
};

const getLocaleSnapshot = (): Locale => {
  const saved = window.localStorage.getItem("preferred_locale");
  return saved === "ar" ? "ar" : "en";
};

const getServerLocaleSnapshot = (): Locale => "en";

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const locale = useSyncExternalStore(
    subscribeLocale,
    getLocaleSnapshot,
    getServerLocaleSnapshot
  );
  const pathname = usePathname();

  useEffect(() => {
    // Sync DOM dir, lang, and localized browser title without triggering setState
    const root = document.documentElement;
    if (locale === "ar") {
      root.setAttribute("dir", "rtl");
      root.setAttribute("lang", "ar");
    } else {
      root.setAttribute("dir", "ltr");
      root.setAttribute("lang", "en");
    }
    const routeTitle = pathname ? ROUTE_TITLES[pathname]?.[locale] : undefined;
    if (routeTitle) {
      document.title = routeTitle;
    }
  }, [locale, pathname]);

  const setLocale = (newLocale: Locale) => {
    try {
      window.localStorage.setItem("preferred_locale", newLocale);
      window.dispatchEvent(new Event(LOCALE_EVENT));
    } catch {
      // Storage unavailable
    }
  };

  const toggleLocale = () => {
    setLocale(locale === "en" ? "ar" : "en");
  };

  // Safe nested translation key resolver e.g. t("hero.title")
  const t = (path: string): string => {
    const keys = path.split(".");
    let current: unknown = dictionaries[locale];

    for (const key of keys) {
      if (typeof current === "object" && current !== null && key in current) {
        current = (current as Record<string, unknown>)[key];
      } else {
        // Fallback to English dictionary if key is missing in active locale
        let fallback: unknown = dictionaries["en"];
        for (const fKey of keys) {
          if (typeof fallback === "object" && fallback !== null && fKey in fallback) {
            fallback = (fallback as Record<string, unknown>)[fKey];
          } else {
            return path;
          }
        }
        return typeof fallback === "string" ? fallback : path;
      }
    }

    return typeof current === "string" ? current : path;
  };

  const isRTL = locale === "ar";

  return (
    <LanguageContext.Provider value={{ locale, setLocale, toggleLocale, t, isRTL }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useTranslation = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useTranslation must be used within a LanguageProvider");
  }
  return context;
};
