import type { Department } from "@/types/content";

export const departments: Department[] = [
  {
    slug: "digital-services",
    name: "Department of Digital Services",
    shortName: "Digital Services",
    description:
      "Designs and operates citizen-facing digital services, including the national services portal and mobile applications.",
    head: "Nodira Karimova",
    email: "digital.services@ncdd.example.gov",
    phone: "+992 37 221 00 11",
    responsibilities: [
      "National services portal and mobile app",
      "Digital ID and e-signature infrastructure",
      "Service design and user research",
      "API platform for public institutions",
    ],
    icon: "LayoutGrid",
  },
  {
    slug: "infrastructure",
    name: "Department of Infrastructure & Connectivity",
    shortName: "Infrastructure",
    description:
      "Expands broadband access and manages the national data center and cloud infrastructure powering government services.",
    head: "Sherali Rahimov",
    email: "infrastructure@ncdd.example.gov",
    phone: "+992 37 221 00 12",
    responsibilities: [
      "Rural broadband expansion (Last Mile program)",
      "National data center operations",
      "Government cloud platform",
      "Smart cities connectivity",
    ],
    icon: "Signal",
  },
  {
    slug: "cybersecurity",
    name: "Department of Cybersecurity",
    shortName: "Cybersecurity",
    description:
      "Protects national digital infrastructure and coordinates incident response through the national CERT.",
    head: "Farrukh Yusupov",
    email: "cybersecurity@ncdd.example.gov",
    phone: "+992 37 221 00 13",
    responsibilities: [
      "National CERT (Computer Emergency Response Team)",
      "Security audits of public systems",
      "Public awareness campaigns",
      "Critical infrastructure protection",
    ],
    icon: "ShieldCheck",
  },
  {
    slug: "open-data-transparency",
    name: "Department of Open Data & Transparency",
    shortName: "Open Data",
    description:
      "Publishes government data and manages e-procurement, budget, and freedom-of-information platforms.",
    head: "Malika Tashkentova",
    email: "opendata@ncdd.example.gov",
    phone: "+992 37 221 00 14",
    responsibilities: [
      "Open Data Portal",
      "E-procurement platform",
      "Budget transparency dashboards",
      "Freedom of information requests",
    ],
    icon: "Database",
  },
  {
    slug: "economic-development",
    name: "Economic Development Unit",
    shortName: "Economic Development",
    description:
      "Supports the digital transformation of small and medium enterprises through grants, training, and advisory services.",
    head: "Dilshod Nazarov",
    email: "economic.development@ncdd.example.gov",
    phone: "+992 37 221 00 15",
    responsibilities: [
      "SME Digital Adoption Grants",
      "Digital skills training for entrepreneurs",
      "E-commerce enablement",
      "Fintech policy coordination",
    ],
    icon: "Handshake",
  },
  {
    slug: "legal-policy",
    name: "Department of Legal & Regulatory Affairs",
    shortName: "Legal & Policy",
    description:
      "Drafts digital governance legislation and ensures regulatory compliance across all Committee programs.",
    head: "Zarina Ismoilova",
    email: "legal@ncdd.example.gov",
    phone: "+992 37 221 00 16",
    responsibilities: [
      "Legislative drafting and review",
      "Data protection compliance",
      "International regulatory cooperation",
      "Public consultations",
    ],
    icon: "Gavel",
  },
  {
    slug: "education-partnerships",
    name: "Education & Partnerships Team",
    shortName: "Education",
    description:
      "Runs digital literacy programs for youth and coordinates partnerships with universities and international organizations.",
    head: "Aziz Rustamov",
    email: "education@ncdd.example.gov",
    phone: "+992 37 221 00 17",
    responsibilities: [
      "Youth Coding Academy",
      "Teacher digital literacy training",
      "University and NGO partnerships",
      "International donor coordination",
    ],
    icon: "GraduationCap",
  },
  {
    slug: "communications",
    name: "Communications Office",
    shortName: "Communications",
    description:
      "Manages public communications, media relations, and the Committee's digital presence.",
    head: "Gulnora Sharipova",
    email: "communications@ncdd.example.gov",
    phone: "+992 37 221 00 18",
    responsibilities: [
      "Press releases and media relations",
      "Public website and social media",
      "Citizen feedback coordination",
      "Public awareness campaigns",
    ],
    icon: "Megaphone",
  },
];

export function getDepartmentBySlug(slug: string) {
  return departments.find((d) => d.slug === slug);
}
