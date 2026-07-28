import { newsArticles } from "@/content/news";
import { events } from "@/content/events";
import { documents } from "@/content/documents";
import { departments } from "@/content/departments";
import { utilityNav } from "@/content/nav";

export interface SearchResult {
  title: string;
  description: string;
  href: string;
  group: string;
  icon: string;
}

export function getSearchIndex(): SearchResult[] {
  const pages: SearchResult[] = utilityNav.map((n) => ({
    title: n.label,
    description: `Go to the ${n.label} page`,
    href: n.href,
    group: "Pages",
    icon: "FileText",
  }));

  const news: SearchResult[] = newsArticles.map((a) => ({
    title: a.title,
    description: a.excerpt,
    href: `/news/${a.slug}`,
    group: "News",
    icon: "Newspaper",
  }));

  const eventResults: SearchResult[] = events.map((e) => ({
    title: e.title,
    description: e.description,
    href: `/events/${e.slug}`,
    group: "Events",
    icon: "CalendarDays",
  }));

  const docResults: SearchResult[] = documents.map((d) => ({
    title: d.title,
    description: d.description,
    href: `/documents`,
    group: "Documents",
    icon: "FileText",
  }));

  const deptResults: SearchResult[] = departments.map((d) => ({
    title: d.name,
    description: d.description,
    href: `/departments/${d.slug}`,
    group: "Departments",
    icon: "Network",
  }));

  return [...pages, ...news, ...eventResults, ...docResults, ...deptResults];
}
