// Every text on the site, in both languages. A key missing from Arabic is a type error.
const en = {
  switchLanguage: "التبديل إلى العربية",
  tagline: "Web & mobile apps, tech consulting",
  description:
    "MAS Tech is a small software studio in Tripoli, Libya. We design and build websites and mobile apps, and help you choose the right technology before you start.",
  intro:
    "We design and build websites and mobile apps, and help you choose the right technology before you start.",
  nav: {
    label: "Site pages",
    home: "Home",
    services: "Services",
    work: "Work",
    technologies: "Technologies",
    about: "About",
    contact: "Contact",
  },
  services: {
    heading: "What we do",
    request: "Request this service",
    // Order and ids are the same in both languages; the id goes in links and the contact form
    items: [
      {
        id: "web",
        title: "Websites & web apps",
        description: "Present your business and manage orders and bookings.",
      },
      {
        id: "mobile",
        title: "Mobile apps",
        description: "One app that runs on Android and iPhone.",
      },
      {
        id: "consulting",
        title: "Tech consulting",
        description: "We help you choose the right solution before you start.",
      },
    ],
  },
  work: {
    heading: "Our work",
    visit: "Visit site",
    requestDemo: "Request a demo",
  },
  technologies: {
    heading: "Technologies we use",
    intro:
      "We choose the tools that fit the project. These are the languages, frameworks and tools we work with.",
    languages: "Programming languages",
    frameworks: "Frameworks & libraries",
    tools: "Tools",
  },
  about: {
    heading: "About MAS Tech",
    body: "MAS Tech is a small software studio in Tripoli, Libya. We build websites, web apps and mobile apps that run on Android and iPhone. We also help you choose the right technology before you start.",
  },
  contact: {
    heading: "Contact us",
    formTitle: "Send us a message",
    formNote: "You'll return to the home page after sending.",
    name: "Name",
    namePlaceholder: "Enter your name",
    email: "Email",
    emailPlaceholder: "Enter your email",
    service: "Service",
    generalQuestion: "General question",
    message: "Your message",
    messagePlaceholder: "Your message here...",
    submit: "Submit",
    sending: "Sending...",
    required: "All fields are required.",
    failed: "Failed to send email. Please try again later.",
  },
};

export type Dictionary = typeof en;

const ar: Dictionary = {
  switchLanguage: "Switch to English",
  tagline: "تطبيقات الويب والجوال والاستشارات التقنية",
  description:
    "MAS Tech استوديو برمجيات صغير في طرابلس، ليبيا. نصمم ونبني المواقع وتطبيقات الجوال، ونساعدك على اختيار التقنية المناسبة قبل أن تبدأ.",
  intro:
    "نصمم ونبني المواقع وتطبيقات الجوال، ونساعدك على اختيار التقنية المناسبة قبل أن تبدأ.",
  nav: {
    label: "صفحات الموقع",
    home: "الرئيسية",
    services: "الخدمات",
    work: "أعمالنا",
    technologies: "التقنيات",
    about: "من نحن",
    contact: "تواصل معنا",
  },
  services: {
    heading: "ماذا نقدم",
    request: "اطلب هذه الخدمة",
    items: [
      {
        id: "web",
        title: "المواقع وتطبيقات الويب",
        description: "اعرض نشاطك التجاري وأدر الطلبات والحجوزات.",
      },
      {
        id: "mobile",
        title: "تطبيقات الجوال",
        description: "تطبيق واحد يعمل على أندرويد وآيفون.",
      },
      {
        id: "consulting",
        title: "الاستشارات التقنية",
        description: "نساعدك على اختيار الحل المناسب قبل أن تبدأ.",
      },
    ],
  },
  work: {
    heading: "أعمالنا",
    visit: "زيارة الموقع",
    requestDemo: "اطلب عرضاً تجريبياً",
  },
  technologies: {
    heading: "التقنيات التي نستخدمها",
    intro:
      "نختار الأدوات التي تناسب المشروع. هذه هي اللغات وأطر العمل والأدوات التي نعمل بها.",
    languages: "لغات البرمجة",
    frameworks: "أطر العمل والمكتبات",
    tools: "الأدوات",
  },
  about: {
    heading: "عن MAS Tech",
    body: "MAS Tech استوديو برمجيات صغير في طرابلس، ليبيا. نبني المواقع وتطبيقات الويب وتطبيقات الجوال التي تعمل على أندرويد وآيفون. ونساعدك أيضاً على اختيار التقنية المناسبة قبل أن تبدأ.",
  },
  contact: {
    heading: "تواصل معنا",
    formTitle: "أرسل لنا رسالة",
    formNote: "ستعود إلى الصفحة الرئيسية بعد الإرسال.",
    name: "الاسم",
    namePlaceholder: "أدخل اسمك",
    email: "البريد الإلكتروني",
    emailPlaceholder: "أدخل بريدك الإلكتروني",
    service: "الخدمة",
    generalQuestion: "استفسار عام",
    message: "رسالتك",
    messagePlaceholder: "اكتب رسالتك هنا...",
    submit: "إرسال",
    sending: "جارٍ الإرسال...",
    required: "جميع الحقول مطلوبة.",
    failed: "تعذّر إرسال الرسالة. حاول مرة أخرى لاحقاً.",
  },
};

export const dictionaries = { en, ar };

export type Locale = keyof typeof dictionaries;
