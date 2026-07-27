import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { Reveal, RevealGroup } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { leadership } from "@/content/leadership";

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2);
}

export function LeadershipSection() {
  const featured = leadership.slice(0, 4);

  return (
    <section className="py-20 sm:py-28">
      <div className="container-page">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">
              Leadership
            </p>
            <h2 className="mt-3 max-w-xl text-balance text-3xl font-bold tracking-tight sm:text-4xl">
              The people guiding our work
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Button asChild variant="outline">
              <Link href="/leadership">
                Meet the full team <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </Reveal>
        </div>

        <RevealGroup className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((leader, i) => (
            <Reveal key={leader.slug} delay={i * 0.06}>
              <Link
                href={`/leadership#${leader.slug}`}
                className="group flex h-full flex-col items-center rounded-2xl border border-border bg-card p-7 text-center shadow-premium transition-all duration-300 hover:-translate-y-1.5 hover:shadow-premium-lg"
              >
                <Avatar className="h-20 w-20 ring-4 ring-primary-50 transition-all duration-300 group-hover:ring-primary-100 dark:ring-primary-950">
                  <AvatarFallback className="text-lg">
                    {initials(leader.name)}
                  </AvatarFallback>
                </Avatar>
                <h3 className="mt-4 text-sm font-semibold">{leader.name}</h3>
                <p className="mt-1 text-xs text-primary">{leader.role}</p>
                <p className="mt-3 flex items-center gap-1.5 text-[11px] text-muted-foreground">
                  <Mail className="h-3 w-3" /> {leader.email}
                </p>
              </Link>
            </Reveal>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
