import * as LucideIcons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Reveal, RevealGroup } from "@/components/shared/reveal";
import { AnimatedCounter } from "@/components/shared/animated-counter";
import { stats } from "@/content/misc";

export function StatsSection() {
  return (
    <section className="relative border-b border-border bg-muted/40 py-20 sm:py-24">
      <div className="container-page">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Impact at a glance
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Numbers behind the mission
          </h2>
        </Reveal>

        <RevealGroup className="mt-14 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-6">
          {stats.map((stat, i) => {
            const Icon =
              (LucideIcons as unknown as Record<string, LucideIcon>)[stat.icon] ??
              LucideIcons.Sparkles;
            return (
              <Reveal
                key={stat.label}
                delay={i * 0.05}
                className="group flex flex-col items-center gap-3 rounded-2xl border border-border bg-card px-4 py-8 text-center shadow-premium transition-all duration-300 hover:-translate-y-1 hover:shadow-premium-lg"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 text-primary-700 transition-colors group-hover:bg-primary group-hover:text-primary-foreground dark:bg-primary-950 dark:text-primary-300">
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  className="font-display text-2xl font-bold tabular-nums sm:text-3xl"
                />
                <span className="text-xs leading-snug text-muted-foreground sm:text-sm">
                  {stat.label}
                </span>
              </Reveal>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
