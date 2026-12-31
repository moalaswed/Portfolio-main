"use client";

import { Globe } from "lucide-react";
import type { Locale } from "@/config/dictionaries";
import { useLocale } from "./LocaleProvider";

export default function LanguageToggle({ target, label }: { target: Locale; label: string }) {
  const { setLocale } = useLocale();
  return (
    <button
      type="button"
      onClick={() => setLocale(target)}
      lang={target}
      aria-label={label}
      title={label}
      className="absolute end-10 top-7 z-20 flex h-10 w-10 items-center justify-center rounded-full border bg-muted text-foreground shadow-md transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 max-lg:end-16 max-lg:top-[5.75rem] max-md:end-4"
    >
      <Globe className="h-5 w-5" />
    </button>
  );
}
