import type { Metadata } from "next";
import FramerWrapper from "@/components/animation/FramerWrapper";
import Heading from "@/components/Heading";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Layers } from "lucide-react";
import Link from "next/link";
import { getDictionary } from "@/lib/locale";

export const generateMetadata = async (): Promise<Metadata> => ({
  title: (await getDictionary()).nav.services,
});

const servicesPage = async () => {
  const t = await getDictionary();

  return (
    <div className="relative flex w-full flex-col items-start gap-5">
      <Badge variant="secondary" className="gap-1.5 py-1">
        <Layers className="h-4 w-4" />
        {t.nav.services}
      </Badge>
      <Heading>{t.services.heading}</Heading>
      <div className="grid w-full gap-4 lg:grid-cols-3">
        {t.services.items.map((service, index) => (
          <FramerWrapper
            key={service.id}
            y={50}
            delay={0.25 + index * 0.1}
          >
            <Link
              href={{ pathname: "/contact", query: { service: service.id } }}
              className="group flex h-full flex-col gap-3 rounded-lg border bg-card p-6 transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <h2 className="text-2xl leading-tight">{service.title}</h2>
              <p className="text-lg text-muted-foreground transition-colors group-hover:text-primary-foreground">
                {service.description}
              </p>
              <span className="mt-auto flex items-center gap-2 pt-3 font-medium text-primary transition-colors group-hover:text-primary-foreground">
                {t.services.request}
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </span>
            </Link>
          </FramerWrapper>
        ))}
      </div>
    </div>
  );
};

export default servicesPage;
