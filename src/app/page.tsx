import HeroImage from "@/components/HeroImage";
import HeroTexts from "@/components/HeroTexts";
import SocialLinks from "@/components/SocialLinks";
import FramerWrapper from "@/components/animation/FramerWrapper";
import { getDictionary } from "@/lib/locale";

export default async function Home() {
  const t = await getDictionary();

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
