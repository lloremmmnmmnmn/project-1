import type { Metadata } from "next";
import { PageHero } from "@/components/shared/page-hero";
import { Reveal, RevealGroup } from "@/components/shared/reveal";
import { CtaBanner } from "@/components/shared/cta-banner";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Mail, Phone } from "lucide-react";
import { leadership } from "@/content/leadership";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Leadership",
  description: `Meet the leadership team of ${siteConfig.name}.`,
};

function initials(name: string) {
  return name.split(" ").map((n) => n[0]).join("").slice(0, 2);
}

export default function LeadershipPage() {
  return (
    <>
      <PageHero
        eyebrow="Leadership"
        title="The people leading our mission"
        description="Our leadership team brings decades of combined experience in public administration, technology, and policy."
        crumbs={[{ label: "Leadership" }]}
      />

      <section className="py-20 sm:py-28">
        <div className="container-page">
          <RevealGroup className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {leadership.map((leader, i) => (
              <Reveal
                key={leader.slug}
                delay={(i % 3) * 0.06}
                className="scroll-mt-28"
              >
                <div id={leader.slug} className="flex h-full flex-col rounded-2xl border border-border bg-card p-7 shadow-premium transition-all hover:-translate-y-1 hover:shadow-premium-lg">
                  <div className="flex items-start gap-4">
                    <Avatar className="h-16 w-16 shrink-0 ring-4 ring-primary-50 dark:ring-primary-950">
                      <AvatarFallback className="text-base">{initials(leader.name)}</AvatarFallback>
                    </Avatar>
                    <div className="min-w-0">
                      <h3 className="font-semibold leading-snug">{leader.name}</h3>
                      <p className="mt-1 text-sm text-primary">{leader.role}</p>
                    </div>
                  </div>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {leader.bio}
                  </p>
                  <Separator className="my-4" />
                  <div className="flex flex-col gap-1.5 text-xs text-muted-foreground">
                    <a href={`mailto:${leader.email}`} className="flex items-center gap-2 hover:text-primary">
                      <Mail className="h-3.5 w-3.5" /> {leader.email}
                    </a>
                    <a href={`tel:${leader.phone.replace(/\s/g, "")}`} className="flex items-center gap-2 hover:text-primary">
                      <Phone className="h-3.5 w-3.5" /> {leader.phone}
                    </a>
                  </div>
                </div>
              </Reveal>
            ))}
          </RevealGroup>
        </div>
      </section>

      <CtaBanner
        title="Want to reach a specific department?"
        description="Browse our organizational structure to find the right department and contact for your inquiry."
        primaryLabel="View departments"
        primaryHref="/departments"
      />
    </>
  );
}
