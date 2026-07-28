export interface NavLink {
  label: string;
  href: string;
  description?: string;
  icon?: string;
}

export interface NavGroup {
  label: string;
  href: string;
  columns: {
    heading: string;
    links: NavLink[];
  }[];
  featured?: NavLink;
}

export const mainNav: NavGroup[] = [
  {
    label: "About",
    href: "/about",
    columns: [
      {
        heading: "Organization",
        links: [
          { label: "Overview", href: "/about", icon: "Building2" },
          { label: "Mission & Vision", href: "/about/mission", icon: "Target" },
          { label: "History & Timeline", href: "/about/history", icon: "History" },
          { label: "Annual Reports", href: "/about/reports", icon: "FileBarChart" },
        ],
      },
      {
        heading: "People & Structure",
        links: [
          { label: "Leadership", href: "/leadership", icon: "Users" },
          { label: "Departments", href: "/departments", icon: "Network" },
          { label: "Vacancies", href: "/vacancies", icon: "Briefcase" },
        ],
      },
    ],
    featured: {
      label: "Our 2025 Annual Report",
      href: "/about/reports",
      description: "See our progress, budget, and impact this year.",
      icon: "FileBarChart",
    },
  },
  {
    label: "Services",
    href: "/services",
    columns: [
      {
        heading: "Digital Services",
        links: [
          { label: "All Services", href: "/services", icon: "LayoutGrid" },
          { label: "Projects & Initiatives", href: "/projects", icon: "Rocket" },
          { label: "Open Data Portal", href: "/services#open-data", icon: "Database" },
        ],
      },
      {
        heading: "Get Help",
        links: [
          { label: "FAQ", href: "/faq", icon: "CircleHelp" },
          { label: "Feedback & Complaints", href: "/feedback", icon: "MessageSquare" },
          { label: "Contact Us", href: "/contacts", icon: "Phone" },
        ],
      },
    ],
  },
  {
    label: "News",
    href: "/news",
    columns: [
      {
        heading: "Newsroom",
        links: [
          { label: "Latest News", href: "/news", icon: "Newspaper" },
          { label: "Press Releases", href: "/news?category=Press+Release", icon: "Megaphone" },
          { label: "Media Center", href: "/gallery", icon: "Image" },
        ],
      },
      {
        heading: "Engage",
        links: [
          { label: "Events Calendar", href: "/events", icon: "CalendarDays" },
          { label: "Publications", href: "/publications", icon: "BookOpen" },
        ],
      },
    ],
  },
  {
    label: "Documents",
    href: "/documents",
    columns: [
      {
        heading: "Document Center",
        links: [
          { label: "All Documents", href: "/documents", icon: "FolderOpen" },
          { label: "Laws & Regulations", href: "/documents?category=Legislation", icon: "Gavel" },
          { label: "Reports & Publications", href: "/publications", icon: "BookOpen" },
        ],
      },
    ],
  },
];

export const utilityNav: NavLink[] = [
  { label: "About", href: "/about" },
  { label: "Departments", href: "/departments" },
  { label: "News", href: "/news" },
  { label: "Events", href: "/events" },
  { label: "Documents", href: "/documents" },
  { label: "Gallery", href: "/gallery" },
  { label: "Vacancies", href: "/vacancies" },
  { label: "Contacts", href: "/contacts" },
];

export const footerNav = {
  organization: [
    { label: "About Us", href: "/about" },
    { label: "Mission & Vision", href: "/about/mission" },
    { label: "Leadership", href: "/leadership" },
    { label: "Departments", href: "/departments" },
    { label: "History", href: "/about/history" },
    { label: "Vacancies", href: "/vacancies" },
  ],
  resources: [
    { label: "News", href: "/news" },
    { label: "Events", href: "/events" },
    { label: "Documents", href: "/documents" },
    { label: "Publications", href: "/publications" },
    { label: "Gallery", href: "/gallery" },
    { label: "FAQ", href: "/faq" },
  ],
  services: [
    { label: "All Services", href: "/services" },
    { label: "Projects", href: "/projects" },
    { label: "Partners", href: "/partners" },
    { label: "Feedback", href: "/feedback" },
    { label: "Contacts", href: "/contacts" },
  ],
  legal: [
    { label: "Accessibility", href: "/accessibility" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Use", href: "/terms" },
    { label: "Sitemap", href: "/sitemap.xml" },
  ],
};
