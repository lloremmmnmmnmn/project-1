"use client";

import { useMemo, useState } from "react";
import { Play, X, ChevronLeft, ChevronRight } from "lucide-react";
import { MediaPlaceholder } from "@/components/shared/media-placeholder";
import { Reveal, RevealGroup } from "@/components/shared/reveal";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import { galleryItems, galleryAlbums } from "@/content/misc";
import { cn, formatDate } from "@/lib/utils";

export function GalleryBrowser() {
  const [album, setAlbum] = useState("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filtered = useMemo(
    () => (album === "All" ? galleryItems : galleryItems.filter((g) => g.album === album)),
    [album]
  );

  const activeItem = activeIndex !== null ? filtered[activeIndex] : null;

  function next() {
    if (activeIndex === null) return;
    setActiveIndex((activeIndex + 1) % filtered.length);
  }
  function prev() {
    if (activeIndex === null) return;
    setActiveIndex((activeIndex - 1 + filtered.length) % filtered.length);
  }

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {["All", ...galleryAlbums].map((a) => (
          <button
            key={a}
            type="button"
            onClick={() => setAlbum(a)}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
              album === a
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-transparent text-muted-foreground hover:border-primary-300 hover:text-foreground"
            )}
          >
            {a}
          </button>
        ))}
      </div>

      <RevealGroup className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {filtered.map((item, i) => (
          <Reveal key={item.id} delay={(i % 4) * 0.05}>
            <button
              type="button"
              onClick={() => setActiveIndex(i)}
              className="group relative block w-full overflow-hidden rounded-2xl shadow-premium transition-all duration-300 hover:-translate-y-1 hover:shadow-premium-lg"
            >
              <MediaPlaceholder
                tone={item.media.tone}
                icon={item.media.icon}
                className="aspect-square w-full"
                iconClassName="h-8 w-8"
              />
              {item.type === "video" && (
                <span className="absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm">
                  <Play className="h-3.5 w-3.5 fill-white" />
                </span>
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3 text-left opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <p className="line-clamp-2 text-xs font-medium text-white">{item.title}</p>
              </div>
            </button>
          </Reveal>
        ))}
      </RevealGroup>

      <Dialog open={activeIndex !== null} onOpenChange={(open) => !open && setActiveIndex(null)}>
        <DialogContent hideClose className="max-w-3xl border-none bg-transparent p-0 shadow-none">
          <VisuallyHidden asChild>
            <DialogTitle>{activeItem?.title ?? "Gallery item"}</DialogTitle>
          </VisuallyHidden>
          {activeItem && (
            <div className="relative overflow-hidden rounded-2xl bg-card shadow-premium-lg">
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close"
                className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur hover:bg-black/60"
              >
                <X className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={prev}
                aria-label="Previous"
                className="absolute left-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur hover:bg-black/60"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next"
                className="absolute right-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur hover:bg-black/60"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
              <MediaPlaceholder
                tone={activeItem.media.tone}
                icon={activeItem.media.icon}
                className="aspect-video w-full"
                iconClassName="h-16 w-16"
              />
              <div className="p-5">
                <p className="text-sm font-semibold">{activeItem.title}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {activeItem.album} · {formatDate(activeItem.date)}
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
