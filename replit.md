# Smartwhip UK — Next.js Website

A Next.js 15 e-commerce-style website for Smartwhip UK, a brand selling N₂O gas canisters across UK towns and cities.

## Stack

- **Framework**: Next.js 15 (App Router)
- **UI**: MUI (Material UI) v7 + Emotion
- **Language**: TypeScript
- **Animation**: Framer Motion
- **Styling**: MUI theming + CSS modules

## Running the app

```bash
npx next dev -p 5000
```

The app runs on port 5000 and is configured as the "Start application" workflow.

## Project structure

```
src/
  app/                    # Next.js App Router pages
    page.tsx              # Home page (town grid + search)
    about/                # About page
    contact/              # Contact page
    blog/                 # Blog listing + [slug] pages
    buy/[country]/[slug]/ # Town-based SEO pages
    order/                # Order page
  components/             # Shared UI (AppBar, Footer, core)
  content/towns/          # JSON data: england, scotland, wales, northern-ireland
  lib/                    # Utility functions (towns, wikipedia, uk-places)
  configs/                # App, theme, contact config
  hooks/                  # Custom hooks
  types/                  # TypeScript type definitions
  plugins/@mui/           # MUI theme configuration
public/
  images/                 # Product and decorative images
  icons/                  # Feature icons
```

## Key features

- **Town pages**: `/buy/[country]/[slug]` — statically generated for every UK town
- **Checkout**: WhatsApp and Telegram order links (no cart system); links fetched live from Linkmanager API
- **SEO**: Canonical tags, location-specific metadata, internal linking
- **Wikipedia integration**: `src/lib/wikipedia.ts` fetches town content for SEO
- **Search**: Town search on the homepage (`src/app/api/search-towns/route.ts`)

## Environment variables

| Variable | Required | Description |
|---|---|---|
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | No | Fallback WhatsApp number (default `447700000000`) |
| `NEXT_PUBLIC_TELEGRAM_USERNAME` | No | Fallback Telegram username (default `smartwhipuk`) |
| `NEXT_PUBLIC_WHATSAPP_URL` | No | Fallback WhatsApp base URL |
| `NEXT_PUBLIC_TELEGRAM_URL` | No | Fallback Telegram base URL |
| `LINKMANAGER_BASE_URL` | No | Base URL of the Linkmanager instance (e.g. `https://links.example.com`) |
| `LINKMANAGER_SLUG` | No | Website slug registered in Linkmanager |

When `LINKMANAGER_BASE_URL` and `LINKMANAGER_SLUG` are set, checkout links (WhatsApp and Telegram URLs) are fetched from `GET {LINKMANAGER_BASE_URL}/api/public/websites/{LINKMANAGER_SLUG}/links` with a 60-second revalidation window. The `NEXT_PUBLIC_WHATSAPP_*` / `NEXT_PUBLIC_TELEGRAM_*` values act as fallbacks if the API is unreachable.

## Data

Town lists are in `src/content/towns/`:
- `england.json`
- `scotland.json`
- `wales.json`
- `northern-ireland.json`

Slug format: `smartwhip-{town-name}`

## User preferences

- Keep the existing Next.js App Router structure
- Minimal UI, conversion-focused
