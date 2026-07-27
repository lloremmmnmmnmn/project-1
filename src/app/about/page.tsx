import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal, RevealGroup } from "@/components/shared/reveal";
import { CtaBanner } from "@/components/shared/cta-banner";
import { Button } from "@/components/ui/button";
import { MediaPlaceholder } from "@/components/shared/media-placeholder";
import { orgOverview, siteConfig } from "@/content/site";
import { timeline } from "@/content/misc";
import * as LucideIcons from "lucide-react";
import type { LucideIcon } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${siteConfig.name}: our mission, vision, history, and organizational structure.`,
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Public service, driven by technology and trust"
        description={siteConfig.description}
        crumbs={[{ label: "About" }]}
      />

      <section className="py-20 sm:py-28">
        <div className="container-page grid gap-16 lg:grid-cols-2 lg:items-center">
          <Reveal direction="right">
            <MediaPlaceholder
              tone="primary"
              icon="Landmark"
              className="aspect-[4/3] w-full rounded-3xl shadow-premium-lg"
              iconClassName="h-16 w-16"
            />
          </Reveal>
          <Reveal direction="left">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">Our story</p>
            <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight sm:text-4xl">
              {siteConfig.founded} years of building trusted public infrastructure
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              {siteConfig.legalName} was established to coordinate the nation&apos;s digital
              transformation. Today, we operate the country&apos;s core digital
              infrastructure — from identity verification to open data — serving millions of
              citizens and thousands of businesses every year.
            </p>
            <Button asChild variant="link" className="mt-6 text-primary">
              <Link href="/about/history">
                Explore our full history <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </Reveal>
        </div>
      </section>

      <section className="bg-muted/40 py-20 sm:py-28">
        <div className="container-page">
          <SectionHeading eyebrow="Mission & Vision" title="What guides our work" align="center" />
          <div className="mx-auto mt-12 grid max-w-5xl gap-6 sm:grid-cols-2">
            <Reveal className="rounded-2xl border border-border bg-card p-8 shadow-premium">
              <h3 className="text-lg font-semibold text-primary">Our Mission</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{orgOverview.mission}</p>
            </Reveal>
            <Reveal delay={0.08} className="rounded-2xl border border-border bg-card p-8 shadow-premium">
              <h3 className="text-lg font-semibold text-primary">Our Vision</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{orgOverview.vision}</p>
            </Reveal>
          </div>
          <div className="mx-auto mt-8 max-w-5xl text-center">
            <Button asChild variant="outline">
              <Link href="/about/mission">Read our full mission & vision statement</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container-page">
          <SectionHeading eyebrow="Our Values" title="Principles behind every decision" align="center" />
          <RevealGroup className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {orgOverview.values.map((value) => {
              const Icon =
                (LucideIcons as unknown as Record<string, LucideIcon>)[value.icon] ??
                LucideIcons.Sparkles;
              return (
                <Reveal
                  key={value.title}
                  className="rounded-2xl border border-border bg-card p-6 text-center shadow-premium transition-all hover:-translate-y-1 hover:shadow-premium-lg"
                >
                  <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 text-primary-700 dark:bg-primary-950 dark:text-primary-300">
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <h3 className="mt-4 text-sm font-semibold">{value.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    {value.description}
                  </p>
                </Reveal>
              );
            })}
          </RevealGroup>
        </div>
      </section>

      <section className="bg-muted/40 py-20 sm:py-28">
        <div className="container-page">
          <SectionHeading eyebrow="Timeline" title="Milestones since 1998" align="center" />
          <div className="relative mx-auto mt-14 max-w-3xl">
            <div className="absolute bottom-0 left-[27px] top-0 w-px bg-border" />
            <div className="flex flex-col gap-8">
              {timeline.map((entry, i) => (
                <Reveal key={entry.year} delay={i * 0.05} className="relative flex gap-6">
                  <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-border bg-card font-display text-sm font-bold text-primary shadow-premium">
                    {entry.year}
                  </div>
                  <div className="pt-2">
                    <h3 className="text-base font-semibold">{entry.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{entry.description}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Want to know more about our structure?"
        description="Meet our leadership team and explore the departments driving national digital transformation."
        primaryLabel="Meet our leadership"
        primaryHref="/leadership"
        secondaryLabel="View departments"
        secondaryHref="/departments"
      />
    </>
  );
}
