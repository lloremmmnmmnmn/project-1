import Link from "next/link";
import * as LucideIcons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { ArrowUpRight } from "lucide-react";
import { Reveal, RevealGroup } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { services } from "@/content/services";

export function ServicesSection() {
  return (
    <section className="bg-muted/40 py-20 sm:py-28">
      <div className="container-page">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">
              What we offer
            </p>
            <h2 className="mt-3 max-w-xl text-balance text-3xl font-bold tracking-tight sm:text-4xl">
              Digital services built around you
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Button asChild variant="outline">
              <Link href="/services">
                View all services <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </Reveal>
        </div>

        <RevealGroup className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => {
            const Icon =
              (LucideIcons as unknown as Record<string, LucideIcon>)[service.icon] ??
              LucideIcons.LayoutGrid;
            return (
              <Reveal key={service.slug} delay={(i % 4) * 0.06}>
                <Link
                  href={`/services#${service.slug}`}
                  className="group relative flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-premium transition-all duration-300 hover:-translate-y-1.5 hover:border-primary-200 hover:shadow-premium-lg"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 text-primary-700 transition-all duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground dark:bg-primary-950 dark:text-primary-300">
                    <Icon className="h-[22px] w-[22px]" strokeWidth={1.75} />
                  </span>
                  <h3 className="mt-5 text-base font-semibold">{service.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-primary opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    Explore <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
