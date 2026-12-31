"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { dictionaries, type Locale } from "@/config/dictionaries";

const LocaleContext = createContext<{
  locale: Locale;
  t: typeof dictionaries.en;
  setLocale: (locale: Locale) => void;
}>({ locale: "en", t: dictionaries.en, setLocale: () => {} });

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, updateLocale] = useState<Locale>("en");
  useEffect(() => {
    const saved = localStorage.getItem("locale");
    if (saved === "ar" || saved === "en") updateLocale(saved);
  }, []);
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
  }, [locale]);
  const setLocale = (value: Locale) => {
    localStorage.setItem("locale", value);
    updateLocale(value);
  };
  return (
    <LocaleContext.Provider value={{ locale, t: dictionaries[locale], setLocale }}>
      {children}
    </LocaleContext.Provider>
  );
}

export const useLocale = () => useContext(LocaleContext);
