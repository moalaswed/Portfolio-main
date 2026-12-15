import { cn } from "@/lib/utils";
import { Facebook } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { buttonVariants } from "./ui/button";
import Link from "next/link";
import FramerWrapper from "./animation/FramerWrapper";
import { siteConfig } from "@/config/site.config";

const SocialLinks = () => {
  const links = [
    {
      name: "WhatsApp",
      link: siteConfig.contact.whatsapp,
      icon: <FaWhatsapp size={20} />,
    },
    {
      name: "Facebook",
      link: siteConfig.contact.facebook,
      icon: <Facebook />,
    },
  ].filter((item) => item.link);

  if (links.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-3">
      {links.map((item, index) => (
        <FramerWrapper key={item.name} delay={0.55 + index * 0.125} y={50}>
          <Link
            target="_blank"
            rel="noopener noreferrer"
            href={item.link}
            aria-label={item.name}
            className={cn(buttonVariants({ variant: "outline", size: "icon" }))}
          >
            {item.icon}
          </Link>
        </FramerWrapper>
      ))}
    </div>
  );
};

export default SocialLinks;
