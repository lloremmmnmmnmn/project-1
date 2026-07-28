import { Breadcrumbs, type Crumb } from "@/components/shared/breadcrumbs";
import { Reveal } from "@/components/shared/reveal";
import { cn } from "@/lib/utils";

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  description?: string;
  crumbs: Crumb[];
  className?: string;
  children?: React.ReactNode;
}

export function PageHero({
  eyebrow,
  title,
  description,
  crumbs,
  className,
  children,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden bg-gradient-to-b from-primary-950 via-primary-900 to-primary-800 text-white",
        className
      )}
    >
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.07]" />
      <div className="pointer-events-none absolute -right-20 top-0 h-72 w-72 rounded-full bg-accent-500/15 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-primary-500/25 blur-3xl" />

      <div className="container-page relative py-16 sm:py-20 lg:py-24">
        <Breadcrumbs crumbs={crumbs} variant="dark" />
        <Reveal>
          {eyebrow && (
            <p className="mt-6 text-sm font-semibold uppercase tracking-widest text-accent-300">
              {eyebrow}
            </p>
          )}
          <h1 className={cn("text-balance text-4xl font-bold tracking-tight sm:text-5xl", eyebrow ? "mt-3" : "mt-6")}>
            {title}
          </h1>
          {description && (
            <p className="mt-5 max-w-2xl text-balance text-lg text-white/75">
              {description}
            </p>
          )}
          {children}
        </Reveal>
      </div>

      <svg
        className="absolute -bottom-1 left-0 w-full text-background"
        viewBox="0 0 1440 48"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 48H1440V0C1200 32 240 32 0 0V48Z" fill="currentColor" />
      </svg>
    </section>
  );
}
