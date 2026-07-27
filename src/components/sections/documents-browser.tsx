"use client";

import { useMemo, useState } from "react";
import {
  Search,
  Download,
  Eye,
  FileText,
  FileSpreadsheet,
  ArrowDownUp,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Reveal, RevealGroup } from "@/components/shared/reveal";
import { documents, documentCategories } from "@/content/documents";
import type { DocumentItem } from "@/types/content";
import { cn, formatDate } from "@/lib/utils";

const typeIcon = { PDF: FileText, DOCX: FileText, XLSX: FileSpreadsheet };

type SortKey = "date" | "downloads" | "title";

function downloadMockFile(doc: DocumentItem) {
  const content = `${doc.title}\n\nCategory: ${doc.category}\nPublished: ${doc.date}\nPages: ${doc.pages}\nFile size: ${doc.size}\n\n${doc.description}\n\n— This is placeholder content generated for demonstration purposes.`;
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${doc.id}.txt`;
  a.click();
  URL.revokeObjectURL(url);
}

export function DocumentsBrowser() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState<SortKey>("date");
  const [previewDoc, setPreviewDoc] = useState<DocumentItem | null>(null);

  const filtered = useMemo(() => {
    let list = documents.filter((d) => {
      const matchesCategory = category === "All" || d.category === category;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        d.title.toLowerCase().includes(q) ||
        d.description.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
    list = [...list].sort((a, b) => {
      if (sort === "date") return new Date(b.date).getTime() - new Date(a.date).getTime();
      if (sort === "downloads") return b.downloads - a.downloads;
      return a.title.localeCompare(b.title);
    });
    return list;
  }, [query, category, sort]);

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search documents…"
            className="pl-10"
            aria-label="Search documents"
          />
        </div>
        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger className="w-full sm:w-52">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="All">All categories</SelectItem>
            {documentCategories.map((cat) => (
              <SelectItem key={cat} value={cat}>
                {cat}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={sort} onValueChange={(v) => setSort(v as SortKey)}>
          <SelectTrigger className="w-full sm:w-48">
            <ArrowDownUp className="h-3.5 w-3.5 opacity-60" />
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="date">Newest first</SelectItem>
            <SelectItem value="downloads">Most downloaded</SelectItem>
            <SelectItem value="title">Title (A–Z)</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <p className="mt-4 text-sm text-muted-foreground">
        {filtered.length} document{filtered.length !== 1 ? "s" : ""} found
      </p>

      <RevealGroup className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((doc, i) => {
          const Icon = typeIcon[doc.type];
          return (
            <Reveal key={doc.id} delay={(i % 3) * 0.05}>
              <div className="flex h-full flex-col rounded-2xl border border-border bg-card p-5 shadow-premium transition-all hover:-translate-y-1 hover:shadow-premium-lg">
                <div className="flex items-start gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-700 dark:bg-primary-950 dark:text-primary-300">
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold leading-snug">{doc.title}</h3>
                    <Badge variant="neutral" className="mt-2">
                      {doc.category}
                    </Badge>
                  </div>
                </div>
                <p className="mt-3 line-clamp-2 flex-1 text-xs leading-relaxed text-muted-foreground">
                  {doc.description}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] text-muted-foreground">
                  <span>{formatDate(doc.date)}</span>
                  <span>·</span>
                  <span>{doc.type}</span>
                  <span>·</span>
                  <span>{doc.size}</span>
                  <span>·</span>
                  <span>{doc.downloads.toLocaleString()} downloads</span>
                </div>
                <div className="mt-4 flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1"
                    onClick={() => setPreviewDoc(doc)}
                  >
                    <Eye className="h-3.5 w-3.5" /> Preview
                  </Button>
                  <Button size="sm" className="flex-1" onClick={() => downloadMockFile(doc)}>
                    <Download className="h-3.5 w-3.5" /> Download
                  </Button>
                </div>
              </div>
            </Reveal>
          );
        })}
      </RevealGroup>

      <Dialog open={!!previewDoc} onOpenChange={(open) => !open && setPreviewDoc(null)}>
        <DialogContent className="max-w-2xl">
          {previewDoc && (
            <>
              <DialogHeader>
                <DialogTitle>{previewDoc.title}</DialogTitle>
                <DialogDescription>{previewDoc.description}</DialogDescription>
              </DialogHeader>
              <div
                className={cn(
                  "flex aspect-[3/4] max-h-[50vh] w-full flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-border bg-muted/50 text-center"
                )}
              >
                <FileText className="h-12 w-12 text-muted-foreground" strokeWidth={1.25} />
                <div>
                  <p className="text-sm font-medium">Document preview</p>
                  <p className="mt-1 max-w-xs text-xs text-muted-foreground">
                    {previewDoc.pages} pages · {previewDoc.size} · Published {formatDate(previewDoc.date)}
                  </p>
                </div>
              </div>
              <Button className="mt-2 w-full" onClick={() => downloadMockFile(previewDoc)}>
                <Download className="h-4 w-4" /> Download {previewDoc.type}
              </Button>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
