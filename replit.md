# SmartWhip UK — Next.js Website

## Overview
E-commerce style website for SmartWhip UK, a brand selling SmartWhip N₂O gas across all major UK towns and cities. Built with Next.js 15 (App Router) and Material UI (MUI v7).

## Tech Stack
- **Framework**: Next.js 15 (App Router)
- **UI**: Material UI (MUI) v7 + Emotion
- **Styling**: MUI theming + globals.css
- **Animations**: Framer Motion
- **Fonts**: Plus Jakarta Sans (Google Fonts)
- **Port**: 5000

## Project Structure

```
/src
  /app
    layout.tsx              # Root layout (AppBar, Footer, MUI theme)
    page.tsx                # Homepage (Hero, Motivation, Services, Towns, CTA, Contact)
    globals.css

    _components/            # Homepage-specific sections
      home-hero.tsx
      home-our-motivation.tsx
      home-services.tsx
      home-towns.tsx        # Town search + card grid (client component)
      home-cta.tsx
      home-contact.tsx

    about/page.tsx          # About page
    contact/page.tsx        # Contact page (WhatsApp / Telegram / Email)
    blog/
      page.tsx              # Blog listing (6 posts)
      [slug]/page.tsx       # Individual blog posts with static generation

    buy/
      [country]/[slug]/
        page.tsx            # Town pages with Wikipedia content + WhatsApp/Telegram checkout

  /components
    appbar/                 # Navigation bar
    footer/                 # Footer with updated links
    core/                   # Reusable UI elements
    social-links.tsx

  /content/towns/
    england.json            # 50 English towns/cities
    scotland.json           # 18 Scottish towns
    wales.json              # 13 Welsh towns
    northern-ireland.json   # 12 NI towns

  /lib
    towns.ts                # Town data utilities (getAllTowns, getTown, getNearbyTowns, getDynamicTown, getMoreTowns, getCrossTowns)
    wikipedia.ts            # Wikipedia REST API fetch — summary + full sections (ISR, 24h revalidation)
    uk-places.ts            # UK places API (postcodes.io) for dynamic town search/resolution

  /app/api/search-towns/
    route.ts                # GET /api/search-towns?q= — combines local JSON + UK places API

  /constants
    menus.tsx               # Nav: Home, Buy, About, Blog, Contact
    service.ts

  /configs
    app.config.ts           # App name, description
```

## Key Features

### Town Pages `/buy/[country]/[slug]`
- Statically generated at build time for all JSON-listed towns
- `dynamicParams = true` — any unknown UK town slug loads as a dynamic page (no 404)
- Unknown towns resolved via `getDynamicTown()` which derives the name from the slug
- Wikipedia API fetches full sections (Geography, History, Demographics, Economy, etc.) not just summary
- UK N2O legal status + statistics section (Class C classification, ONS fatality data, NHS admissions, police seizures, CSEW prevalence)
- "Why Choose SmartWhip" — 6 feature cards with left-border accent
- "How to Order" — 4-step process section
- Bottom section: 20 more towns in same country + 9 cross-country towns (SEO internal linking)
- Sidebar: nearby towns, other UK regions, quick info panel
- SEO metadata with canonical URLs per page

### Homepage Town Search
- All 93 UK towns displayed as a searchable card grid
- Filter by country (England, Scotland, Wales, Northern Ireland)
- Autocomplete dropdown — searches both local JSON and postcodes.io UK Places API
- Selecting a town from dropdown navigates directly to that town's page
- Keyboard navigable (arrow keys, enter, escape)
- Towns not in JSON shown with "NEW" badge in dropdown

### Navigation
- Home, Buy, About, Blog, Contact

## Contacts / Checkout
All contact details are centralised in `src/configs/contact.config.ts` and driven by environment variables:
- `NEXT_PUBLIC_WHATSAPP_NUMBER` — WhatsApp number (e.g. `447712345678`)
- `NEXT_PUBLIC_TELEGRAM_USERNAME` — Telegram username
- `NEXT_PUBLIC_WHATSAPP_URL` — optional full WhatsApp URL override
- `NEXT_PUBLIC_TELEGRAM_URL` — optional full Telegram URL override
- Email: `info@smartwhip.org`

## Sitemaps
Generated automatically after `npm run build` by `scripts/generate-sitemaps.js`.
Output files in `public/`:
- `sitemap.xml` — sitemap index (root of all sitemaps)
- `sitemap-root.xml` — static pages (home, order, contact, about, blog)
- `sitemap-england.xml` — England town pages
- `sitemap-scotland.xml` — Scotland town pages
- `sitemap-wales.xml` — Wales town pages
- `sitemap-northern-ireland.xml` — Northern Ireland town pages

## Development
```bash
npm run dev   # starts on port 5000
npm run build # builds Next.js then generates sitemaps
npm run start
```
