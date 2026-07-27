import type { Metadata } from "next";
import { PageHero } from "@/components/shared/page-hero";
import { Reveal } from "@/components/shared/reveal";
import { CtaBanner } from "@/components/shared/cta-banner";
import { timeline } from "@/content/misc";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Our History",
  description: `The history and key milestones of ${siteConfig.name} since ${siteConfig.founded}.`,
};

export default function HistoryPage() {
  return (
    <>
      <PageHero
        eyebrow="History"
        title={`${siteConfig.founded}–${new Date().getFullYear()}: a timeline of digital progress`}
        description="From our founding to today's nationwide digital infrastructure, explore the milestones that shaped our organization."
        crumbs={[{ label: "About", href: "/about" }, { label: "History" }]}
      />

      <section className="py-20 sm:py-28">
        <div className="container-page">
          <div className="relative mx-auto max-w-3xl">
            <div className="absolute bottom-0 left-[27px] top-0 w-px bg-border sm:left-1/2" />
            <div className="flex flex-col gap-10">
              {timeline.map((entry, i) => (
                <Reveal
                  key={entry.year}
                  delay={i * 0.05}
                  direction={i % 2 === 0 ? "right" : "left"}
                  className={`relative flex gap-6 sm:w-1/2 ${
                    i % 2 === 0 ? "sm:pr-10" : "sm:ml-auto sm:pl-10 sm:text-right sm:flex-row-reverse"
                  }`}
                >
                  <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-border bg-card font-display text-sm font-bold text-primary shadow-premium sm:absolute sm:top-0 sm:-translate-x-1/2 sm:left-full">
                    {entry.year}
                  </div>
                  <div className="rounded-2xl border border-border bg-card p-6 shadow-premium sm:mt-0">
                    <h3 className="text-base font-semibold">{entry.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {entry.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Curious about our current strategy?"
        description="Read the 2026–2030 Digital Transformation Strategy and our latest annual report."
        primaryLabel="View annual reports"
        primaryHref="/about/reports"
      />
    </>
  );
}
