"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import * as LucideIcons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Search } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import { getSearchIndex, type SearchResult } from "@/lib/search-index";
import { cn } from "@/lib/utils";

export function SearchCommand() {
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [activeIndex, setActiveIndex] = React.useState(0);
  const router = useRouter();
  const index = React.useMemo(() => getSearchIndex(), []);

  const results = React.useMemo(() => {
    if (!query.trim()) return index.slice(0, 8);
    const q = query.toLowerCase();
    return index
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q)
      )
      .slice(0, 10);
  }, [query, index]);

  function updateOpen(next: boolean) {
    setOpen(next);
    setActiveIndex(0);
  }

  function updateQuery(value: string) {
    setQuery(value);
    setActiveIndex(0);
  }

  React.useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        updateOpen(!open);
      }
      if (e.key === "/" && !open) {
        const target = e.target as HTMLElement;
        if (["INPUT", "TEXTAREA"].includes(target.tagName)) return;
        e.preventDefault();
        updateOpen(true);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  function go(result: SearchResult) {
    updateOpen(false);
    setQuery("");
    router.push(result.href);
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && results[activeIndex]) {
      e.preventDefault();
      go(results[activeIndex]);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => updateOpen(true)}
        className="group flex h-10 w-full max-w-[240px] items-center gap-2.5 rounded-full border border-border bg-muted/70 px-4 text-sm text-muted-foreground transition-colors hover:border-primary-300 hover:text-foreground"
        aria-label="Open search (Ctrl+K)"
      >
        <Search className="h-4 w-4 shrink-0" />
        <span className="flex-1 text-left">Search…</span>
        <kbd className="hidden shrink-0 rounded border border-border bg-background px-1.5 py-0.5 text-[10px] font-medium sm:inline-block">
          Ctrl K
        </kbd>
      </button>

      <Dialog open={open} onOpenChange={updateOpen}>
        <DialogContent
          hideClose
          className="top-[18%] max-w-xl translate-y-0 gap-0 p-0"
        >
          <VisuallyHidden asChild>
            <DialogTitle>Search the site</DialogTitle>
          </VisuallyHidden>
          <div className="flex items-center gap-3 border-b border-border px-4">
            <Search className="h-[18px] w-[18px] shrink-0 text-muted-foreground" />
            <input
              autoFocus
              value={query}
              onChange={(e) => updateQuery(e.target.value)}
              onKeyDown={onKeyDown}
              placeholder="Search news, documents, departments, pages…"
              className="h-14 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
              aria-label="Search query"
              role="combobox"
              aria-expanded={open}
              aria-controls="search-results-list"
            />
          </div>
          <ul
            id="search-results-list"
            role="listbox"
            className="max-h-[60vh] overflow-y-auto p-2"
          >
            {results.length === 0 && (
              <li className="px-3 py-8 text-center text-sm text-muted-foreground">
                No results for &ldquo;{query}&rdquo;
              </li>
            )}
            {results.map((result, i) => {
              const Icon =
                (LucideIcons as unknown as Record<string, LucideIcon>)[
                  result.icon
                ] ?? LucideIcons.FileText;
              return (
                <li key={result.href + result.title} role="option" aria-selected={i === activeIndex}>
                  <button
                    type="button"
                    onClick={() => go(result)}
                    onMouseEnter={() => setActiveIndex(i)}
                    className={cn(
                      "flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left transition-colors",
                      i === activeIndex ? "bg-muted" : "hover:bg-muted/60"
                    )}
                  >
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary-700 dark:bg-primary-950 dark:text-primary-300">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium">
                        {result.title}
                      </span>
                      <span className="block truncate text-xs text-muted-foreground">
                        {result.description}
                      </span>
                    </span>
                    <span className="mt-1 shrink-0 rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
                      {result.group}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="flex items-center justify-between border-t border-border px-4 py-2.5 text-[11px] text-muted-foreground">
            <span>↑↓ to navigate · Enter to select</span>
            <span>Esc to close</span>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
