"use client";

import Heading from "@/components/Heading";
import { Badge } from "@/components/ui/badge";
import { FolderOpen } from "lucide-react";
import ProjectCards from "@/components/ProjectsCard";
import { siteConfig } from "@/config/site.config";

import { useLocale } from "@/components/LocaleProvider";

const ProjectsPage = () => {
  const { locale, t } = useLocale();

  return (
    <div className="relative flex w-full flex-col items-start gap-5">
      <Badge variant="secondary" className="gap-1.5 py-1">
        <FolderOpen className="h-4 w-4" />
        {t.nav.work}
      </Badge>
      <Heading>{t.work.heading}</Heading>
      <div className="grid w-full gap-4 sm:grid-cols-2 lg:grid-cols-3">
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

export default ProjectsPage;
