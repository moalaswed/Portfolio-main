"use client";

import { Globe } from "lucide-react";
import { useRouter } from "next/navigation";
import type { Locale } from "@/config/dictionaries";

interface LanguageToggleProps {
  /** The language the button switches to */
  target: Locale;
  label: string;
}

const LanguageToggle = ({ target, label }: LanguageToggleProps) => {
  const router = useRouter();

  const switchLanguage = () => {
    document.cookie = `locale=${target}; path=/; max-age=31536000; samesite=lax`;
    router.refresh();
  };

  return (
    <button
      type="button"
      onClick={switchLanguage}
      lang={target}
      aria-label={label}
      title={label}
      className="absolute end-10 top-7 z-20 flex h-10 w-10 items-center justify-center rounded-full border bg-muted text-foreground shadow-md transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 max-lg:end-16 max-lg:top-[5.75rem] max-md:end-4"
    >
      <Globe className="h-5 w-5" />
    </button>
  );
};

export default LanguageToggle;
