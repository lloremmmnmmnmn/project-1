import Link from "next/link";
import { ArrowUpRight, Clock, MapPin } from "lucide-react";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { events } from "@/content/events";

function dayMonth(iso: string) {
  const d = new Date(iso);
  return {
    day: d.toLocaleDateString("en-US", { day: "2-digit" }),
    month: d.toLocaleDateString("en-US", { month: "short" }),
  };
}

export function EventsSection() {
  const upcoming = events.slice(0, 5);

  return (
    <section className="bg-muted/40 py-20 sm:py-28">
      <div className="container-page">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">
              Calendar
            </p>
            <h2 className="mt-3 max-w-xl text-balance text-3xl font-bold tracking-tight sm:text-4xl">
              Upcoming events
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Button asChild variant="outline">
              <Link href="/events">
                Full calendar <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </Reveal>
        </div>

        <div className="relative mt-12 flex flex-col">
          <div className="absolute bottom-0 left-[27px] top-0 hidden w-px bg-border sm:block" />
          {upcoming.map((event, i) => {
            const { day, month } = dayMonth(event.date);
            return (
              <Reveal key={event.slug} delay={i * 0.05}>
                <Link
                  href={`/events/${event.slug}`}
                  className="group relative flex flex-col gap-4 py-5 pl-0 sm:flex-row sm:items-center sm:gap-8 sm:py-6 sm:pl-0"
                >
                  <div className="relative z-10 flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-2xl border border-border bg-card font-display shadow-premium transition-colors group-hover:border-primary-300 group-hover:bg-primary-50 dark:group-hover:bg-primary-950">
                    <span className="text-lg font-bold leading-none text-primary">{day}</span>
                    <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                      {month}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1 rounded-2xl border border-transparent p-1 transition-colors group-hover:border-border group-hover:bg-card sm:p-4">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <Badge variant="accent">{event.category}</Badge>
                      <span className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" /> {event.time}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-muted-foreground">
                        <MapPin className="h-3 w-3" /> {event.location}
                      </span>
                    </div>
                    <h3 className="mt-2 text-base font-semibold transition-colors group-hover:text-primary">
                      {event.title}
                    </h3>
                    <p className="mt-1 line-clamp-1 text-sm text-muted-foreground">
                      {event.description}
                    </p>
                  </div>
                  <ArrowUpRight className="hidden h-5 w-5 shrink-0 text-muted-foreground transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary sm:block" />
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
