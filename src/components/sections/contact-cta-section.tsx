import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { MediaPlaceholder } from "@/components/shared/media-placeholder";
import { siteConfig } from "@/content/site";

export function ContactCtaSection() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container-page">
        <Reveal className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-700 via-primary-600 to-primary-900 shadow-premium-lg">
          <div className="pointer-events-none absolute inset-0 bg-grid opacity-10" />
          <div className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 rounded-full bg-accent-400/20 blur-3xl" />
          <div className="grid gap-0 lg:grid-cols-2">
            <div className="relative p-10 text-white sm:p-14">
              <p className="text-sm font-semibold uppercase tracking-widest text-accent-300">
                Get in touch
              </p>
              <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight sm:text-4xl">
                We&apos;re here to help, every step of the way
              </h2>
              <p className="mt-4 max-w-md text-white/75">
                Reach our public service team for questions, feedback, or in-person
                assistance at any regional service center.
              </p>
              <ul className="mt-8 flex flex-col gap-3 text-sm">
                <li className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10">
                    <Phone className="h-4 w-4 text-accent-300" />
                  </span>
                  {siteConfig.contact.phone}
                </li>
                <li className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10">
                    <Mail className="h-4 w-4 text-accent-300" />
                  </span>
                  {siteConfig.contact.email}
                </li>
                <li className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10">
                    <MapPin className="h-4 w-4 text-accent-300" />
                  </span>
                  {siteConfig.contact.address}
                </li>
              </ul>
              <div className="mt-9 flex flex-wrap gap-3">
                <Button asChild size="lg" variant="accent">
                  <Link href="/contacts">
                    Contact us <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-white/25 text-white hover:bg-white/10">
                  <Link href="/feedback">Submit feedback</Link>
                </Button>
              </div>
            </div>
            <div className="relative min-h-[280px]">
              <MediaPlaceholder tone="navy" icon="MapPin" className="absolute inset-0 h-full w-full" iconClassName="h-16 w-16" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
