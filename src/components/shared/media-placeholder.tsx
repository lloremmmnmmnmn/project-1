import * as LucideIcons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import type { MediaTone } from "@/types/content";

const toneStyles: Record<MediaTone, string> = {
  primary: "from-primary-600 via-primary-500 to-primary-800",
  accent: "from-accent-500 via-accent-400 to-accent-700",
  navy: "from-primary-950 via-primary-800 to-primary-600",
  sunrise: "from-accent-400 via-primary-500 to-primary-800",
  slate: "from-slate-600 via-slate-500 to-slate-800",
  forest: "from-emerald-700 via-emerald-600 to-primary-800",
};

interface MediaPlaceholderProps {
  tone: MediaTone;
  icon: string;
  className?: string;
  iconClassName?: string;
}

export function MediaPlaceholder({
  tone,
  icon,
  className,
  iconClassName,
}: MediaPlaceholderProps) {
  const Icon = (LucideIcons as unknown as Record<string, LucideIcon>)[icon] ??
    LucideIcons.Image;

  return (
    <div
      role="img"
      aria-hidden="true"
      className={cn(
        "relative flex items-center justify-center overflow-hidden bg-gradient-to-br",
        toneStyles[tone],
        className
      )}
    >
      <div className="absolute inset-0 bg-grid opacity-20 mix-blend-overlay" />
      <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/10 blur-2xl" />
      <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-black/10 blur-3xl" />
      <Icon
        className={cn(
          "relative h-10 w-10 text-white/90 drop-shadow-sm",
          iconClassName
        )}
        strokeWidth={1.5}
      />
    </div>
  );
}
