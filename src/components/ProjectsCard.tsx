import Link from "next/link";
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

  const content = (
    <>
      {value.image && (
        <img
          src={value.image}
          alt=""
          width={1200}
          height={750}
          loading="lazy"
          decoding="async"
          className="mb-1 aspect-[16/10] w-full rounded-md border object-cover transition-colors group-hover:border-[hsl(var(--primary-foreground)/0.3)]"
        />
      )}
      <h2 className="break-words text-2xl leading-tight">{title}</h2>
      {description && (
        <p className="text-base leading-relaxed text-muted-foreground transition-colors group-hover:text-primary-foreground">
          {description}
        </p>
      )}
      {value.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 pt-1">
          {value.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground transition-colors group-hover:border-[hsl(var(--primary-foreground)/0.3)] group-hover:bg-[hsl(var(--primary-foreground)/0.15)] group-hover:text-primary-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
      <span className="mt-auto flex items-center gap-2 pt-3 font-medium text-primary transition-colors group-hover:text-primary-foreground">
        {value.link ? (
          <>
            {actionLabel}
            <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
          </>
        ) : (
          <>
            {requestDemoLabel}
            <ArrowRight className="h-4 w-4 rtl:rotate-180" />
          </>
        )}
      </span>
    </>
  );

  const cardClassName =
    "group flex h-full flex-col gap-3 rounded-lg border bg-card p-6 transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

  return (
    <FramerWrapper
      className="h-full"
      y={50}
      delay={Math.min(0.25 + num * 0.1, 0.6)}
    >
      {value.link ? (
        <Link
          href={value.link}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${actionLabel}: ${title}`}
          className={cardClassName}
        >
          {content}
        </Link>
      ) : (
        <Link
          href="/contact"
          aria-label={`${requestDemoLabel}: ${title}`}
          className={cardClassName}
        >
          {content}
        </Link>
      )}
    </FramerWrapper>
  );
};

export default ProjectCards;
