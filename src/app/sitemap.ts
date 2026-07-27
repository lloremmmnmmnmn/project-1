import type { MetadataRoute } from "next";
import { siteConfig } from "@/content/site";
import { newsArticles } from "@/content/news";
import { events } from "@/content/events";
import { departments } from "@/content/departments";

const staticRoutes = [
  "",
  "/about",
  "/about/mission",
  "/about/history",
  "/about/reports",
  "/leadership",
  "/departments",
  "/projects",
  "/services",
  "/news",
  "/events",
  "/gallery",
  "/documents",
  "/publications",
  "/partners",
  "/vacancies",
  "/contacts",
  "/feedback",
  "/faq",
  "/accessibility",
  "/privacy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "daily" : "weekly",
    priority: route === "" ? 1 : 0.7,
  }));

  const newsEntries: MetadataRoute.Sitemap = newsArticles.map((a) => ({
    url: `${siteConfig.url}/news/${a.slug}`,
    lastModified: new Date(a.date),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const eventEntries: MetadataRoute.Sitemap = events.map((e) => ({
    url: `${siteConfig.url}/events/${e.slug}`,
    lastModified: new Date(e.date),
    changeFrequency: "weekly",
    priority: 0.5,
  }));

  const departmentEntries: MetadataRoute.Sitemap = departments.map((d) => ({
    url: `${siteConfig.url}/departments/${d.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.5,
  }));

  return [...staticEntries, ...newsEntries, ...eventEntries, ...departmentEntries];
}
