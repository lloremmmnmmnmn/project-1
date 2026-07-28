import Link from "next/link";
import * as LucideIcons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { Reveal, RevealGroup } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { departments } from "@/content/departments";

export function DepartmentsSection() {
  return (
    <section className="bg-primary-950 py-20 text-white sm:py-28">
      <div className="container-page">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-widest text-accent-300">
              Structure
            </p>
            <h2 className="mt-3 max-w-xl text-balance text-3xl font-bold tracking-tight sm:text-4xl">
              Departments driving our mission
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Button asChild variant="outline" className="border-white/25 text-white hover:bg-white/10">
              <Link href="/departments">
                View organizational chart <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </Reveal>
        </div>

        <RevealGroup className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {departments.slice(0, 8).map((dept, i) => {
            const Icon =
              (LucideIcons as unknown as Record<string, LucideIcon>)[dept.icon] ??
              LucideIcons.Network;
            return (
              <Reveal key={dept.slug} delay={(i % 4) * 0.06}>
                <Link
                  href={`/departments/${dept.slug}`}
                  className="group flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-accent-400/40 hover:bg-white/[0.07]"
                >
                  <Icon className="h-6 w-6 text-accent-300" strokeWidth={1.75} />
                  <h3 className="mt-4 text-sm font-semibold leading-snug">{dept.shortName}</h3>
                  <p className="mt-2 flex-1 text-xs leading-relaxed text-white/60">
                    {dept.description}
                  </p>
                  <span className="mt-4 flex items-center gap-1.5 text-[11px] text-white/50">
                    <Mail className="h-3 w-3" /> {dept.head}
                  </span>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-accent-300 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    View department <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
