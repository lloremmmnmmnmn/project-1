import type { Metadata } from "next";
import { PageHero } from "@/components/shared/page-hero";
import { Reveal, RevealGroup } from "@/components/shared/reveal";
import { CtaBanner } from "@/components/shared/cta-banner";
import { Handshake } from "lucide-react";
import { partners } from "@/content/misc";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Partners",
  description: `Government, international, academic, and private-sector partners of ${siteConfig.name}.`,
};

const categories = Array.from(new Set(partners.map((p) => p.category)));

export default function PartnersPage() {
  return (
    <>
      <PageHero
        eyebrow="Collaboration"
        title="Our partners"
        description="We work closely with government bodies, international organizations, academic institutions, and the private sector."
        crumbs={[{ label: "Partners" }]}
      />
      <section className="py-20 sm:py-28">
        <div className="container-page">
          {categories.map((category) => (
            <div key={category} className="mb-14 last:mb-0">
              <Reveal>
                <h2 className="text-xl font-bold">{category}</h2>
              </Reveal>
              <RevealGroup className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {partners
                  .filter((p) => p.category === category)
                  .map((partner) => (
                    <Reveal
                      key={partner.name}
                      className="flex items-center gap-3 rounded-2xl border border-border bg-card px-5 py-4 shadow-premium transition-all hover:-translate-y-0.5 hover:shadow-premium-lg"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-50 text-primary-700 dark:bg-primary-950 dark:text-primary-300">
                        <Handshake className="h-4 w-4" strokeWidth={1.75} />
                      </span>
                      <p className="text-sm font-medium">{partner.name}</p>
                    </Reveal>
                  ))}
              </RevealGroup>
            </div>
          ))}
        </div>
      </section>

      <CtaBanner
        title="Interested in partnering with us?"
        description="We welcome collaboration with organizations that share our commitment to digital public service."
        primaryLabel="Get in touch"
        primaryHref="/contacts"
      />
    </>
  );
}
