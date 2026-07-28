import type { Metadata } from "next";
import Link from "next/link";
import * as LucideIcons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { ArrowRight, Mail, Phone } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { Reveal, RevealGroup } from "@/components/shared/reveal";
import { CtaBanner } from "@/components/shared/cta-banner";
import { departments } from "@/content/departments";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Departments",
  description: `The departments and organizational structure of ${siteConfig.name}.`,
};

export default function DepartmentsPage() {
  return (
    <>
      <PageHero
        eyebrow="Structure"
        title="Departments & organizational structure"
        description="Eight departments work together to design, secure, and deliver our national digital infrastructure."
        crumbs={[{ label: "Departments" }]}
      />

      <section className="py-20 sm:py-28">
        <div className="container-page">
          <RevealGroup className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {departments.map((dept, i) => {
              const Icon =
                (LucideIcons as unknown as Record<string, LucideIcon>)[dept.icon] ??
                LucideIcons.Network;
              return (
                <Reveal key={dept.slug} delay={(i % 3) * 0.06}>
                  <Link
                    href={`/departments/${dept.slug}`}
                    className="group flex h-full flex-col rounded-2xl border border-border bg-card p-7 shadow-premium transition-all duration-300 hover:-translate-y-1.5 hover:border-primary-200 hover:shadow-premium-lg"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 text-primary-700 transition-all group-hover:bg-primary group-hover:text-primary-foreground dark:bg-primary-950 dark:text-primary-300">
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                    <h3 className="mt-5 text-base font-semibold">{dept.name}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {dept.description}
                    </p>
                    <div className="mt-4 flex flex-col gap-1 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1.5">
                        <Mail className="h-3 w-3" /> {dept.email}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Phone className="h-3 w-3" /> {dept.phone}
                      </span>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-primary opacity-0 transition-opacity group-hover:opacity-100">
                      View department <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </RevealGroup>
        </div>
      </section>

      <CtaBanner
        title="Not sure who to contact?"
        description="Send us a message and our team will route your inquiry to the right department."
        primaryLabel="Contact us"
        primaryHref="/contacts"
      />
    </>
  );
}
