import type {
  Partner,
  GalleryItem,
  TimelineEntry,
  FaqItem,
  VacancyItem,
  StatItem,
} from "@/types/content";

export const partners: Partner[] = [
  { name: "Ministry of Economic Development", category: "Government", url: "#" },
  { name: "Ministry of Education & Science", category: "Government", url: "#" },
  { name: "National Bank", category: "Government", url: "#" },
  { name: "United Nations Development Programme", category: "International", url: "#" },
  { name: "World Bank Digital Development", category: "International", url: "#" },
  { name: "European Union Delegation", category: "International", url: "#" },
  { name: "National Technical University", category: "Academic", url: "#" },
  { name: "Chamber of Commerce & Industry", category: "Private Sector", url: "#" },
  { name: "GIZ Digital Cooperation", category: "International", url: "#" },
  { name: "National Association of ICT Companies", category: "Private Sector", url: "#" },
];

export const galleryItems: GalleryItem[] = [
  { id: "g-01", title: "Digital Government Forum 2025 — Opening Ceremony", album: "Forums & Conferences", date: "2025-09-15", type: "photo", media: { tone: "primary", icon: "Presentation" } },
  { id: "g-02", title: "Rural Broadband Launch, Khatlon Region", album: "Field Visits", date: "2026-06-14", type: "photo", media: { tone: "forest", icon: "Signal" } },
  { id: "g-03", title: "Youth Coding Academy — Graduation Day", album: "Community", date: "2026-05-08", type: "photo", media: { tone: "accent", icon: "GraduationCap" } },
  { id: "g-04", title: "Open Data Hackathon 2025 Highlights", album: "Forums & Conferences", date: "2025-08-24", type: "video", media: { tone: "navy", icon: "Code" } },
  { id: "g-05", title: "Chairperson Signing MOU with UNDP", album: "Official Visits", date: "2026-03-02", type: "photo", media: { tone: "primary", icon: "Handshake" } },
  { id: "g-06", title: "New Regional Service Center, Khujand", album: "Field Visits", date: "2026-02-19", type: "photo", media: { tone: "sunrise", icon: "Building2" } },
  { id: "g-07", title: "Cybersecurity Town Hall Recap", album: "Forums & Conferences", date: "2026-01-30", type: "video", media: { tone: "slate", icon: "ShieldCheck" } },
  { id: "g-08", title: "SME Digital Clinic, Bokhtar", album: "Field Visits", date: "2025-11-11", type: "photo", media: { tone: "accent", icon: "Handshake" } },
  { id: "g-09", title: "National Digital ID Launch Event", album: "Official Visits", date: "2026-07-18", type: "photo", media: { tone: "primary", icon: "IdCard" } },
];

export const galleryAlbums = Array.from(new Set(galleryItems.map((g) => g.album)));

export const timeline: TimelineEntry[] = [
  { year: "1998", title: "Committee established", description: "Founded to coordinate the country's information technology policy." },
  { year: "2005", title: "First e-government portal", description: "Launched the first version of the national government services website." },
  { year: "2012", title: "National Data Center opened", description: "Centralized government IT infrastructure into a single secure facility." },
  { year: "2017", title: "Digital ID program begins", description: "Piloted electronic identity verification in the capital region." },
  { year: "2020", title: "Open Data Portal launched", description: "Published the first 50 open government datasets." },
  { year: "2023", title: "New leadership, new strategy", description: "Adopted the 2026–2030 Digital Transformation Strategy." },
  { year: "2026", title: "Digital ID reaches full national coverage", description: "Every region now offers Digital ID registration and 40+ connected services." },
];

export const faqs: FaqItem[] = [
  { question: "How do I register for a National Digital ID?", answer: "Visit any regional service center with your national passport, or start the process online through the national services portal and complete biometric verification at your nearest center.", category: "Digital ID" },
  { question: "Is the Open Data Portal free to use?", answer: "Yes. All datasets are published under an open license and may be used for research, commercial, or civic purposes free of charge. See the Open Data Licensing Policy for details.", category: "Open Data" },
  { question: "How can my small business apply for a Digital Adoption Grant?", answer: "Applications open annually in Q2. Eligible businesses can apply online through the Services section; awards are announced within 8 weeks of the application deadline.", category: "SME Grants" },
  { question: "How do I report a cybersecurity incident?", answer: "Public institutions and citizens can report incidents through the national CERT hotline (1414) or the online incident report form, available 24/7.", category: "Cybersecurity" },
  { question: "Where can I find laws and regulations related to digital services?", answer: "All legislation, regulations, and policy documents are published and searchable in the Document Center.", category: "Documents" },
  { question: "How do I submit feedback or a complaint about a public service?", answer: "Use the Feedback form on our website, call our public hotline, or visit any regional service center in person.", category: "Feedback" },
  { question: "Are government digital services accessible for people with disabilities?", answer: "Yes. All Committee digital services are designed to meet WCAG 2.1 AA accessibility standards. Report any accessibility issue through our feedback form.", category: "Accessibility" },
];

export const faqCategories = Array.from(new Set(faqs.map((f) => f.category)));

export const vacancies: VacancyItem[] = [
  {
    id: "vac-001",
    title: "Senior Backend Engineer",
    department: "Digital Services",
    location: "Dushanbe (Hybrid)",
    type: "Full-time",
    deadline: "2026-08-30",
    description: "Build and maintain APIs powering national digital services used by millions of citizens.",
    requirements: ["5+ years backend development experience", "Experience with distributed systems", "Fluency in Tajik or Russian, working English"],
  },
  {
    id: "vac-002",
    title: "UX Researcher",
    department: "Digital Services",
    location: "Dushanbe",
    type: "Full-time",
    deadline: "2026-08-20",
    description: "Lead user research to improve accessibility and usability of citizen-facing services.",
    requirements: ["3+ years UX research experience", "Experience conducting field research", "Strong facilitation and communication skills"],
  },
  {
    id: "vac-003",
    title: "Cybersecurity Analyst",
    department: "Cybersecurity",
    location: "Dushanbe",
    type: "Full-time",
    deadline: "2026-09-05",
    description: "Monitor national infrastructure for threats and support incident response for the national CERT.",
    requirements: ["Relevant security certification (CEH, Security+, or equivalent)", "Experience with SIEM tools", "Willingness to be on rotational on-call"],
  },
  {
    id: "vac-004",
    title: "Data Analyst, Open Data Program",
    department: "Open Data & Transparency",
    location: "Dushanbe",
    type: "Full-time",
    deadline: "2026-08-15",
    description: "Prepare and publish government datasets, and build dashboards for budget transparency.",
    requirements: ["Experience with SQL and data visualization tools", "Attention to data quality and documentation", "Interest in open government"],
  },
  {
    id: "vac-005",
    title: "Regional Program Coordinator — Khatlon",
    department: "Infrastructure",
    location: "Khatlon Region",
    type: "Full-time",
    deadline: "2026-09-12",
    description: "Coordinate rural broadband rollout activities and liaise with local government partners.",
    requirements: ["Project coordination experience", "Familiarity with the Khatlon region", "Valid driver's license"],
  },
];

export const stats: StatItem[] = [
  { label: "Citizens using digital services", value: 2400000, suffix: "+", icon: "Users" },
  { label: "Villages connected to broadband", value: 512, icon: "Signal" },
  { label: "Open datasets published", value: 340, suffix: "+", icon: "Database" },
  { label: "Digital services available online", value: 47, icon: "LayoutGrid" },
  { label: "Average service satisfaction", value: 96, suffix: "%", icon: "Smile" },
  { label: "Regional service centers", value: 68, icon: "Building2" },
];
