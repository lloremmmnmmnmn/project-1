import Link from "next/link";
import { ArrowUpRight, Handshake } from "lucide-react";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { partners } from "@/content/misc";

export function PartnersSection() {
  const loop = [...partners, ...partners];

  return (
    <section className="border-y border-border py-16 sm:py-20">
      <div className="container-page">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">
              Trusted collaboration
            </p>
            <h2 className="mt-3 max-w-xl text-balance text-3xl font-bold tracking-tight sm:text-4xl">
              Our partners
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Button asChild variant="outline">
              <Link href="/partners">
                All partners <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </Reveal>
        </div>
      </div>

      <div className="relative mt-12 overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent" />
        <div className="flex w-max animate-marquee gap-4 [animation-play-state:running] hover:[animation-play-state:paused]">
          {loop.map((partner, i) => (
            <div
              key={`${partner.name}-${i}`}
              className="flex w-72 shrink-0 items-center gap-3 rounded-2xl border border-border bg-card px-5 py-4 shadow-premium"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-50 text-primary-700 dark:bg-primary-950 dark:text-primary-300">
                <Handshake className="h-[18px] w-[18px]" strokeWidth={1.75} />
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">{partner.name}</p>
                <p className="text-xs text-muted-foreground">{partner.category}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
