"use client";

import Link from "next/link";
import { useState } from "react";
import { MapPin, Phone, Mail, Clock, ArrowRight, CheckCircle2 } from "lucide-react";
import {
  FacebookIcon,
  InstagramIcon,
  TelegramIcon,
  YoutubeIcon,
  LinkedinIcon,
} from "@/components/shared/social-icons";
import { Logo } from "@/components/shared/logo";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { siteConfig } from "@/content/site";
import { footerNav } from "@/content/nav";
import { MediaPlaceholder } from "@/components/shared/media-placeholder";

function NewsletterForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setTimeout(() => setStatus("done"), 900);
  }

  if (status === "done") {
    return (
      <div className="flex items-center gap-2 rounded-xl border border-success/30 bg-success/10 px-4 py-3 text-sm text-success">
        <CheckCircle2 className="h-4 w-4 shrink-0" />
        You&apos;re subscribed. Thank you!
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-2 sm:flex-row">
      <label htmlFor="footer-newsletter-email" className="sr-only">
        Email address
      </label>
      <Input
        id="footer-newsletter-email"
        type="email"
        required
        placeholder="you@example.com"
        className="bg-white/5 border-white/15 text-white placeholder:text-white/40 focus-visible:ring-accent-400"
      />
      <Button
        type="submit"
        variant="accent"
        disabled={status === "loading"}
        className="shrink-0"
      >
        {status === "loading" ? "Subscribing…" : "Subscribe"}
        <ArrowRight className="h-4 w-4" />
      </Button>
    </form>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/60">
        {title}
      </h3>
      <ul className="flex flex-col gap-2.5">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-sm text-white/80 transition-colors hover:text-accent-300"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-primary-950 text-white">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.08]" />
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-primary-600/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-accent-500/15 blur-3xl" />

      <div className="container-page relative py-16">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1fr_1.2fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/70">
              {siteConfig.description}
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[
                { icon: FacebookIcon, href: siteConfig.social.facebook, label: "Facebook" },
                { icon: InstagramIcon, href: siteConfig.social.instagram, label: "Instagram" },
                { icon: TelegramIcon, href: siteConfig.social.telegram, label: "Telegram" },
                { icon: YoutubeIcon, href: siteConfig.social.youtube, label: "YouTube" },
                { icon: LinkedinIcon, href: siteConfig.social.linkedin, label: "LinkedIn" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/80 transition-all hover:-translate-y-0.5 hover:border-accent-400 hover:text-accent-300"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <FooterColumn title="Organization" links={footerNav.organization} />
          <FooterColumn title="Resources" links={footerNav.resources} />
          <FooterColumn title="Services" links={footerNav.services} />

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/60">
              Visit Us
            </h3>
            <ul className="flex flex-col gap-3 text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-300" />
                {siteConfig.contact.address}
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-accent-300" />
                {siteConfig.contact.phone}
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-accent-300" />
                {siteConfig.contact.email}
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-accent-300" />
                {siteConfig.contact.workingHours}
              </li>
            </ul>
            <div className="mt-5 overflow-hidden rounded-xl border border-white/10">
              <MediaPlaceholder tone="navy" icon="MapPin" className="h-28 w-full" />
            </div>
          </div>
        </div>

        <Separator className="my-10 bg-white/10" />

        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <h3 className="text-base font-semibold">Stay informed</h3>
            <p className="mt-1 text-sm text-white/70">
              Get news, service updates, and public consultations in your inbox.
            </p>
          </div>
          <div className="w-full max-w-md lg:justify-self-end">
            <NewsletterForm />
          </div>
        </div>

        <Separator className="my-10 bg-white/10" />

        <div className="flex flex-col gap-4 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.legalName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {footerNav.legal.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-white">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
