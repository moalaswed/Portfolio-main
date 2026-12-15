import type { Metadata } from "next";
import { Archivo, Noto_Kufi_Arabic } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import LanguageToggle from "@/components/LanguageToggle";
import Logo from "@/components/Logo";
import Navbar from "@/components/Navbar";
import { dictionaries } from "@/config/dictionaries";
import { siteConfig } from "@/config/site.config";
import { getLocale } from "@/lib/locale";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  // The generated fallback is Arial, which would draw Arabic before Noto Kufi is tried
  adjustFontFallback: false,
});

// Archivo has no Arabic letters
const notoKufiArabic = Noto_Kufi_Arabic({
  subsets: ["arabic"],
  variable: "--font-arabic",
  preload: false,
});

export const generateMetadata = async (): Promise<Metadata> => {
  const { name, ogImage } = siteConfig;
  const locale = await getLocale();
  const { tagline, description } = dictionaries[locale];

  return {
    // || because an env variable left blank is an empty string
    metadataBase: new URL(
      process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
    ),
    title: {
      default: `${name} | ${tagline}`,
      template: `%s | ${name}`,
    },
    description,
    openGraph: {
      type: "website",
      locale: locale === "ar" ? "ar_LY" : "en_US",
      url: "/",
      title: name,
      description,
      images: [ogImage],
      siteName: name,
    },
    twitter: {
      card: "summary_large_image",
      title: name,
      description,
      images: [ogImage],
    },
  };
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = await getLocale();
  const t = dictionaries[locale];

  return (
    <html
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
      className={`${archivo.variable} ${notoKufiArabic.variable}`}
    >
      <body>
        <main className="relative flex min-h-screen items-start justify-between gap-10 overflow-x-clip break-words px-40 pb-10 pt-32 max-xl:px-16 max-lg:pt-40 max-md:px-4">
          {/* Beside the dock on wide screens, below it on narrow ones */}
          <Link
            href="/"
            className="absolute start-10 top-8 z-20 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 max-lg:start-16 max-lg:top-24 max-md:start-4"
          >
            <Logo variant="light" className="h-8" />
          </Link>
          <Navbar labels={t.nav} />
          <LanguageToggle
            target={locale === "ar" ? "en" : "ar"}
            label={t.switchLanguage}
          />
          {children}
        </main>
      </body>
    </html>
  );
}
