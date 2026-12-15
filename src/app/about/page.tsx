import type { Metadata } from "next";
import FramerWrapper from "@/components/animation/FramerWrapper";
import Heading from "@/components/Heading";
import { Badge } from "@/components/ui/badge";
import { Users } from "lucide-react";
import { getDictionary } from "@/lib/locale";

export const generateMetadata = async (): Promise<Metadata> => ({
  title: (await getDictionary()).nav.about,
});

const aboutPage = async () => {
  const t = await getDictionary();

  return (
    <div className="relative flex w-full flex-col items-start gap-5">
      <Badge variant="secondary" className="gap-1.5 py-1">
        <Users className="h-4 w-4" />
        {t.nav.about}
      </Badge>
      <Heading>{t.about.heading}</Heading>
      <FramerWrapper y={0} x={100}>
        <p className="max-w-3xl text-xl max-sm:text-lg">
          {t.about.body}
        </p>
      </FramerWrapper>
    </div>
  );
};

export default aboutPage;
