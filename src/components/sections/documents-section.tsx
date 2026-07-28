import Link from "next/link";
import { ArrowUpRight, Download, FileText, FileSpreadsheet } from "lucide-react";
import { Reveal, RevealGroup } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { documents } from "@/content/documents";

const typeIcon = {
  PDF: FileText,
  DOCX: FileText,
  XLSX: FileSpreadsheet,
};

export function DocumentsSection() {
  const featured = documents.slice(0, 6);

  return (
    <section className="py-20 sm:py-28">
      <div className="container-page">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">
              Document Center
            </p>
            <h2 className="mt-3 max-w-xl text-balance text-3xl font-bold tracking-tight sm:text-4xl">
              Laws, reports &amp; public documents
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Button asChild variant="outline">
              <Link href="/documents">
                Browse document center <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </Reveal>
        </div>

        <RevealGroup className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((doc, i) => {
            const Icon = typeIcon[doc.type];
            return (
              <Reveal key={doc.id} delay={(i % 3) * 0.06}>
                <Link
                  href="/documents"
                  className="group flex h-full items-start gap-4 rounded-2xl border border-border bg-card p-5 shadow-premium transition-all duration-300 hover:-translate-y-1 hover:shadow-premium-lg"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-700 dark:bg-primary-950 dark:text-primary-300">
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-semibold leading-snug transition-colors group-hover:text-primary">
                      {doc.title}
                    </h3>
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <Badge variant="neutral">{doc.category}</Badge>
                      <span className="text-[11px] text-muted-foreground">
                        {doc.type} · {doc.size}
                      </span>
                    </div>
                    <span className="mt-3 flex items-center gap-1 text-[11px] text-muted-foreground">
                      <Download className="h-3 w-3" /> {doc.downloads.toLocaleString()} downloads
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
