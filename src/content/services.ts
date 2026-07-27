export interface ServiceItem {
  slug: string;
  title: string;
  description: string;
  icon: string;
  category: string;
}

export const services: ServiceItem[] = [
  {
    slug: "digital-id",
    title: "National Digital ID",
    description: "Verify your identity online to access 40+ government services securely.",
    icon: "IdCard",
    category: "Identity",
  },
  {
    slug: "e-procurement",
    title: "E-Procurement Platform",
    description: "Browse public tenders, submit bids, and track contract awards transparently.",
    icon: "Gavel",
    category: "Business",
  },
  {
    slug: "open-data",
    title: "Open Data Portal",
    description: "Access and download machine-readable government datasets via free APIs.",
    icon: "Database",
    category: "Transparency",
  },
  {
    slug: "business-registration",
    title: "Business Registration",
    description: "Register a new business online in under 20 minutes, no office visit required.",
    icon: "Building2",
    category: "Business",
  },
  {
    slug: "sme-grants",
    title: "SME Digital Grants",
    description: "Apply for funding and support to modernize your small business operations.",
    icon: "Handshake",
    category: "Business",
  },
  {
    slug: "cert-reporting",
    title: "Cybersecurity Incident Reporting",
    description: "Report a cybersecurity incident to the national CERT and get support 24/7.",
    icon: "ShieldCheck",
    category: "Security",
  },
  {
    slug: "public-wifi",
    title: "Public Wi-Fi Locator",
    description: "Find free, secure public Wi-Fi hotspots in city centers near you.",
    icon: "Wifi",
    category: "Infrastructure",
  },
  {
    slug: "feedback",
    title: "Feedback & Complaints",
    description: "Submit feedback, ask a question, or file a complaint about a public service.",
    icon: "MessageSquare",
    category: "Support",
  },
];
