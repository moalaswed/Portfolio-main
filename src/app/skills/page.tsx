import type { Metadata } from "next";
import FramerWrapper from "@/components/animation/FramerWrapper";
import Heading from "@/components/Heading";
import { Badge } from "@/components/ui/badge";
import { Code2 } from "lucide-react";
import SkillsFooter from "@/components/SkillsFooter";
import { siteConfig } from "@/config/site.config";
import { getDictionary } from "@/lib/locale";

export const generateMetadata = async (): Promise<Metadata> => ({
  title: (await getDictionary()).nav.technologies,
});

const technologiesPage = async () => {
  const t = await getDictionary();

  return (
    <div className="relative flex w-full flex-col items-start gap-5">
      <Badge variant="secondary" className="gap-1.5 py-1">
        <Code2 className="h-4 w-4" />
        {t.nav.technologies}
      </Badge>
      <Heading>{t.technologies.heading}</Heading>
      <FramerWrapper y={0} x={200}>
        <p className="max-w-3xl text-xl max-sm:text-lg">
          {t.technologies.intro}
        </p>
      </FramerWrapper>
      <FramerWrapper y={100} delay={0.3} className="block w-full">
        <h2 className="mb-4 text-2xl max-sm:text-xl">{t.technologies.languages}</h2>
        <div className="grid w-full grid-cols-7 gap-4 max-lg:grid-cols-4 max-md:grid-cols-3 max-sm:grid-cols-2">
          <SkillsFooter items={siteConfig.technologies.languages} />
        </div>
      </FramerWrapper>
      <FramerWrapper y={100} delay={0.32} className="block w-full">
        <h2 className="mb-4 text-2xl max-sm:text-xl">{t.technologies.frameworks}</h2>
        <div className="grid w-full grid-cols-7 gap-4 max-lg:grid-cols-4 max-md:grid-cols-3 max-sm:grid-cols-2">
          <SkillsFooter items={siteConfig.technologies.frameworks} />
        </div>
      </FramerWrapper>
      <FramerWrapper y={100} delay={0.34} className="block w-full">
        <h2 className="mb-4 text-2xl max-sm:text-xl">{t.technologies.tools}</h2>
        <div className="grid w-full grid-cols-7 gap-4 max-lg:grid-cols-4 max-md:grid-cols-3 max-sm:grid-cols-2">
          <SkillsFooter items={siteConfig.technologies.tools} />
        </div>
      </FramerWrapper>
    </div>
  );
};

export default technologiesPage;
