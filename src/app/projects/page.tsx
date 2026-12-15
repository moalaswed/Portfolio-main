import type { Metadata } from "next";
import Heading from "@/components/Heading";
import { Badge } from "@/components/ui/badge";
import { FolderOpen } from "lucide-react";
import ProjectCards from "@/components/ProjectsCard";
import { siteConfig } from "@/config/site.config";
import { getDictionary } from "@/lib/locale";

export const generateMetadata = async (): Promise<Metadata> => ({
  title: (await getDictionary()).nav.work,
});

const projectsPage = async () => {
  const t = await getDictionary();

  return (
    <div className="relative flex w-full flex-col items-start gap-5">
      <Badge variant="secondary" className="gap-1.5 py-1">
        <FolderOpen className="h-4 w-4" />
        {t.nav.work}
      </Badge>
      <Heading>{t.work.heading}</Heading>
      <div className="flex w-full flex-row flex-wrap gap-4 max-lg:flex-col">
        {siteConfig.projects.map((project, index) => (
          <ProjectCards key={project.link} value={project} num={index} visitLabel={t.work.visit} />
        ))}
      </div>
    </div>
  );
};

export default projectsPage;
