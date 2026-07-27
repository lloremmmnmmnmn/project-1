import type { Metadata } from "next";
import { PageHero } from "@/components/shared/page-hero";
import { Reveal, RevealGroup } from "@/components/shared/reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Download, FileText } from "lucide-react";
import { documents } from "@/content/documents";
import { siteConfig } from "@/content/site";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Annual Reports",
  description: `Annual reports and budget execution documents published by ${siteConfig.name}.`,
};

export default function ReportsPage() {
  const reports = documents.filter((d) => d.category === "Reports" || d.category === "Strategy");

  return (
    <>
      <PageHero
        eyebrow="Transparency"
        title="Annual reports & performance"
        description="Every year, we publish a full account of our budget, programs, and performance so citizens can hold us accountable."
        crumbs={[{ label: "About", href: "/about" }, { label: "Annual Reports" }]}
      />

      <section className="py-20 sm:py-28">
        <div className="container-page">
          <RevealGroup className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {reports.map((doc, i) => (
              <Reveal
                key={doc.id}
                delay={(i % 2) * 0.08}
                className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-7 shadow-premium sm:flex-row sm:items-start"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-700 dark:bg-primary-950 dark:text-primary-300">
                  <FileText className="h-6 w-6" strokeWidth={1.75} />
                </span>
                <div className="min-w-0 flex-1">
                  <Badge variant="neutral">{doc.category}</Badge>
                  <h3 className="mt-3 text-lg font-semibold">{doc.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {doc.description}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                    <span>{formatDate(doc.date)}</span>
                    <span>·</span>
                    <span>{doc.pages} pages</span>
                    <span>·</span>
                    <span>{doc.size}</span>
                  </div>
                  <Button size="sm" variant="outline" className="mt-4">
                    <Download className="h-3.5 w-3.5" /> Download {doc.type}
                  </Button>
                </div>
              </Reveal>
            ))}
          </RevealGroup>
        </div>
      </section>
    </>
  );
}
