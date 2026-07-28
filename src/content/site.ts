export const siteConfig = {
  name: "National Committee for Digital Development",
  shortName: "NCDD",
  legalName: "National Committee for Digital Development of the Republic",
  tagline: "Building a connected, transparent future",
  description:
    "The official portal of the National Committee for Digital Development — news, public services, departments, documents, and open data for citizens and businesses.",
  url: "https://ncdd.example.gov",
  locale: "en-US",
  languages: [
    { code: "en", label: "English" },
    { code: "tj", label: "Тоҷикӣ" },
    { code: "ru", label: "Русский" },
  ],
  contact: {
    address: "12 Rudaki Avenue, Dushanbe, 734025",
    phone: "+992 37 221 00 00",
    hotline: "1414",
    email: "info@ncdd.example.gov",
    workingHours: "Mon–Fri, 09:00–18:00",
  },
  social: {
    facebook: "https://facebook.com/ncdd.example",
    instagram: "https://instagram.com/ncdd.example",
    telegram: "https://t.me/ncdd_example",
    youtube: "https://youtube.com/@ncdd.example",
    linkedin: "https://linkedin.com/company/ncdd-example",
  },
  founded: 1998,
} as const;

export const orgOverview = {
  mission:
    "To accelerate the nation's digital transformation by building trusted public infrastructure, expanding access to essential services, and empowering citizens and businesses with open, secure, and reliable digital tools.",
  vision:
    "A country where every citizen and business can access world-class public services online — simple, secure, and available to everyone, everywhere.",
  values: [
    {
      title: "Transparency",
      description:
        "We publish our decisions, spending, and performance openly so citizens can hold us accountable.",
      icon: "ShieldCheck",
    },
    {
      title: "Accessibility",
      description:
        "Every service we build meets accessibility standards and works for people of all abilities.",
      icon: "Accessibility",
    },
    {
      title: "Innovation",
      description:
        "We adopt modern, secure technology to solve real problems for citizens and institutions.",
      icon: "Sparkles",
    },
    {
      title: "Integrity",
      description:
        "We hold ourselves to the highest ethical standards in every decision we make.",
      icon: "Scale",
    },
  ],
} as const;
