import type { EventItem } from "@/types/content";

export const events: EventItem[] = [
  {
    slug: "digital-gov-forum-2026",
    title: "National Digital Government Forum 2026",
    description:
      "A two-day forum bringing together public officials, technologists, and civil society to shape the future of digital public services.",
    date: "2026-09-14",
    endDate: "2026-09-15",
    time: "09:00 – 17:00",
    location: "National Convention Center, Dushanbe",
    category: "Conference",
    media: { tone: "primary", icon: "Presentation" },
  },
  {
    slug: "open-data-hackathon",
    title: "Open Data Hackathon",
    description:
      "48 hours of building civic-tech prototypes using open government datasets. Prizes for the top three teams.",
    date: "2026-08-22",
    endDate: "2026-08-24",
    time: "Starts 18:00 Friday",
    location: "Innovation Hub, Dushanbe",
    category: "Hackathon",
    media: { tone: "accent", icon: "Code" },
  },
  {
    slug: "sme-digital-clinic",
    title: "SME Digital Adoption Clinic",
    description:
      "Free one-on-one consultations for small business owners on e-commerce, digital payments, and cybersecurity basics.",
    date: "2026-08-05",
    time: "10:00 – 16:00",
    location: "Regional Service Center, Khujand",
    category: "Workshop",
    media: { tone: "sunrise", icon: "Handshake" },
  },
  {
    slug: "cybersecurity-town-hall",
    title: "Public Town Hall: Staying Safe Online",
    description:
      "An open Q&A session with the Cybersecurity Department on protecting personal data and recognizing scams.",
    date: "2026-07-30",
    time: "15:00 – 17:00",
    location: "Online (livestream)",
    category: "Public Forum",
    media: { tone: "navy", icon: "ShieldCheck" },
  },
  {
    slug: "youth-coding-showcase",
    title: "Youth Coding Academy Showcase",
    description:
      "Students from the Youth Coding Academy present final projects from this term's program to families and mentors.",
    date: "2026-08-12",
    time: "13:00 – 16:00",
    location: "Youth Innovation Center, Dushanbe",
    category: "Community",
    media: { tone: "forest", icon: "GraduationCap" },
  },
  {
    slug: "annual-budget-consultation",
    title: "Public Consultation on 2027 Digital Budget",
    description:
      "Citizens and civil society organizations are invited to review and comment on the proposed 2027 digital transformation budget.",
    date: "2026-09-02",
    time: "11:00 – 13:00",
    location: "Online and in-person, Committee Headquarters",
    category: "Public Forum",
    media: { tone: "slate", icon: "Landmark" },
  },
];

export function getEventBySlug(slug: string) {
  return events.find((e) => e.slug === slug);
}

export const eventCategories = Array.from(
  new Set(events.map((e) => e.category))
);
