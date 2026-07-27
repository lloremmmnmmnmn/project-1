import type { Metadata } from "next";
import { PageHero } from "@/components/shared/page-hero";
import { Reveal, RevealGroup } from "@/components/shared/reveal";
import { CtaBanner } from "@/components/shared/cta-banner";
import { orgOverview, siteConfig } from "@/content/site";
import * as LucideIcons from "lucide-react";
import type { LucideIcon } from "lucide-react";

export const metadata: Metadata = {
  title: "Mission & Vision",
  description: `The mission, vision, and core values guiding ${siteConfig.name}.`,
};

export default function MissionPage() {
  return (
    <>
      <PageHero
        eyebrow="Mission & Vision"
        title="A clear purpose for digital government"
        description="Everything we build is measured against one standard: does it make government simpler, faster, and more trustworthy for the people we serve?"
        crumbs={[{ label: "About", href: "/about" }, { label: "Mission & Vision" }]}
      />

      <section className="py-20 sm:py-28">
        <div className="container-page grid gap-8 lg:grid-cols-2">
          <Reveal className="rounded-3xl border border-border bg-card p-10 shadow-premium">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 text-primary-700 dark:bg-primary-950 dark:text-primary-300">
              <LucideIcons.Target className="h-6 w-6" strokeWidth={1.75} />
            </span>
            <h2 className="mt-6 text-2xl font-bold">Our Mission</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              {orgOverview.mission}
            </p>
          </Reveal>
          <Reveal delay={0.1} className="rounded-3xl border border-border bg-card p-10 shadow-premium">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent-50 text-accent-700 dark:bg-accent-950 dark:text-accent-300">
              <LucideIcons.Eye className="h-6 w-6" strokeWidth={1.75} />
            </span>
            <h2 className="mt-6 text-2xl font-bold">Our Vision</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              {orgOverview.vision}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-muted/40 py-20 sm:py-28">
        <div className="container-page">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">
              Core Values
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              The standards we hold ourselves to
            </h2>
          </Reveal>
          <RevealGroup className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-5 sm:grid-cols-2">
            {orgOverview.values.map((value) => {
              const Icon =
                (LucideIcons as unknown as Record<string, LucideIcon>)[value.icon] ??
                LucideIcons.Sparkles;
              return (
                <Reveal
                  key={value.title}
                  className="flex items-start gap-4 rounded-2xl border border-border bg-card p-6 shadow-premium"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-700 dark:bg-primary-950 dark:text-primary-300">
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <div>
                    <h3 className="font-semibold">{value.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {value.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </RevealGroup>
        </div>
      </section>

      <CtaBanner
        title="See our mission in action"
        description="Explore the digital services and projects delivering on our commitments today."
        primaryLabel="Browse services"
        primaryHref="/services"
        secondaryLabel="View projects"
        secondaryHref="/projects"
      />
    </>
  );
}
