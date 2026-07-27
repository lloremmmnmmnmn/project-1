"use client";

import { useState, useRef, useId } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import * as LucideIcons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { ChevronDown, ArrowRight } from "lucide-react";
import { mainNav, type NavGroup } from "@/content/nav";
import { cn } from "@/lib/utils";

function Icon({ name, className }: { name?: string; className?: string }) {
  if (!name) return null;
  const Cmp = (LucideIcons as unknown as Record<string, LucideIcon>)[name];
  if (!Cmp) return null;
  return <Cmp className={className} strokeWidth={1.75} />;
}

function MenuPanel({ group }: { group: NavGroup }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
      className="absolute left-1/2 top-full z-40 w-[min(880px,92vw)] -translate-x-1/2 pt-3"
    >
      <div className="grid grid-cols-3 gap-8 rounded-2xl border border-border bg-card/95 p-8 shadow-premium-lg backdrop-blur-xl">
        <div className="col-span-2 grid grid-cols-2 gap-8">
          {group.columns.map((col) => (
            <div key={col.heading}>
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {col.heading}
              </p>
              <ul className="flex flex-col gap-1">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group flex items-center gap-3 rounded-xl px-2.5 py-2 text-sm font-medium text-foreground/90 transition-colors hover:bg-muted hover:text-primary"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary-700 transition-colors group-hover:bg-primary-100 dark:bg-primary-950 dark:text-primary-300">
                        <Icon name={link.icon} className="h-4 w-4" />
                      </span>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        {group.featured && (
          <Link
            href={group.featured.href}
            className="group relative flex flex-col justify-end overflow-hidden rounded-2xl bg-gradient-to-br from-primary-700 via-primary-600 to-primary-900 p-5 text-white shadow-inner"
          >
            <div className="absolute -right-6 -top-6 h-28 w-28 rounded-full bg-white/10 blur-2xl" />
            <Icon name={group.featured.icon} className="mb-6 h-8 w-8 text-accent-300" />
            <p className="text-sm font-semibold leading-snug">{group.featured.label}</p>
            <p className="mt-1 text-xs text-white/70">{group.featured.description}</p>
            <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-accent-300">
              Read more
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        )}
      </div>
    </motion.div>
  );
}

export function MegaMenu() {
  const [openLabel, setOpenLabel] = useState<string | null>(null);
  const closeTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const id = useId();

  function handleEnter(label: string) {
    if (closeTimeout.current) clearTimeout(closeTimeout.current);
    setOpenLabel(label);
  }

  function handleLeave() {
    closeTimeout.current = setTimeout(() => setOpenLabel(null), 120);
  }

  return (
    <nav
      className="hidden items-center gap-1 lg:flex"
      aria-label="Main navigation"
      onMouseLeave={handleLeave}
    >
      {mainNav.map((group) => {
        const isOpen = openLabel === group.label;
        return (
          <div
            key={group.label}
            className="relative"
            onMouseEnter={() => handleEnter(group.label)}
          >
            <button
              type="button"
              className={cn(
                "flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium text-foreground/85 transition-colors hover:bg-muted hover:text-foreground",
                isOpen && "bg-muted text-foreground"
              )}
              aria-expanded={isOpen}
              aria-controls={`${id}-${group.label}`}
              onClick={() => setOpenLabel(isOpen ? null : group.label)}
            >
              {group.label}
              <ChevronDown
                className={cn(
                  "h-3.5 w-3.5 transition-transform duration-200",
                  isOpen && "rotate-180"
                )}
              />
            </button>
            <AnimatePresence>
              {isOpen && (
                <div id={`${id}-${group.label}`}>
                  <MenuPanel group={group} />
                </div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </nav>
  );
}
