# NCDD — National Committee for Digital Development (Website Redesign)

A complete redesign of the organization's public website: a modern, accessible,
premium government/institutional site built with Next.js 16, TypeScript,
Tailwind CSS v4, Radix UI primitives, and Framer Motion.

> **Note on content:** This build could not reach the original reference site
> (`ktm.tj`) from the development sandbox (network policy blocked the
> connection). Rather than guess at a real organization's name, structure, or
> facts, the project uses a clearly fictional placeholder organization —
> **"National Committee for Digital Development"** — modeled on the general
> genre of the reference (a national government committee portal: news,
> departments, leadership, documents, services, events). All copy, staff
> names, statistics, and documents in `src/content/*.ts` are sample data and
> should be replaced with the real organization's information before this
> goes live. The information architecture (navigation, page types, sections)
> mirrors what was requested so swapping in real content is mostly a data
> change, not a rebuild.

## Tech stack

- **Next.js 16** (App Router, React Server Components, `next/font`)
- **TypeScript**, strict mode
- **Tailwind CSS v4** (CSS-first `@theme` config — no `tailwind.config.js`)
- **Radix UI primitives** + **class-variance-authority**, styled by hand in
  the shadcn/ui style (`src/components/ui/*`) — the `shadcn` CLI itself
  couldn't run non-interactively in this sandbox, so the primitives were
  hand-authored using the same approach (own the component source, compose
  Radix + Tailwind + CVA)
- **Framer Motion** for scroll reveals, counters, page-level micro-interactions
- **react-hook-form** + **zod** for validated forms
- **next-themes** for light/dark mode
- **embla-carousel-react** for the publications carousel

## What's implemented

- Full design system: color tokens (primary/accent scales + semantic
  colors), typography (Inter + Manrope), spacing, radii, shadows — all as
  CSS custom properties, dark-mode aware
- Sticky header with mega menu, mobile nav sheet, language switcher (UI
  only — see below), theme toggle, accessibility panel, global search
  (⌘K / Ctrl+K command palette)
- Premium footer with newsletter, sitemap columns, social links
- Homepage: hero, animated stats, mission/values, services, news, dark
  departments band, leadership, events timeline, documents, publications
  carousel, partner logo marquee, contact CTA
- Full page set: About (+ Mission, History, Reports), Leadership,
  Departments (+ detail pages), Projects, News (search/filter/pagination +
  article detail with reading progress, share, related articles), Events
  (+ detail), Gallery (lightbox, album filters), Documents (search, filter,
  sort, preview dialog, mock download), Publications, Partners, Vacancies
  (with an apply dialog), Contacts (validated form + honeypot), Feedback,
  FAQ (accordion, search, categories), Services, Accessibility statement,
  Privacy Policy, Terms of Use, custom 404
- SEO: per-page metadata, Open Graph, JSON-LD (Organization, NewsArticle,
  FAQPage, BreadcrumbList), `sitemap.ts`, `robots.ts`
- PWA basics: `manifest.ts` + generated app icons (`icon.png`,
  `apple-icon.png`, plus static PNGs in `public/`)
- Accessibility: skip link, semantic landmarks, visible focus rings, a
  persisted accessibility panel (large text / high contrast / reduced
  motion / underlined links), `prefers-reduced-motion` respected globally
- No stock photography — a custom abstract gradient + icon "media
  placeholder" system (`src/components/shared/media-placeholder.tsx`)
  stands in for photos/video thumbnails throughout, since no real
  organizational photography exists yet

## What's intentionally out of scope

This is a front-end build. The prompt also asked for a full custom CMS,
an admin dashboard with auth/roles/analytics, working email delivery, and a
real PDF document store — building those for real requires infrastructure
decisions (hosting, a database, an auth provider, an email provider) that
only the site owner can make. Rather than fake them:

- **Documents** — "Download" generates a small `.txt` with the document's
  metadata client-side; there are no real PDFs to serve. "Preview" opens a
  styled mock viewer.
- **Contact / Feedback / Vacancy application forms** — fully validated
  (zod + react-hook-form) with a honeypot field for basic spam resistance,
  but submission is simulated client-side (no email/CRM is wired up).
- **Language switcher** — a working UI with three locales, but no
  translated content or i18n routing behind it yet.
- **CMS / admin panel** — content lives in typed TypeScript files under
  `src/content/`, which is a reasonable, git-reviewable "headless content
  layer" for a v1, but isn't a UI a non-developer can edit from. Swapping
  in a real headless CMS (or a small custom admin) later mainly means
  replacing the `src/content/*.ts` imports with fetches — the components
  already consume typed content objects, not hardcoded markup.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
npm run lint
```

## Project structure

```
src/
  app/                 # routes (App Router)
  components/
    ui/                # hand-built Radix + Tailwind + CVA primitives
    layout/             # header, footer, mega menu, mobile nav
    sections/           # page-level composed sections (per-page browsers, homepage sections)
    shared/              # cross-page building blocks (reveal, media placeholder, page hero, ...)
  content/             # typed sample content (news, events, documents, departments, ...)
  types/                # shared content types
  lib/                  # utils, search index
```
