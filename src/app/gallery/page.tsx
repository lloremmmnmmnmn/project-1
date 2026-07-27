import type { Metadata } from "next";
import { PageHero } from "@/components/shared/page-hero";
import { GalleryBrowser } from "@/components/sections/gallery-browser";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Media Gallery",
  description: `Photos and videos from ${siteConfig.name} events, field visits, and official activities.`,
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Media Center"
        title="Photo & video gallery"
        description="Moments from our events, field visits, and official activities across the country."
        crumbs={[{ label: "Gallery" }]}
      />
      <section className="py-20 sm:py-28">
        <div className="container-page">
          <GalleryBrowser />
        </div>
      </section>
    </>
  );
}
