export type MediaTone =
  | "primary"
  | "accent"
  | "navy"
  | "sunrise"
  | "slate"
  | "forest";

export interface MediaPlaceholder {
  tone: MediaTone;
  icon: string;
}

export interface NewsArticle {
  slug: string;
  title: string;
  excerpt: string;
  body: string[];
  category: string;
  tags: string[];
  date: string;
  readingTime: number;
  author: string;
  featured?: boolean;
  media: MediaPlaceholder;
}

export interface EventItem {
  slug: string;
  title: string;
  description: string;
  date: string;
  endDate?: string;
  time: string;
  location: string;
  category: string;
  media: MediaPlaceholder;
}

export interface DocumentItem {
  id: string;
  title: string;
  description: string;
  category: string;
  type: "PDF" | "DOCX" | "XLSX";
  size: string;
  date: string;
  pages: number;
  downloads: number;
}

export interface PublicationItem {
  id: string;
  title: string;
  summary: string;
  year: string;
  category: string;
  media: MediaPlaceholder;
}

export interface Department {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  head: string;
  email: string;
  phone: string;
  responsibilities: string[];
  icon: string;
}

export interface LeaderProfile {
  slug: string;
  name: string;
  role: string;
  bio: string;
  email: string;
  phone: string;
  order: number;
  tone: MediaTone;
}

export interface Partner {
  name: string;
  category: string;
  url: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  album: string;
  date: string;
  type: "photo" | "video";
  media: MediaPlaceholder;
}

export interface TimelineEntry {
  year: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  category: string;
}

export interface VacancyItem {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  deadline: string;
  description: string;
  requirements: string[];
}

export interface StatItem {
  label: string;
  value: number;
  suffix?: string;
  icon: string;
}
