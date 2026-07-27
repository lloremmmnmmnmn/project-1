import type { Metadata } from "next";
import { PageHero } from "@/components/shared/page-hero";
import { Reveal, RevealGroup } from "@/components/shared/reveal";
import { CtaBanner } from "@/components/shared/cta-banner";
import { Badge } from "@/components/ui/badge";
import { MediaPlaceholder } from "@/components/shared/media-placeholder";
import { projects } from "@/content/projects";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Projects & Initiatives",
  description: `Major digital transformation projects and initiatives run by ${siteConfig.name}.`,
};

const statusVariant = {
  Active: "success",
  Completed: "primary",
  Upcoming: "accent",
} as const;

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Projects"
        title="Projects & national initiatives"
        description="Large-scale programs that expand connectivity, modernize public infrastructure, and build digital skills nationwide."
        crumbs={[{ label: "Projects" }]}
      />

      <section className="py-20 sm:py-28">
        <div className="container-page">
          <RevealGroup className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {projects.map((project, i) => (
              <Reveal
                key={project.slug}
                delay={(i % 2) * 0.08}
                className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-premium transition-all hover:-translate-y-1 hover:shadow-premium-lg sm:flex-row"
              >
                <MediaPlaceholder
                  tone={project.media.tone}
                  icon={project.media.icon}
                  className="h-40 w-full shrink-0 sm:h-auto sm:w-48"
                  iconClassName="h-10 w-10"
                />
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-2">
                    <Badge variant={statusVariant[project.status]}>{project.status}</Badge>
                    <span className="text-xs text-muted-foreground">{project.timeline}</span>
                  </div>
                  <h3 className="mt-3 text-lg font-semibold">{project.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {project.summary}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4 text-xs text-muted-foreground">
                    <span>Budget: <strong className="text-foreground">{project.budget}</strong></span>
                    <span className="truncate">{project.partners.join(", ")}</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </RevealGroup>
        </div>
      </section>

      <CtaBanner
        title="Partner with us on a national initiative"
        description="We collaborate with international organizations, universities, and the private sector to accelerate digital transformation."
        primaryLabel="View our partners"
        primaryHref="/partners"
        secondaryLabel="Contact us"
        secondaryHref="/contacts"
      />
    </>
  );
}
