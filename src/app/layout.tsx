import { Archivo, Noto_Kufi_Arabic } from "next/font/google";
import type { Metadata } from "next";
import "./globals.css";
import LocaleShell from "@/components/LocaleShell";
import { siteConfig } from "@/config/site.config";
import { dictionaries } from "@/config/dictionaries";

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


export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: {
    default: siteConfig.name + " | " + dictionaries.en.tagline,
    template: "%s | " + siteConfig.name,
  },
  description: dictionaries.en.description,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    title: siteConfig.name,
    description: dictionaries.en.description,
    images: [siteConfig.ogImage],
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: dictionaries.en.description,
    images: [siteConfig.ogImage],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={archivo.variable + " " + notoKufiArabic.variable} suppressHydrationWarning>
      <body><LocaleShell>{children}</LocaleShell></body>
    </html>
  );
}
