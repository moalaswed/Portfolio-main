import type { Metadata } from "next";
import Heading from "@/components/Heading";
import { Badge } from "@/components/ui/badge";
import { FolderOpen } from "lucide-react";
import ProjectCards from "@/components/ProjectsCard";
import { siteConfig } from "@/config/site.config";
import { dictionaries } from "@/config/dictionaries";
import { getDictionary, getLocale } from "@/lib/locale";

export const generateMetadata = async (): Promise<Metadata> => ({
  title: (await getDictionary()).nav.work,
});

const projectsPage = async () => {
  const locale = await getLocale();
  const t = dictionaries[locale];

  return (
    <div className="relative flex w-full flex-col items-start gap-5">
      <Badge variant="secondary" className="gap-1.5 py-1">
        <FolderOpen className="h-4 w-4" />
        {t.nav.work}
      </Badge>
      <Heading>{t.work.heading}</Heading>
      <div className="flex w-full flex-row flex-wrap gap-4 max-lg:flex-col">
        {siteConfig.projects.map((project, index) => (
          <ProjectCards
            key={project.id}
            value={project}
            num={index}
            locale={locale}
            visitLabel={t.work.visit}
            requestDemoLabel={t.work.requestDemo}
          />
        ))}
      </div>
    </div>
  );
};

export default projectsPage;
