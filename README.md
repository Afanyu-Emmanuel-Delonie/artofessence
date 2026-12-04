# Art of Essence

A Next.js storefront for **Art of Essence**, a niche fragrance boutique in Kigali, Rwanda. The site is a from-scratch rebuild of [artofessenceltd.com](https://artofessenceltd.com), built as a single, fully designed landing page with the rest of the shop scaffolded and ready to switch on.

![Hero](docs/screenshots/01-hero.jpg)

## Overview

Art of Essence sells rare, niche perfumes from 28+ international houses (Xerjoff, Clive Christian, Sospiro, Jeroboam and more) out of a physical boutique in Kigali. This project is the new web presence: a warm, editorial, dark-espresso-and-champagne aesthetic in place of a generic storefront template, with real product photography, real copy pulled from the existing business, and interaction details (animated mega-menus, scroll-aware header, eased back-to-top) that a template wouldn't give you out of the box.

## Features

### Mega-menu navigation
Hover-triggered dropdowns for **Shop** (Designed For / Concentration / Scent Family / More, plus a "New In" promo tile), **Houses** (full A–Z list of every house the boutique carries), and **Discover** (Discovery Sets, Book a Consultation, Gift Guide). Panels animate in with GSAP (`@gsap/react`'s `useGSAP`) rather than a plain CSS fade. **The Boutique** stays a plain link. A matching slide-in drawer powers the same nav on mobile, with a "Chat with an Expert" WhatsApp button at the bottom.

| Shop mega-menu | Houses directory |
| --- | --- |
| ![Shop mega-menu](docs/screenshots/02-nav-shop-megamenu.jpg) | ![Houses dropdown](docs/screenshots/03-nav-houses-dropdown.jpg) |

### Signature Collection
A horizontally-scrollable, paginated carousel of featured bottles, with margin/gutter math matched to the rest of the page so the row never bleeds past the page edge.

![Signature Collection](docs/screenshots/04-signature-collection.jpg)

### Shop by Scent Family
Four full-bleed cards (Woody, Floral, Oriental, Fresh) linking into the catalogue by fragrance family.

![Shop by Scent Family](docs/screenshots/05-shop-by-scent-family.jpg)

### Discovery Sets
"Try before you commit" — miniature sampler sets with a 3-step explainer alongside real set contents, sizes, and pricing in RWF.

![Discovery Sets](docs/screenshots/06-discovery-sets.jpg)

### Our Story
A split editorial section with real boutique photography (the actual Kigali storefront) and brand highlights.

![Our Story](docs/screenshots/07-our-story.jpg)

### Testimonials
A responsive card carousel (1 → 3 → 4 per view depending on breakpoint) built from real customer reviews, with the same page-gutter clipping as the Signature Collection row.

![Testimonials](docs/screenshots/08-testimonials.jpg)

### Consultation & FAQ
A full-bleed CTA to book an in-boutique consultation, followed by an FAQ section answering the most common pre-purchase questions.

![Consultation](docs/screenshots/09-consultation.jpg)

### Footer
Dark, full-width footer with real contact details (WhatsApp, email, address), site links, legal/policy links, and a large decorative wordmark watermark.

![Footer](docs/screenshots/10-footer.jpg)

### Other details
- **Back to top** — a GSAP-animated button that fades in after scrolling and eases the page back to the hero via `ScrollToPlugin` instead of a linear browser scroll.
- **WhatsApp contact button** — direct line to the boutique's real WhatsApp number.
- **Favicon & share card** — a cropped "AΞ" monogram (pulled from the real logo file) as the favicon/app icon, plus Open Graph/Twitter card metadata and a web manifest so the link looks right wherever it's shared.
- **Scroll-aware header** — transparent-over-hero, switches to a solid white bar with the dark logo variant once you scroll.

## Tech stack

- **[Next.js 16](https://nextjs.org)** (App Router, Turbopack, experimental Cache Components / `"use cache"`)
- **React 19** + **TypeScript**
- **Tailwind CSS v4** — custom `@theme` tokens for the brand palette (espresso, bronze, champagne, ivory, sage, garnet…) and a `--page-gutter` responsive margin system used consistently across every section
- **GSAP** + **`@gsap/react`** (`useGSAP`) — mega-menu transitions, the back-to-top scroll animation, and the hero scroll-zoom effect
- **lucide-react** — icon set
- next/font — `Cormorant Garamond` (serif/display) + `Jost` (sans)

Installed but not yet wired up (left in place intentionally for later):
- `@shopify/storefront-api-client` — product data currently comes from static files in `src/data/`; `src/lib/shopify.ts` is a ready-to-fill client for connecting a real Shopify Storefront once the catalogue is in Shopify.
- `lenis` — `src/components/shared/SmoothScroll.tsx` is a pass-through stub pending real smooth-scroll wiring.

## Project structure

```
src/
  app/
    page.tsx                  # the live landing page
    shop/, houses/, product/  # scaffolded catalogue routes (not yet linked from nav)
    discover/, boutique/      # scaffolded content routes
    policies/                 # scaffolded legal pages
    icon.png, apple-icon.png, favicon.ico, manifest.ts
  components/
    home/                     # one component per landing-page section
    layout/                   # Header, MobileMenu, NavPanel, Footer, AnnouncementBar
    product/                  # ProductCard, ProductGrid
    shared/                   # BackToTop, SideDrawer, WhatsAppButton, Reveal, etc.
  data/                       # static content: products, houses, scent families,
                               # discovery sets, testimonials, navigation, footer
  lib/                        # fonts, cart/wishlist store (React Context), shopify client stub
  types/                      # shared TypeScript interfaces
public/
  images/, logo/              # product photography, boutique photos, brand marks
docs/
  screenshots/                # the images used in this README
```

## Getting started

```bash
npm install
npm run dev     # start the dev server at http://localhost:3000
npm run build   # production build
npm run lint
```

## Current status

The homepage (`/`) is the one fully designed, production-ready page. Every other route under `src/app/` (`/shop`, `/houses`, `/product/[handle]`, `/discover/*`, `/boutique`, `/policies/*`) exists as a working scaffold with real data wired in, but the header/mobile nav links are intentionally inert for now (`onClick` prevents navigation) so visitors can't wander into an unfinished page. Flip that behavior back on in `Header.tsx` / `NavPanel.tsx` / `MobileMenu.tsx` once those routes are ready to ship.

Known loose ends, left as-is on purpose:
- Testimonials are paraphrased from the real reviews on the original site, not verbatim — swap in exact wording in `src/data/testimonials.ts` if that matters.
- No social media links in the footer — the original business has no public social presence to link to.
- Shopify integration and Lenis smooth-scroll are scaffolded but not active (see Tech stack above).
