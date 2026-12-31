"use client";

import HeroImage from "@/components/HeroImage";
import HeroTexts from "@/components/HeroTexts";
import SocialLinks from "@/components/SocialLinks";
import FramerWrapper from "@/components/animation/FramerWrapper";
import { useLocale } from "@/components/LocaleProvider";

export default function Home() {
  const { t } = useLocale();

  return (
    <>
      {/* LEFT SIDE  */}
      <FramerWrapper
        className="flex flex-col items-start gap-6 lg:flex-1 lg:self-center"
        y={0}
        x={-100}
      >
        <HeroTexts t={t} />
        <SocialLinks />
      </FramerWrapper>
      {/* RIGHT SIDE  */}
      <FramerWrapper
        className="w-[45%] self-center max-lg:hidden"
        y={0}
        x={100}
      >
        <HeroImage />
      </FramerWrapper>
    </>
  );
}
