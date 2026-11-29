import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { en } from "./en";
import { fa } from "./fa";
import type { Dictionary, Locale } from "./types";

const STORAGE_KEY = "noa-locale";

const dictionaries: Record<Locale, Dictionary> = { fa, en };

interface LanguageContextValue {
  locale: Locale;
  dir: "rtl" | "ltr";
  dict: Dictionary;
  toggleLocale: () => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  // Persian is the default and is what the server renders.
  const [locale, setLocale] = useState<Locale>("fa");

  useEffect(() => {
    if (window.localStorage.getItem(STORAGE_KEY) === "en") {
      setLocale("en");
    }
  }, []);

  useEffect(() => {
    const root = document.documentElement;

    root.lang = locale;
    root.dir = locale === "fa" ? "rtl" : "ltr";
    document.title = dictionaries[locale].meta.title;
    window.localStorage.setItem(STORAGE_KEY, locale);

    // Layout widths change with the language, so scroll positions must be re-measured.
    ScrollTrigger.refresh();
  }, [locale]);

  const toggleLocale = useCallback(() => {
    setLocale((current) => (current === "fa" ? "en" : "fa"));
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({
      locale,
      dir: locale === "fa" ? "rtl" : "ltr",
      dict: dictionaries[locale],
      toggleLocale,
    }),
    [locale, toggleLocale],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }

  return context;
}

export { fa as defaultDictionary };
