"use client";

import { useState } from "react";
import { Briefcase, MapPin, Clock, CheckCircle2 } from "lucide-react";
import { Reveal, RevealGroup } from "@/components/shared/reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { vacancies } from "@/content/misc";
import type { VacancyItem } from "@/types/content";
import { formatDate } from "@/lib/utils";

function ApplyDialog({
  vacancy,
  onOpenChange,
}: {
  vacancy: VacancyItem | null;
  onOpenChange: (open: boolean) => void;
}) {
  const [submitted, setSubmitted] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <Dialog
      open={!!vacancy}
      onOpenChange={(open) => {
        onOpenChange(open);
        if (!open) setSubmitted(false);
      }}
    >
      <DialogContent>
        {vacancy && !submitted && (
          <>
            <DialogHeader>
              <DialogTitle>Apply: {vacancy.title}</DialogTitle>
              <DialogDescription>
                {vacancy.department} · Deadline {formatDate(vacancy.deadline)}
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={onSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="apply-name">Full name</Label>
                <Input id="apply-name" required placeholder="Jane Doe" />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="apply-email">Email</Label>
                <Input id="apply-email" type="email" required placeholder="you@example.com" />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="apply-message">Cover letter</Label>
                <Textarea id="apply-message" required placeholder="Tell us why you're a great fit…" />
              </div>
              <input type="text" name="company" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
              <Button type="submit" className="mt-2">Submit application</Button>
            </form>
          </>
        )}
        {vacancy && submitted && (
          <div className="flex flex-col items-center gap-3 py-8 text-center">
            <CheckCircle2 className="h-10 w-10 text-success" />
            <h3 className="text-lg font-semibold">Application received</h3>
            <p className="text-sm text-muted-foreground">
              Thank you for applying to {vacancy.title}. Our HR team will be in touch.
            </p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

export function VacanciesBrowser() {
  const [selected, setSelected] = useState<VacancyItem | null>(null);

  return (
    <>
      <RevealGroup className="flex flex-col gap-4">
        {vacancies.map((vacancy, i) => (
          <Reveal
            key={vacancy.id}
            delay={i * 0.05}
            className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-6 shadow-premium transition-all hover:-translate-y-0.5 hover:shadow-premium-lg sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-700 dark:bg-primary-950 dark:text-primary-300">
                <Briefcase className="h-5 w-5" strokeWidth={1.75} />
              </span>
              <div>
                <h3 className="font-semibold">{vacancy.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{vacancy.department}</p>
                <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {vacancy.location}</span>
                  <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> Apply by {formatDate(vacancy.deadline)}</span>
                  <Badge variant="neutral">{vacancy.type}</Badge>
                </div>
              </div>
            </div>
            <Button onClick={() => setSelected(vacancy)} className="shrink-0">
              Apply now
            </Button>
          </Reveal>
        ))}
      </RevealGroup>

      <ApplyDialog vacancy={selected} onOpenChange={(open) => !open && setSelected(null)} />
    </>
  );
}
