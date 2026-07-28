"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Clock, MapPin, ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Reveal, RevealGroup } from "@/components/shared/reveal";
import { events, eventCategories } from "@/content/events";
import { cn, formatDate } from "@/lib/utils";

export function EventsBrowser() {
  const [category, setCategory] = useState("All");

  const filtered = useMemo(() => {
    const sorted = [...events].sort(
      (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
    );
    return category === "All" ? sorted : sorted.filter((e) => e.category === category);
  }, [category]);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {["All", ...eventCategories].map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
              category === cat
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-transparent text-muted-foreground hover:border-primary-300 hover:text-foreground"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <RevealGroup className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((event, i) => (
          <Reveal key={event.slug} delay={(i % 3) * 0.06}>
            <Link
              href={`/events/${event.slug}`}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-premium transition-all hover:-translate-y-1 hover:shadow-premium-lg"
            >
              <div className="flex items-center gap-4 border-b border-border bg-muted/50 p-5">
                <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl bg-card font-display shadow-sm">
                  <span className="text-lg font-bold leading-none text-primary">
                    {new Date(event.date).toLocaleDateString("en-US", { day: "2-digit" })}
                  </span>
                  <span className="text-[10px] font-semibold uppercase text-muted-foreground">
                    {new Date(event.date).toLocaleDateString("en-US", { month: "short" })}
                  </span>
                </div>
                <div className="min-w-0">
                  <Badge variant="accent">{event.category}</Badge>
                </div>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-base font-semibold leading-snug transition-colors group-hover:text-primary">
                  {event.title}
                </h3>
                <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {event.description}
                </p>
                <div className="mt-4 flex flex-col gap-1.5 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-3 w-3" /> {event.time}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="h-3 w-3" /> {event.location}
                  </span>
                </div>
                <span className="mt-4 flex items-center gap-1 text-xs font-semibold text-primary opacity-0 transition-opacity group-hover:opacity-100">
                  {formatDate(event.date)} <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </RevealGroup>
    </div>
  );
}
