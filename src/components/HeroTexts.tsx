import Link from "next/link";
import { buttonVariants } from "./ui/button";
import type { Dictionary } from "@/config/dictionaries";
import { siteConfig } from "@/config/site.config";

const HeroTexts = ({ t }: { t: Dictionary }) => (
  <>
    <h1 className="name_underline text-[clamp(3rem,7vw,6rem)] leading-none">
      {siteConfig.name}
    </h1>
    <p className="text-2xl font-medium max-sm:text-xl">{t.tagline}</p>
    <p className="max-w-xl text-lg text-muted-foreground">{t.intro}</p>
    <Link href="/contact" className={buttonVariants({ size: "lg" })}>
      {t.contact.heading}
    </Link>
  </>
);

export default HeroTexts;
