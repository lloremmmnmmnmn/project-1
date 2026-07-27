import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { Reveal, RevealGroup } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MediaPlaceholder } from "@/components/shared/media-placeholder";
import { newsArticles } from "@/content/news";
import { formatDate } from "@/lib/utils";

export function NewsSection() {
  const [featured, ...rest] = newsArticles;
  const secondary = rest.slice(0, 4);

  return (
    <section className="py-20 sm:py-28">
      <div className="container-page">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">
              Newsroom
            </p>
            <h2 className="mt-3 max-w-xl text-balance text-3xl font-bold tracking-tight sm:text-4xl">
              Latest news &amp; announcements
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Button asChild variant="outline">
              <Link href="/news">
                All news <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Reveal className="h-full">
            <Link
              href={`/news/${featured.slug}`}
              className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-premium transition-all duration-300 hover:shadow-premium-lg"
            >
              <MediaPlaceholder
                tone={featured.media.tone}
                icon={featured.media.icon}
                className="aspect-[16/9] w-full"
                iconClassName="h-14 w-14"
              />
              <div className="flex flex-1 flex-col p-7">
                <div className="flex items-center gap-3">
                  <Badge variant="primary">{featured.category}</Badge>
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" /> {featured.readingTime} min read
                  </span>
                </div>
                <h3 className="mt-4 text-2xl font-bold leading-snug transition-colors group-hover:text-primary">
                  {featured.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {featured.excerpt}
                </p>
                <div className="mt-5 flex items-center justify-between text-xs text-muted-foreground">
                  <span>{formatDate(featured.date)}</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-primary">
                    Read article <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </div>
            </Link>
          </Reveal>

          <RevealGroup className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {secondary.map((article, i) => (
              <Reveal key={article.slug} delay={i * 0.06}>
                <Link
                  href={`/news/${article.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-premium transition-all duration-300 hover:-translate-y-1 hover:shadow-premium-lg"
                >
                  <MediaPlaceholder
                    tone={article.media.tone}
                    icon={article.media.icon}
                    className="aspect-[16/10] w-full"
                    iconClassName="h-9 w-9"
                  />
                  <div className="flex flex-1 flex-col p-5">
                    <Badge variant="neutral" className="w-fit">
                      {article.category}
                    </Badge>
                    <h3 className="mt-3 text-sm font-semibold leading-snug transition-colors group-hover:text-primary">
                      {article.title}
                    </h3>
                    <span className="mt-auto pt-3 text-xs text-muted-foreground">
                      {formatDate(article.date)}
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
