import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, Calendar, User, ArrowUpRight, ArrowLeft } from "lucide-react";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { ReadingProgress } from "@/components/shared/reading-progress";
import { ShareButtons } from "@/components/shared/share-buttons";
import { MediaPlaceholder } from "@/components/shared/media-placeholder";
import { Badge } from "@/components/ui/badge";
import { Reveal, RevealGroup } from "@/components/shared/reveal";
import { Separator } from "@/components/ui/separator";
import { newsArticles, getNewsBySlug, getRelatedNews } from "@/content/news";
import { siteConfig } from "@/content/site";
import { formatDate } from "@/lib/utils";

export function generateStaticParams() {
  return newsArticles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getNewsBySlug(slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      publishedTime: article.date,
    },
  };
}

export default async function NewsArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getNewsBySlug(slug);
  if (!article) notFound();

  const related = getRelatedNews(article);
  const url = `${siteConfig.url}/news/${article.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.date,
    author: { "@type": "Organization", name: article.author },
    publisher: { "@type": "Organization", name: siteConfig.name },
  };

  return (
    <>
      <ReadingProgress />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="border-b border-border bg-muted/40 py-10">
        <div className="container-page">
          <Breadcrumbs
            crumbs={[
              { label: "News", href: "/news" },
              { label: article.title },
            ]}
          />
        </div>
      </section>

      <article className="py-14 sm:py-20">
        <div className="container-page">
          <div className="mx-auto max-w-3xl">
            <Reveal>
              <div className="flex flex-wrap items-center gap-3">
                <Badge variant="primary">{article.category}</Badge>
                <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Calendar className="h-3.5 w-3.5" /> {formatDate(article.date)}
                </span>
                <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Clock className="h-3.5 w-3.5" /> {article.readingTime} min read
                </span>
                <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <User className="h-3.5 w-3.5" /> {article.author}
                </span>
              </div>

              <h1 className="mt-5 text-balance text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                {article.title}
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
                {article.excerpt}
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <MediaPlaceholder
                tone={article.media.tone}
                icon={article.media.icon}
                className="mt-8 aspect-[16/9] w-full rounded-3xl shadow-premium-lg"
                iconClassName="h-16 w-16"
              />
            </Reveal>

            <Reveal delay={0.15} className="mt-10 max-w-none">
              {article.body.map((paragraph, i) => (
                <p key={i} className="mb-5 text-base leading-relaxed text-foreground/90">
                  {paragraph}
                </p>
              ))}
            </Reveal>

            <div className="mt-8 flex flex-wrap gap-2">
              {article.tags.map((tag) => (
                <Badge key={tag} variant="neutral">
                  #{tag}
                </Badge>
              ))}
            </div>

            <Separator className="my-8" />

            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <Link
                href="/news"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
              >
                <ArrowLeft className="h-4 w-4" /> Back to all news
              </Link>
              <ShareButtons title={article.title} url={url} />
            </div>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="bg-muted/40 py-20 sm:py-24">
          <div className="container-page">
            <Reveal>
              <h2 className="text-2xl font-bold">Related articles</h2>
            </Reveal>
            <RevealGroup className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
              {related.map((item) => (
                <Reveal key={item.slug}>
                  <Link
                    href={`/news/${item.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-premium transition-all hover:-translate-y-1 hover:shadow-premium-lg"
                  >
                    <MediaPlaceholder
                      tone={item.media.tone}
                      icon={item.media.icon}
                      className="aspect-[16/10] w-full"
                      iconClassName="h-9 w-9"
                    />
                    <div className="flex flex-1 flex-col p-5">
                      <Badge variant="neutral" className="w-fit">
                        {item.category}
                      </Badge>
                      <h3 className="mt-3 text-sm font-semibold leading-snug transition-colors group-hover:text-primary">
                        {item.title}
                      </h3>
                      <span className="mt-auto flex items-center gap-1 pt-3 text-xs font-semibold text-primary opacity-0 transition-opacity group-hover:opacity-100">
                        Read more <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </RevealGroup>
          </div>
        </section>
      )}
    </>
  );
}
