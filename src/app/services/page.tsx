import type { Metadata } from "next";
import * as LucideIcons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { ArrowRight, Database, Download } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { Reveal, RevealGroup } from "@/components/shared/reveal";
import { CtaBanner } from "@/components/shared/cta-banner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { services } from "@/content/services";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Services",
  description: `Digital public services offered by ${siteConfig.name}, including Digital ID, e-procurement, and open data.`,
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="What we offer"
        title="Digital services built around you"
        description="Every service below is designed to save you a trip to the office. Most take less than 15 minutes to complete online."
        crumbs={[{ label: "Services" }]}
      />

      <section className="py-20 sm:py-28">
        <div className="container-page">
          <RevealGroup className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => {
              const Icon =
                (LucideIcons as unknown as Record<string, LucideIcon>)[service.icon] ??
                LucideIcons.LayoutGrid;
              return (
                <Reveal
                  key={service.slug}
                  delay={(i % 3) * 0.06}
                  className="scroll-mt-28"
                >
                  <div
                    id={service.slug}
                    className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-premium transition-all duration-300 hover:-translate-y-1.5 hover:border-primary-200 hover:shadow-premium-lg"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 text-primary-700 transition-all group-hover:bg-primary group-hover:text-primary-foreground dark:bg-primary-950 dark:text-primary-300">
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                    <Badge variant="neutral" className="mt-4 w-fit">
                      {service.category}
                    </Badge>
                    <h3 className="mt-3 text-base font-semibold">{service.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {service.description}
                    </p>
                    <Button size="sm" variant="outline" className="mt-4 self-start">
                      Access service <ArrowRight className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </Reveal>
              );
            })}
          </RevealGroup>
        </div>
      </section>

      <section id="open-data" className="scroll-mt-24 bg-primary-950 py-20 text-white sm:py-28">
        <div className="container-page grid gap-10 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-widest text-accent-300">
              Open Data Portal
            </p>
            <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight sm:text-4xl">
              Free, machine-readable government data
            </h2>
            <p className="mt-4 max-w-lg text-white/75">
              Access 340+ open datasets covering budget execution, infrastructure, and
              demographics — free for research, civic tech, and commercial use under an
              open license.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button variant="accent" size="lg">
                <Database className="h-4 w-4" /> Browse datasets
              </Button>
              <Button variant="outline" size="lg" className="border-white/25 text-white hover:bg-white/10">
                <Download className="h-4 w-4" /> API documentation
              </Button>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="grid grid-cols-2 gap-4">
            {[
              { label: "Datasets published", value: "340+" },
              { label: "API calls / month", value: "1.2M" },
              { label: "Update frequency", value: "Daily" },
              { label: "License", value: "Open" },
            ].map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-center">
                <p className="font-display text-2xl font-bold text-accent-300">{stat.value}</p>
                <p className="mt-1 text-xs text-white/60">{stat.label}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <CtaBanner
        title="Have a question about a service?"
        description="Check our frequently asked questions or reach out to our support team directly."
        primaryLabel="View FAQ"
        primaryHref="/faq"
        secondaryLabel="Contact support"
        secondaryHref="/contacts"
      />
    </>
  );
}
