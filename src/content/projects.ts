import type { MediaPlaceholder } from "@/types/content";

export interface ProjectItem {
  slug: string;
  title: string;
  summary: string;
  status: "Active" | "Completed" | "Upcoming";
  timeline: string;
  budget: string;
  partners: string[];
  media: MediaPlaceholder;
}

export const projects: ProjectItem[] = [
  {
    slug: "last-mile-connectivity",
    title: "Last Mile Connectivity Program",
    summary: "Bringing fiber broadband to rural villages, prioritizing schools and medical clinics.",
    status: "Active",
    timeline: "2023 – 2027",
    budget: "$42M",
    partners: ["World Bank Digital Development", "Ministry of Economic Development"],
    media: { tone: "forest", icon: "Signal" },
  },
  {
    slug: "national-digital-id",
    title: "National Digital ID",
    summary: "A secure, biometric-backed digital identity used to access 40+ public services online.",
    status: "Active",
    timeline: "2017 – Ongoing",
    budget: "$18M",
    partners: ["UNDP", "National Bank"],
    media: { tone: "primary", icon: "IdCard" },
  },
  {
    slug: "gov-cloud",
    title: "Government Cloud Platform",
    summary: "A secure, shared cloud infrastructure hosting services for over 60 public institutions.",
    status: "Active",
    timeline: "2021 – Ongoing",
    budget: "$26M",
    partners: ["GIZ Digital Cooperation"],
    media: { tone: "navy", icon: "Database" },
  },
  {
    slug: "smart-cities",
    title: "Smart Cities Initiative",
    summary: "Free public Wi-Fi, smart lighting, and traffic sensors deployed across 30 cities.",
    status: "Active",
    timeline: "2024 – 2028",
    budget: "$31M",
    partners: ["European Union Delegation"],
    media: { tone: "slate", icon: "Wifi" },
  },
  {
    slug: "youth-coding-academy",
    title: "Youth Coding Academy",
    summary: "Free after-school coding and robotics classes for students aged 13–18.",
    status: "Active",
    timeline: "2022 – Ongoing",
    budget: "$4.2M",
    partners: ["National Technical University"],
    media: { tone: "accent", icon: "GraduationCap" },
  },
  {
    slug: "e-procurement-modernization",
    title: "E-Procurement Modernization",
    summary: "A fully rebuilt public procurement platform with open-contracting data standards.",
    status: "Completed",
    timeline: "2020 – 2024",
    budget: "$9.5M",
    partners: ["World Bank Digital Development"],
    media: { tone: "sunrise", icon: "Gavel" },
  },
  {
    slug: "digital-courts",
    title: "Digital Courts Pilot",
    summary: "Piloting e-filing and virtual hearings in three regional courts ahead of a national rollout.",
    status: "Upcoming",
    timeline: "2027 – 2029",
    budget: "$12M (proposed)",
    partners: ["Ministry of Justice"],
    media: { tone: "primary", icon: "Scale" },
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((p) => p.slug === slug);
}
