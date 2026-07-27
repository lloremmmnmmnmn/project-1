import Link from "next/link";
import { Home, Search, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MediaPlaceholder } from "@/components/shared/media-placeholder";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center py-20">
      <div className="container-page grid items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Error 404
          </p>
          <h1 className="mt-3 text-balance text-4xl font-bold tracking-tight sm:text-5xl">
            This page wandered off
          </h1>
          <p className="mt-5 max-w-md text-lg text-muted-foreground">
            The page you&apos;re looking for doesn&apos;t exist or may have moved. Try
            heading back home or searching the site.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/">
                <Home className="h-4 w-4" /> Back to homepage
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/news">
                <Search className="h-4 w-4" /> Browse news <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
        <MediaPlaceholder
          tone="navy"
          icon="Compass"
          className="aspect-[4/3] w-full rounded-3xl shadow-premium-lg"
          iconClassName="h-16 w-16"
        />
      </div>
    </section>
  );
}
