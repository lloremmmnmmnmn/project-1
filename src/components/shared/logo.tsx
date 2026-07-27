import Link from "next/link";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/content/site";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        "group flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className
      )}
      aria-label={`${siteConfig.name} — Home`}
    >
      <svg
        width="38"
        height="38"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 transition-transform duration-300 group-hover:scale-105"
        aria-hidden="true"
      >
        <rect width="40" height="40" rx="11" fill="url(#logo-gradient)" />
        <path
          d="M12 27V13.4L20 20.9L28 13.4V27"
          stroke="white"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="20" cy="10.4" r="2.1" fill="#E8AB34" />
        <defs>
          <linearGradient id="logo-gradient" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
            <stop stopColor="#1F42D6" />
            <stop offset="1" stopColor="#0A1642" />
          </linearGradient>
        </defs>
      </svg>
      <span className="flex flex-col leading-tight">
        <span className="font-display text-[15px] font-bold tracking-tight text-foreground sm:text-base">
          {siteConfig.shortName}
        </span>
        <span className="hidden text-[11px] font-medium text-muted-foreground sm:block">
          {siteConfig.tagline}
        </span>
      </span>
    </Link>
  );
}
