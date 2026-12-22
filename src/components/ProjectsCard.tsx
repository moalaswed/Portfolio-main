import { cn } from "@/lib/utils";
import Link from "next/link";
import { buttonVariants } from "./ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import FramerWrapper from "./animation/FramerWrapper";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Locale } from "@/config/dictionaries";
import type { LocalizedText, Project } from "@/config/site.config";

const resolveText = (text: LocalizedText, locale: Locale) =>
  typeof text === "string" ? text : text[locale];

interface ProjectCardProps {
  value: Project;
  num: number;
  locale: Locale;
  visitLabel: string;
  requestDemoLabel: string;
}

const ProjectCards: React.FC<ProjectCardProps> = ({
  value,
  num,
  locale,
  visitLabel,
  requestDemoLabel,
}) => {
  const title = resolveText(value.title, locale);
  const description = value.description
    ? resolveText(value.description, locale)
    : undefined;
  const actionLabel = value.linkLabel
    ? resolveText(value.linkLabel, locale)
    : visitLabel;

  return (
    <FramerWrapper
      className="flex w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-0.75rem)]"
      y={0}
      scale={0.8}
      delay={Math.min(num * 0.1, 0.6)}
      duration={0.2}
    >
      <Card className="flex w-full flex-col justify-between">
        <div>
          <CardHeader className="pb-4">
            <CardTitle className="break-words text-xl">{title}</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            {description && (
              <p className="text-sm leading-relaxed text-muted-foreground">
                {description}
              </p>
            )}
            <div className="flex flex-wrap gap-1.5">
              {value.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
          </CardContent>
        </div>
        <CardFooter>
          {value.link ? (
            <Link
              href={value.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${actionLabel}: ${title}`}
              className={cn(buttonVariants({ size: "sm" }), "flex-1")}
            >
              {actionLabel}
              <ArrowUpRight className="ms-1 h-4 w-4 rtl:-scale-x-100" />
            </Link>
          ) : (
            <Link
              href="/contact"
              aria-label={`${requestDemoLabel}: ${title}`}
              className={cn(buttonVariants({ size: "sm" }), "flex-1")}
            >
              {requestDemoLabel}
              <ArrowRight className="ms-1 h-4 w-4 rtl:rotate-180" />
            </Link>
          )}
        </CardFooter>
      </Card>
    </FramerWrapper>
  );
};

export default ProjectCards;
