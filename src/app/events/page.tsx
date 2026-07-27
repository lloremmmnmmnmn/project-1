import type { Metadata } from "next";
import { PageHero } from "@/components/shared/page-hero";
import { EventsBrowser } from "@/components/sections/events-browser";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Events Calendar",
  description: `Upcoming forums, workshops, and public events hosted by ${siteConfig.name}.`,
};

export default function EventsPage() {
  return (
    <>
      <PageHero
        eyebrow="Calendar"
        title="Events & public forums"
        description="Join our conferences, workshops, and community events happening across the country."
        crumbs={[{ label: "Events" }]}
      />
      <section className="py-20 sm:py-28">
        <div className="container-page">
          <EventsBrowser />
        </div>
      </section>
    </>
  );
}
