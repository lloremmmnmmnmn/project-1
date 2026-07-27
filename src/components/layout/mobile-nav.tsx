"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, ChevronDown, Phone, Mail } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { mainNav } from "@/content/nav";
import { siteConfig } from "@/content/site";
import { cn } from "@/lib/utils";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Open menu" className="lg:hidden">
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="flex flex-col p-0">
        <SheetHeader className="border-b border-border">
          <SheetTitle>Navigation</SheetTitle>
        </SheetHeader>
        <div className="flex-1 overflow-y-auto px-4 py-4">
          {mainNav.map((group) => {
            const isExpanded = expanded === group.label;
            return (
              <div key={group.label} className="border-b border-border last:border-0">
                <button
                  type="button"
                  className="flex w-full items-center justify-between py-3.5 text-left text-sm font-semibold"
                  onClick={() => setExpanded(isExpanded ? null : group.label)}
                  aria-expanded={isExpanded}
                >
                  {group.label}
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 transition-transform duration-200",
                      isExpanded && "rotate-180"
                    )}
                  />
                </button>
                {isExpanded && (
                  <div className="animate-fade-in-up pb-3 pl-1">
                    {group.columns.map((col) => (
                      <div key={col.heading} className="mb-3">
                        <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                          {col.heading}
                        </p>
                        <ul className="flex flex-col gap-0.5">
                          {col.links.map((link) => (
                            <li key={link.href}>
                              <Link
                                href={link.href}
                                onClick={() => setOpen(false)}
                                className="block rounded-lg px-2 py-2 text-sm text-foreground/85 hover:bg-muted"
                              >
                                {link.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
        <div className="border-t border-border p-4 text-sm">
          <a
            href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}
            className="flex items-center gap-2.5 rounded-lg px-2 py-2 text-foreground/85 hover:bg-muted"
          >
            <Phone className="h-4 w-4 text-primary" /> {siteConfig.contact.phone}
          </a>
          <a
            href={`mailto:${siteConfig.contact.email}`}
            className="flex items-center gap-2.5 rounded-lg px-2 py-2 text-foreground/85 hover:bg-muted"
          >
            <Mail className="h-4 w-4 text-primary" /> {siteConfig.contact.email}
          </a>
        </div>
      </SheetContent>
    </Sheet>
  );
}
