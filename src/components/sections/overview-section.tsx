import Link from "next/link";
import * as LucideIcons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { ArrowRight } from "lucide-react";
import { Reveal, RevealGroup } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { MediaPlaceholder } from "@/components/shared/media-placeholder";
import { orgOverview } from "@/content/site";

export function OverviewSection() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container-page grid gap-16 lg:grid-cols-2 lg:items-center lg:gap-20">
        <Reveal direction="right">
          <div className="relative">
            <MediaPlaceholder
              tone="primary"
              icon="Building2"
              className="aspect-[4/3] w-full rounded-3xl shadow-premium-lg"
              iconClassName="h-16 w-16"
            />
            <div className="absolute -bottom-6 -right-6 hidden w-52 rounded-2xl border border-border bg-card p-4 shadow-premium-lg sm:block">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Founded
              </p>
              <p className="mt-1 font-display text-2xl font-bold text-primary">1998</p>
              <p className="mt-1 text-xs text-muted-foreground">
                27 years of public service
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal direction="left">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Who we are
          </p>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight sm:text-4xl">
            Our mission is a government that works for everyone
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            {orgOverview.mission}
          </p>

          <RevealGroup className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {orgOverview.values.map((value) => {
              const Icon =
                (LucideIcons as unknown as Record<string, LucideIcon>)[value.icon] ??
                LucideIcons.Sparkles;
              return (
                <Reveal
                  key={value.title}
                  className="rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary-200"
                >
                  <Icon className="h-5 w-5 text-primary" strokeWidth={1.75} />
                  <h3 className="mt-2.5 text-sm font-semibold">{value.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {value.description}
                  </p>
                </Reveal>
              );
            })}
          </RevealGroup>

          <Button asChild variant="link" className="mt-8 text-primary">
            <Link href="/about">
              Learn more about our organization <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
