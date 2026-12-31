import type { Locale } from "@/config/dictionaries";

export type LocalizedText = string | Record<Locale, string>;

export interface Project {
  id: string;
  title: LocalizedText;
  link?: string;
  linkLabel?: LocalizedText;
  description?: LocalizedText;
  // Preview image under public/, 16:10
  image?: string;
  tags: string[];
}

const projects: Project[] = [
  {
    id: "mas-erp",
    image: "/projects/mas-erp.webp",
    title: "MAS ERP",
    description: {
      en: "Multi-branch ERP for Windows: sales, barcode POS, inventory, accounting, payroll, and fixed assets. Branch sales devices keep selling offline and sync with a central server when the connection returns.",
      ar: "نظام ERP متعدد الفروع لويندوز: المبيعات ونقطة البيع بالباركود والمخازن والمحاسبة والرواتب والأصول الثابتة. أجهزة البيع في الفروع تواصل البيع دون إنترنت وتتزامن مع الخادم المركزي عند عودة الاتصال.",
    },
    tags: ["Flutter", "Dart", "PostgreSQL", "SQLite", "Windows Desktop"],
  },
  {
    id: "fendi-ly",
    image: "/projects/fendi-ly.webp",
    title: "FENDI LY",
    link: "https://fendi-ly.vercel.app",
    description: {
      en: "Corporate website, product catalog, and admin dashboard for FENDI Plastic Industry in Libya, showcasing electrical conduits, industrial drums, agricultural supplies, and household products.",
      ar: "موقع تعريفي وكتالوج منتجات ولوحة تحكم لشركة الفاندي للصناعات البلاستيكية في ليبيا، لعرض التمديدات الكهربائية، البراميل الصناعية، المستلزمات الزراعية، والأدوات المنزلية.",
    },
    tags: ["Next.js", "TypeScript", "MariaDB", "Tailwind CSS"],
  },
  {
    id: "integrated-accounting-system",
    image: "/projects/integrated-accounting-system.webp",
    title: {
      en: "Integrated Accounting System",
      ar: "النظام المحاسبي المتكامل",
    },
    description: {
      en: "Offline Windows desktop accounting system with automated double-entry bookkeeping, perpetual inventory, POS, payroll, and PDF/Excel financial reporting over PostgreSQL.",
      ar: "نظام محاسبي متكامل لسطح المكتب (ويندوز) يعمل دون إنترنت، يدعم القيد المزدوج الآلي، الجرد المستمر، نقاط البيع، الرواتب، والتقارير المالية بصيغ PDF وExcel عبر PostgreSQL.",
    },
    tags: ["Flutter", "Dart", "PostgreSQL", "Windows Desktop"],
  },
  {
    id: "nsr-web-v2",
    image: "/projects/nsr-web-v2.webp",
    title: {
      en: "NSR IT International",
      ar: "شركة نسر العالمية لتقنية المعلومات",
    },
    link: "https://www.nsr.ly/en",
    description: {
      en: "Bilingual corporate website and content management dashboard for NSR IT International, built with Next.js, TypeScript, Prisma, Three.js, and GSAP animations.",
      ar: "موقع تعريفي ثنائي اللغة ولوحة تحكم لإدارة المحتوى لشركة نسر العالمية لتقنية المعلومات، مبني باستخدام Next.js وTypeScript وPrisma مع رسوميات Three.js وحركات GSAP.",
    },
    tags: ["Next.js", "TypeScript", "Prisma", "Three.js", "Tailwind CSS"],
  },
  {
    id: "interior-ministry-vehicle-system",
    image: "/projects/interior-ministry-vehicle-system.webp",
    title: {
      en: "Interior Ministry Vehicle System",
      ar: "منظومة إدارة مركبات وزارة الداخلية",
    },
    link: "https://github.com/moalaswed/Interior-Ministry-Vehicle-System",
    linkLabel: {
      en: "View on GitHub",
      ar: "عرض على GitHub",
    },
    description: {
      en: "Fleet management system built with Laravel and Filament for managing vehicles, drivers, movement permits, maintenance work orders, spare parts inventory, accidents, and PDF/Excel reports.",
      ar: "منظومة متكاملة لإدارة أسطول المركبات مبنية بـ Laravel وFilament لإدارة المركبات، السائقين، أذونات الحركة، أوامر الصيانة، مخزون قطع الغيار، الحوادث، وتقارير PDF وExcel.",
    },
    tags: ["Laravel", "PHP", "Filament"],
  },
];

export const siteConfig = {
  name: "MAS Tech",

  // Full URLs. A link left empty is hidden on the site.
  contact: {
    whatsapp: "",
    facebook: "",
  },

  ogImage: {
    url: "/brand/cover.png",
    width: 1640,
    height: 720,
    alt: "MAS Tech: web & mobile apps, tech consulting",
  },

  technologies: {
    languages: [
      {
        name: "HTML5",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
      },
      {
        name: "CSS3",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
      },
      {
        name: "JavaScript",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
      },
      {
        name: "TypeScript",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
      },
      {
        name: "PHP",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg",
      },
      {
        name: "Python",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
      },
      {
        name: "Dart",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dart/dart-original.svg",
      },
    ],
    frameworks: [
      {
        name: "React",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
      },
      {
        name: "Next.js",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
      },
      {
        name: "Vue.js",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg",
      },
      {
        name: "Django",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg",
      },
      {
        name: "Tailwind CSS",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
      },
      {
        name: "Material UI",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/materialui/materialui-original.svg",
      },
      {
        name: "Flutter",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg",
      },
    ],
    tools: [
      {
        name: "Git",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
      },
      {
        name: "GitHub",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
      },
      {
        name: "VS Code",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg",
      },
      {
        name: "Docker",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
      },
      {
        name: "Firebase",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg",
      },
      {
        name: "MongoDB",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
      },
      {
        name: "PostgreSQL",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
      },
    ],
  },

  // Leave empty to remove Work from the navigation
  projects,
};
