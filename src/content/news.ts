import type { NewsArticle } from "@/types/content";

export const newsArticles: NewsArticle[] = [
  {
    slug: "national-digital-id-launch",
    title: "National Digital ID rolls out to all regions",
    excerpt:
      "Citizens can now register for the National Digital ID from any regional service center, cutting document processing time by 70%.",
    body: [
      "The National Digital ID program has completed its rollout to all regions after a successful pilot phase in the capital. The initiative allows citizens to verify their identity online for over 40 government services without visiting an office in person.",
      "During the pilot, average processing time for identity-dependent services fell from 12 days to under 48 hours. The Committee expects nationwide adoption to save citizens an estimated 2 million hours annually.",
      "Registration is available at any regional service center or through the mobile application, with biometric verification completed in under five minutes.",
    ],
    category: "Press Release",
    tags: ["Digital ID", "Public Services", "Infrastructure"],
    date: "2026-07-18",
    readingTime: 4,
    author: "Communications Office",
    featured: true,
    media: { tone: "primary", icon: "IdCard" },
  },
  {
    slug: "open-data-portal-2-0",
    title: "Open Data Portal 2.0 launches with 120 new datasets",
    excerpt:
      "The redesigned Open Data Portal adds machine-readable APIs, dataset versioning, and dashboards for budget and infrastructure spending.",
    body: [
      "The Committee has relaunched its Open Data Portal with a modern interface, REST APIs, and 120 newly published datasets covering budget execution, infrastructure projects, and demographic statistics.",
      "Developers and researchers can now access historical versions of every dataset, subscribe to update notifications, and explore data through interactive dashboards without writing a single line of code.",
    ],
    category: "Announcement",
    tags: ["Open Data", "Transparency", "Technology"],
    date: "2026-07-10",
    readingTime: 3,
    author: "Digital Services Department",
    featured: true,
    media: { tone: "accent", icon: "Database" },
  },
  {
    slug: "cybersecurity-awareness-month",
    title: "Committee launches national cybersecurity awareness campaign",
    excerpt:
      "A month-long public campaign will provide free resources to help citizens and small businesses protect themselves online.",
    body: [
      "In partnership with regional universities, the Committee is launching a nationwide cybersecurity awareness campaign featuring free workshops, downloadable guides, and a public helpline for reporting incidents.",
      "Small businesses can request a free basic security assessment through the campaign portal, part of a broader effort to reduce cyber-incidents affecting the private sector by 30% over the next two years.",
    ],
    category: "Announcement",
    tags: ["Cybersecurity", "Public Awareness"],
    date: "2026-06-29",
    readingTime: 3,
    author: "Cybersecurity Department",
    media: { tone: "navy", icon: "ShieldCheck" },
  },
  {
    slug: "rural-broadband-milestone",
    title: "Rural broadband program connects its 500th village",
    excerpt:
      "The Last Mile Connectivity initiative has now brought high-speed internet access to over 500 rural communities nationwide.",
    body: [
      "The Last Mile Connectivity program reached a major milestone this week, connecting its 500th village to high-speed fiber internet. The program prioritizes communities near schools and medical clinics.",
      "Over 45,000 households have gained first-time internet access since the program began three years ago, with an additional 200 villages scheduled for connection by the end of next year.",
    ],
    category: "Project Update",
    tags: ["Infrastructure", "Connectivity", "Rural Development"],
    date: "2026-06-14",
    readingTime: 5,
    author: "Infrastructure Department",
    media: { tone: "forest", icon: "Signal" },
  },
  {
    slug: "sme-digital-grants-2026",
    title: "Applications open for 2026 SME Digital Adoption Grants",
    excerpt:
      "Small and medium enterprises can now apply for grants of up to 15,000 somoni to modernize operations with digital tools.",
    body: [
      "The Committee has opened applications for its annual SME Digital Adoption Grant program, offering funding and technical support to small businesses adopting e-commerce, digital payments, and inventory management systems.",
      "Last year's cohort of 340 businesses reported an average revenue increase of 22% within six months of implementing new digital tools.",
    ],
    category: "Announcement",
    tags: ["SME", "Grants", "Economy"],
    date: "2026-06-02",
    readingTime: 4,
    author: "Economic Development Unit",
    media: { tone: "sunrise", icon: "Handshake" },
  },
  {
    slug: "annual-report-2025-published",
    title: "2025 Annual Report published: record year for e-government uptake",
    excerpt:
      "Our latest annual report shows a 58% year-on-year increase in citizens using online government services.",
    body: [
      "The Committee has published its 2025 Annual Report, documenting a record year for digital public service adoption. Online transactions grew 58% year-on-year, with citizen satisfaction scores reaching an all-time high of 4.6 out of 5.",
      "The full report, including budget execution and audited financials, is available in the Documents section.",
    ],
    category: "Press Release",
    tags: ["Annual Report", "Transparency"],
    date: "2026-05-20",
    readingTime: 6,
    author: "Communications Office",
    media: { tone: "primary", icon: "FileBarChart" },
  },
  {
    slug: "youth-coding-academy",
    title: "Youth Coding Academy expands to five new regions",
    excerpt:
      "Free after-school coding programs for students aged 13–18 are now available in five additional regions.",
    body: [
      "Following strong demand, the Youth Coding Academy is expanding from the capital to five additional regions this autumn, offering free after-school programming, robotics, and digital literacy classes to students aged 13–18.",
    ],
    category: "Project Update",
    tags: ["Education", "Youth", "Digital Literacy"],
    date: "2026-05-08",
    readingTime: 3,
    author: "Education Partnerships Team",
    media: { tone: "accent", icon: "GraduationCap" },
  },
  {
    slug: "e-procurement-transparency-award",
    title: "E-Procurement platform recognized with regional transparency award",
    excerpt:
      "Our e-procurement system was recognized by an independent regional governance forum for its open-contracting standards.",
    body: [
      "The Committee's e-procurement platform received a regional transparency award for its adoption of open-contracting data standards, making every public tender searchable and auditable in real time.",
    ],
    category: "Announcement",
    tags: ["Procurement", "Transparency", "Awards"],
    date: "2026-04-22",
    readingTime: 3,
    author: "Communications Office",
    media: { tone: "navy", icon: "Award" },
  },
  {
    slug: "public-wifi-city-centers",
    title: "Free public Wi-Fi now live in 30 city centers",
    excerpt:
      "Citizens can access free, secure public Wi-Fi in central squares and transit hubs across 30 cities.",
    body: [
      "As part of the Smart Cities initiative, free public Wi-Fi is now available in central squares, parks, and transit hubs in 30 cities, with usage already exceeding 1.2 million sessions in the first month.",
    ],
    category: "Project Update",
    tags: ["Smart Cities", "Connectivity"],
    date: "2026-04-05",
    readingTime: 2,
    author: "Infrastructure Department",
    media: { tone: "slate", icon: "Wifi" },
  },
];

export function getNewsBySlug(slug: string) {
  return newsArticles.find((a) => a.slug === slug);
}

export function getRelatedNews(article: NewsArticle, limit = 3) {
  return newsArticles
    .filter(
      (a) =>
        a.slug !== article.slug &&
        (a.category === article.category ||
          a.tags.some((t) => article.tags.includes(t)))
    )
    .slice(0, limit);
}

export const newsCategories = Array.from(
  new Set(newsArticles.map((a) => a.category))
);
