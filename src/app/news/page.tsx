import type { Metadata } from "next";
import { PageHero } from "@/components/shared/page-hero";
import { NewsBrowser } from "@/components/sections/news-browser";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "News & Announcements",
  description: `Latest news, press releases, and announcements from ${siteConfig.name}.`,
};

export default function NewsPage() {
  return (
    <>
      <PageHero
        eyebrow="Newsroom"
        title="News & announcements"
        description="Stay up to date with our latest programs, press releases, and public announcements."
        crumbs={[{ label: "News" }]}
      />
      <section className="py-20 sm:py-28">
        <div className="container-page">
          <NewsBrowser />
        </div>
      </section>
    </>
  );
}
