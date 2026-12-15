"use client";

import { cn } from "@/lib/utils";
import {
  Code2,
  FolderOpen,
  HomeIcon,
  Layers,
  Mail,
  Users,
} from "lucide-react";
import {
  Dock,
  DockIcon,
  DockItem,
  DockLabel,
} from "@/components/animation/DockAnimation";
import type { Dictionary } from "@/config/dictionaries";
import { siteConfig } from "@/config/site.config";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const items = ([
  { key: "home", icon: HomeIcon, href: "/" },
  { key: "services", icon: Layers, href: "/services" },
  { key: "work", icon: FolderOpen, href: "/projects" },
  { key: "technologies", icon: Code2, href: "/skills" },
  { key: "about", icon: Users, href: "/about" },
  { key: "contact", icon: Mail, href: "/contact" },
] as const).filter((item) => item.href !== "/projects" || siteConfig.projects.length > 0);

const Navbar = ({ labels }: { labels: Dictionary["nav"] }) => {
  const [scrolling, setScrolling] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolling(window.scrollY > 0);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={cn(
        "fixed left-0 right-0 top-3 z-[+9999999] m-auto w-full px-2 sm:top-5 sm:w-fit sm:px-5",
        scrolling ? "hidden" : "block"
      )}
    >
      <Dock label={labels.label} className="items-end pb-2 sm:pb-3">
        {items.map(({ key, icon: Icon, href }) => (
          <DockItem
            key={href}
            href={href}
            label={labels[key]}
            isActive={pathname === href}
            className={cn(
              "aspect-square rounded-full border bg-muted text-foreground shadow-md transition-colors",
              pathname === href &&
                "!border-primary-sky bg-primary text-primary-foreground"
            )}
          >
            <DockLabel>{labels[key]}</DockLabel>
            <DockIcon>
              <Icon className="h-full w-full" />
            </DockIcon>
          </DockItem>
        ))}
      </Dock>
    </div>
  );
};

export default Navbar;
