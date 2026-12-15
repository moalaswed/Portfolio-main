import { cn } from "@/lib/utils";

interface LogoProps {
  /** The background the logo sits on */
  variant: "light" | "dark";
  /** Applied to the mark; set its height here */
  className?: string;
  withName?: boolean;
}

const Logo = ({ variant, className, withName }: LogoProps) => {
  const onDark = variant === "dark";
  const mark = (
    <svg
      viewBox="120 200 790 600"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0", className)}
      {...(withName
        ? { "aria-hidden": true }
        : { role: "img", "aria-label": "MAS Tech" })}
    >
      <polygon
        points="240,200 410,200 500,380 590,200 760,200 840,600 670,600 634,421 500,690 366,421 290,800 120,800"
        fill={onDark ? "#FFFFFF" : "#0A0C10"}
      />
      <rect
        x="670"
        y="670"
        width="240"
        height="130"
        fill={onDark ? "#B4BCC9" : "#0F2A6B"}
      />
    </svg>
  );

  if (!withName) return mark;

  return (
    <span className="inline-flex items-center gap-2.5">
      {mark}
      <span
        className={cn(
          "brand-heading whitespace-nowrap text-xl",
          onDark ? "text-white" : "text-foreground"
        )}
      >
        MAS Tech
      </span>
    </span>
  );
};

export default Logo;
