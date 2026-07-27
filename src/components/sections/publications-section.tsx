"use client";

import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MediaPlaceholder } from "@/components/shared/media-placeholder";
import { publications } from "@/content/documents";
import { useCallback } from "react";

export function PublicationsSection() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    dragFree: true,
    containScroll: "trimSnaps",
  });

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section className="bg-muted/40 py-20 sm:py-28">
      <div className="container-page">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">
              Research &amp; insights
            </p>
            <h2 className="mt-3 max-w-xl text-balance text-3xl font-bold tracking-tight sm:text-4xl">
              Publications
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="flex items-center gap-2">
            <Button variant="outline" size="icon" aria-label="Previous" onClick={scrollPrev}>
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" aria-label="Next" onClick={scrollNext}>
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button asChild variant="outline" className="ml-2">
              <Link href="/publications">
                View all <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </Reveal>
        </div>

        <div className="mt-12 overflow-hidden" ref={emblaRef}>
          <div className="flex gap-5">
            {publications.map((pub) => (
              <Link
                key={pub.id}
                href="/publications"
                className="group flex w-[280px] shrink-0 flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-premium transition-all duration-300 hover:-translate-y-1 hover:shadow-premium-lg sm:w-[320px]"
              >
                <MediaPlaceholder
                  tone={pub.media.tone}
                  icon={pub.media.icon}
                  className="aspect-[4/3] w-full"
                  iconClassName="h-10 w-10"
                />
                <div className="flex flex-1 flex-col p-5">
                  <Badge variant="neutral" className="w-fit">
                    {pub.category} · {pub.year}
                  </Badge>
                  <h3 className="mt-3 text-sm font-semibold leading-snug transition-colors group-hover:text-primary">
                    {pub.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                    {pub.summary}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
