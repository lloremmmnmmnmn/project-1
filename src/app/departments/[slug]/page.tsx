import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import * as LucideIcons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { CheckCircle2, Mail, Phone, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { Reveal, RevealGroup } from "@/components/shared/reveal";
import { CtaBanner } from "@/components/shared/cta-banner";
import { Button } from "@/components/ui/button";
import { departments, getDepartmentBySlug } from "@/content/departments";

export function generateStaticParams() {
  return departments.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const dept = getDepartmentBySlug(slug);
  if (!dept) return {};
  return { title: dept.name, description: dept.description };
}

export default async function DepartmentPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const dept = getDepartmentBySlug(slug);
  if (!dept) notFound();

  const Icon =
    (LucideIcons as unknown as Record<string, LucideIcon>)[dept.icon] ??
    LucideIcons.Network;

  const others = departments.filter((d) => d.slug !== dept.slug).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow="Department"
        title={dept.name}
        description={dept.description}
        crumbs={[{ label: "Departments", href: "/departments" }, { label: dept.shortName }]}
      />

      <section className="py-20 sm:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-[2fr_1fr]">
          <Reveal>
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-50 text-primary-700 dark:bg-primary-950 dark:text-primary-300">
              <Icon className="h-7 w-7" strokeWidth={1.75} />
            </span>
            <h2 className="mt-6 text-2xl font-bold">Responsibilities</h2>
            <ul className="mt-5 flex flex-col gap-3">
              {dept.responsibilities.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-2xl border border-border bg-card p-6 shadow-premium">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                Department Head
              </h3>
              <p className="mt-2 text-lg font-semibold">{dept.head}</p>
              <div className="mt-5 flex flex-col gap-3 text-sm">
                <a href={`mailto:${dept.email}`} className="flex items-center gap-2.5 text-muted-foreground hover:text-primary">
                  <Mail className="h-4 w-4" /> {dept.email}
                </a>
                <a href={`tel:${dept.phone.replace(/\s/g, "")}`} className="flex items-center gap-2.5 text-muted-foreground hover:text-primary">
                  <Phone className="h-4 w-4" /> {dept.phone}
                </a>
              </div>
              <Button asChild className="mt-6 w-full">
                <Link href="/contacts">
                  Contact this department <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-muted/40 py-20 sm:py-28">
        <div className="container-page">
          <Reveal>
            <h2 className="text-2xl font-bold">Other departments</h2>
          </Reveal>
          <RevealGroup className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {others.map((other) => {
              const OtherIcon =
                (LucideIcons as unknown as Record<string, LucideIcon>)[other.icon] ??
                LucideIcons.Network;
              return (
                <Reveal key={other.slug}>
                  <Link
                    href={`/departments/${other.slug}`}
                    className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-premium transition-all hover:-translate-y-1 hover:shadow-premium-lg"
                  >
                    <OtherIcon className="h-5 w-5 text-primary" strokeWidth={1.75} />
                    <h3 className="mt-3 text-sm font-semibold">{other.shortName}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                      {other.description}
                    </p>
                  </Link>
                </Reveal>
              );
            })}
          </RevealGroup>
        </div>
      </section>

      <CtaBanner
        title="Have a question for this department?"
        description="Reach out directly and our team will respond within two business days."
        primaryLabel="Contact us"
        primaryHref="/contacts"
      />
    </>
  );
}
