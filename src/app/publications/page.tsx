import type { Metadata } from "next";
import { PageHero } from "@/components/shared/page-hero";
import { Reveal, RevealGroup } from "@/components/shared/reveal";
import { Badge } from "@/components/ui/badge";
import { MediaPlaceholder } from "@/components/shared/media-placeholder";
import { publications } from "@/content/documents";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Publications",
  description: `Research, studies, and publications from ${siteConfig.name}.`,
};

export default function PublicationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Research & Insights"
        title="Publications"
        description="In-depth research, studies, and bulletins produced by our departments and partners."
        crumbs={[{ label: "Publications" }]}
      />
      <section className="py-20 sm:py-28">
        <div className="container-page">
          <RevealGroup className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {publications.map((pub, i) => (
              <Reveal
                key={pub.id}
                delay={(i % 3) * 0.06}
                className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-premium transition-all hover:-translate-y-1 hover:shadow-premium-lg"
              >
                <MediaPlaceholder
                  tone={pub.media.tone}
                  icon={pub.media.icon}
                  className="aspect-[4/3] w-full"
                  iconClassName="h-11 w-11"
                />
                <div className="flex flex-1 flex-col p-6">
                  <Badge variant="neutral" className="w-fit">
                    {pub.category} · {pub.year}
                  </Badge>
                  <h3 className="mt-3 text-base font-semibold leading-snug">{pub.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {pub.summary}
                  </p>
                </div>
              </Reveal>
            ))}
          </RevealGroup>
        </div>
      </section>
    </>
  );
}
