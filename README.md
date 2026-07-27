# Obsidian Industrial

A premium digital catalog for industrial and construction equipment — floor grinders, scarifiers, asphalt
cutters, core drills, surface preparation machines, polishers, road construction and concrete finishing
equipment, industrial tools, heavy machinery, accessories, and spare parts.

Built as a single-page application with React, TypeScript, and Tailwind CSS, with Framer Motion and GSAP
driving the interaction and scroll design, Lenis for smooth scrolling, and React Three Fiber for the hero's
subtle 3D backdrop.

## Stack

- **Vite + React + TypeScript** — app shell and routing (`react-router-dom`)
- **Tailwind CSS v4** — CSS-first theme (`src/index.css`) with a deep-black/graphite/silver palette and
  electric orange, safety yellow, and metallic blue accents
- **Framer Motion** — page transitions, reveals, 3D tilt cards, magnetic buttons
- **GSAP + ScrollTrigger** — scroll-scrubbed parallax, synced to Lenis
- **Lenis** — smooth scrolling
- **React Three Fiber** — the hero's faceted wireframe core and particle field

## Structure

- `src/data` — product, category, brand, gallery, and about content
- `src/context` — theme, language (EN/DE/FR), and comparison list state
- `src/components/ui` — motion primitives (Reveal, TiltCard, Accordion, Lightbox, StatCounter, Button…)
- `src/components/shared` — the abstract "technical glyph" icon/render system used across product visuals
- `src/components/home`, `src/components/products`, `src/components/layout` — section-level components
- `src/pages` — one file per route (Home, Products, Product Detail, Categories, Category Detail, Compare,
  Gallery, About, Brands, FAQ, Contact)

## Development

```bash
npm install
npm run dev      # start the dev server
npm run build     # type-check (tsc -b) and build for production
npm run preview   # preview the production build
npm run lint      # oxlint
```

## Notes

- There is no checkout flow — this is a catalog. Every product links to a quotation/contact request instead.
- Product photography is intentionally abstract: a custom line-glyph render system stands in for real jobsite
  photography so the whole catalog reads as one designed system rather than mismatched stock photos.
- 360° product viewer, live map, and PDF downloads are wired up as interactive placeholders ready to be
  connected to real assets and services.
