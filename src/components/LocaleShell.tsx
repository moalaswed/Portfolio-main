"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { LocaleProvider, useLocale } from "./LocaleProvider";
import LanguageToggle from "./LanguageToggle";
import Logo from "./Logo";
import Navbar from "./Navbar";

function Shell({ children }: { children: ReactNode }) {
  const { locale, t } = useLocale();
  return (
    <main className="relative flex min-h-screen items-start justify-between gap-10 overflow-x-clip break-words px-40 pb-10 pt-32 max-xl:px-16 max-lg:pt-40 max-md:px-4">
      <Link href="/" className="absolute start-10 top-8 z-20 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 max-lg:start-16 max-lg:top-24 max-md:start-4">
        <Logo variant="light" className="h-8" />
      </Link>
      <Navbar labels={t.nav} />
      <LanguageToggle target={locale === "ar" ? "en" : "ar"} label={t.switchLanguage} />
      {children}
    </main>
  );
}

export default function LocaleShell({ children }: { children: ReactNode }) {
  return <LocaleProvider><Shell>{children}</Shell></LocaleProvider>;
}
