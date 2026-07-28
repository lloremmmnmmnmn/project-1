import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, Clock, MapPin, ArrowLeft } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { Reveal } from "@/components/shared/reveal";
import { CtaBanner } from "@/components/shared/cta-banner";
import { MediaPlaceholder } from "@/components/shared/media-placeholder";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ShareButtons } from "@/components/shared/share-buttons";
import { events, getEventBySlug } from "@/content/events";
import { siteConfig } from "@/content/site";
import { formatDate } from "@/lib/utils";

export function generateStaticParams() {
  return events.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const event = getEventBySlug(slug);
  if (!event) return {};
  return { title: event.title, description: event.description };
}

export default async function EventPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const event = getEventBySlug(slug);
  if (!event) notFound();

  const url = `${siteConfig.url}/events/${event.slug}`;

  return (
    <>
      <PageHero
        eyebrow={event.category}
        title={event.title}
        description={event.description}
        crumbs={[{ label: "Events", href: "/events" }, { label: event.title }]}
      />

      <section className="py-16 sm:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-[2fr_1fr]">
          <Reveal>
            <MediaPlaceholder
              tone={event.media.tone}
              icon={event.media.icon}
              className="aspect-[16/9] w-full rounded-3xl shadow-premium-lg"
              iconClassName="h-16 w-16"
            />
            <div className="mt-8 flex items-center justify-between">
              <Link href="/events" className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
                <ArrowLeft className="h-4 w-4" /> Back to events
              </Link>
              <ShareButtons title={event.title} url={url} />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-2xl border border-border bg-card p-6 shadow-premium">
              <Badge variant="accent">{event.category}</Badge>
              <ul className="mt-5 flex flex-col gap-4 text-sm">
                <li className="flex items-start gap-3">
                  <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>
                    {formatDate(event.date)}
                    {event.endDate ? ` – ${formatDate(event.endDate)}` : ""}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  {event.time}
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  {event.location}
                </li>
              </ul>
              <Button asChild className="mt-6 w-full">
                <Link href="/contacts">Register interest</Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBanner
        title="Don't miss what's next"
        description="Browse the full calendar for more upcoming forums, workshops, and public consultations."
        primaryLabel="View full calendar"
        primaryHref="/events"
      />
    </>
  );
}
