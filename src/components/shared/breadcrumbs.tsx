import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/content/site";

export interface Crumb {
  label: string;
  href?: string;
}

export function Breadcrumbs({
  crumbs,
  variant = "light",
}: {
  crumbs: Crumb[];
  variant?: "light" | "dark";
}) {
  const items = [{ label: "Home", href: "/" }, ...crumbs];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.label,
      item: item.href ? `${siteConfig.url}${item.href}` : undefined,
    })),
  };

  return (
    <nav aria-label="Breadcrumb">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ol
        className={cn(
          "flex flex-wrap items-center gap-1.5 text-xs font-medium",
          variant === "dark" ? "text-white/60" : "text-muted-foreground"
        )}
      >
        {items.map((item, i) => {
          const isLast = i === items.length - 1;
          return (
            <li key={item.label + i} className="flex items-center gap-1.5">
              {i === 0 ? (
                <Link
                  href="/"
                  className={cn(
                    "flex items-center gap-1 transition-colors",
                    variant === "dark" ? "hover:text-white" : "hover:text-foreground"
                  )}
                >
                  <Home className="h-3.5 w-3.5" />
                  <span className="sr-only">Home</span>
                </Link>
              ) : isLast || !item.href ? (
                <span
                  aria-current="page"
                  className={variant === "dark" ? "text-white" : "text-foreground"}
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className={cn(
                    "transition-colors",
                    variant === "dark" ? "hover:text-white" : "hover:text-foreground"
                  )}
                >
                  {item.label}
                </Link>
              )}
              {!isLast && <ChevronRight className="h-3 w-3 opacity-50" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
