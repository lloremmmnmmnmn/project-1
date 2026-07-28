"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Phone, Mail } from "lucide-react";
import {
  FacebookIcon,
  InstagramIcon,
  TelegramIcon,
} from "@/components/shared/social-icons";
import { Logo } from "@/components/shared/logo";
import { MegaMenu } from "@/components/layout/mega-menu";
import { MobileNav } from "@/components/layout/mobile-nav";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { AccessibilityPanel } from "@/components/shared/accessibility-panel";
import { SearchCommand } from "@/components/shared/search-command";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/content/site";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">
        Skip to main content
      </a>

      <div className="hidden border-b border-border bg-primary-950 text-primary-100 lg:block">
        <div className="container-page flex h-9 items-center justify-between text-xs">
          <div className="flex items-center gap-5">
            <a href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`} className="flex items-center gap-1.5 hover:text-white">
              <Phone className="h-3 w-3" /> {siteConfig.contact.phone}
            </a>
            <a href={`mailto:${siteConfig.contact.email}`} className="flex items-center gap-1.5 hover:text-white">
              <Mail className="h-3 w-3" /> {siteConfig.contact.email}
            </a>
          </div>
          <div className="flex items-center gap-4">
            <a href={siteConfig.social.facebook} aria-label="Facebook" className="hover:text-white"><FacebookIcon className="h-3.5 w-3.5" /></a>
            <a href={siteConfig.social.instagram} aria-label="Instagram" className="hover:text-white"><InstagramIcon className="h-3.5 w-3.5" /></a>
            <a href={siteConfig.social.telegram} aria-label="Telegram" className="hover:text-white"><TelegramIcon className="h-3.5 w-3.5" /></a>
          </div>
        </div>
      </div>

      <header
        className={cn(
          "sticky top-0 z-50 w-full border-b transition-all duration-300",
          scrolled
            ? "border-border bg-background/85 shadow-sm backdrop-blur-xl"
            : "border-transparent bg-background"
        )}
      >
        <div className="container-page flex h-[4.5rem] items-center justify-between gap-4 py-2.5">
          <Logo />
          <MegaMenu />
          <div className="flex items-center gap-1.5">
            <div className="hidden md:block">
              <SearchCommand />
            </div>
            <LanguageSwitcher />
            <ThemeToggle />
            <AccessibilityPanel />
            <Button asChild size="sm" className="ml-1 hidden md:inline-flex">
              <Link href="/contacts">Get in touch</Link>
            </Button>
            <MobileNav />
          </div>
        </div>
      </header>
    </>
  );
}
