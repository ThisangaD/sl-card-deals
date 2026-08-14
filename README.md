# CardStays — Sri Lankan Hotel Card Offers, Compared

Compare hotel and travel offers from Sri Lankan banks in one place. Instead of
checking eight bank websites, check one — filter by bank, card, destination,
and discount, save the deals you like, and see instantly which offers your
own cards unlock.

> **What this build is:** a complete, working Next.js application with real
> filtering, search, favorites, My Cards matching, compare, deal alerts, and
> an admin panel — running on realistic seed data. It is architected so a
> real Postgres database, authentication provider, and bank ingestion
> adapters can be dropped in without restructuring the app. See
> [**Going from demo to production**](#going-from-demo-to-production) below
> for exactly what that involves — a real Postgres + Prisma + Auth.js +
> scraping-adapter stack needs live infrastructure this environment can't
> run, so it's documented rather than faked.

---

## Features

- **Offer Explorer** (`/offers`) — filter by bank, card network, discount,
  destination, hotel, category, offer type, validity, and conditions
  (weekday/weekend, minimum spend). Sort by best deal, discount, ending
  soon, newest, or popularity.
- **Offer detail pages** — full terms, redemption steps, source attribution,
  and a "last verified" trust stamp.
- **Hotels & Destinations** — every hotel's available card offers in one
  comparison table; destination landing pages for SEO.
- **Banks** — per-bank offer listings.
- **My Cards** — pick the cards you own, see only offers you can use.
- **Compare** — put up to 3 offers side by side, best one highlighted.
- **Saved** — bookmark offers and hotels; recently-viewed tracking.
- **Deal Alerts** — set destination/bank/discount criteria (demo: stored
  locally; production sends email via a background job).
- **Search** — hotels, banks, and discounts from one search bar.
- **Admin panel** (`/admin`) — dashboard, offer approval workflow, and
  scaffolded routes for hotels/banks/cards/sources/reviews/reports/users.
- **Auto-updating offer status** — Active / Expiring Soon / Expired /
  Starting Soon are computed from the current date every time the app
  loads, not hardcoded.
- Fully responsive, mobile bottom nav, share to WhatsApp/Facebook/native
  share, SEO metadata + sitemap + robots.txt.

## Tech Stack

- **Next.js 16** (App Router, TypeScript, Turbopack build)
- **React 19**
- **Tailwind CSS v4** — custom design system (see `src/app/globals.css`)
- **lucide-react** — icons
- Self-hosted fonts via `@fontsource` (Fraunces + Inter + IBM Plex Mono) —
  no external font requests at runtime
- Client-side persistence via `localStorage` (see `src/lib/store.tsx`) for
  favorites, My Cards, compare, alerts — swap for a real backend as described
  below

No database is required to run this build — offers, hotels, banks, and
destinations live in `src/lib/data.ts` as clearly-marked demo seed data,
mirroring the shape a Prisma/Postgres schema would use.

## Prerequisites

- Node.js 20+
- npm 10+

## Installation

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

## Environment Setup

```bash
cp .env.example .env.local
```

Nothing in `.env.local` is required for the demo build to run — it's there
so the project is ready to connect to real infrastructure (see below).

## Scripts

```bash
npm run dev        # start the dev server
npm run build      # production build (static-generates every offer/hotel/destination/bank page)
npm run start      # run the production build
npm run lint       # ESLint
```

## Admin Access

Visit `/admin` directly — there's no login gate in this demo build (a
banner on every admin page makes that explicit). In production, wrap
`/admin/*` in an Auth.js middleware check for `role === "admin"`.

## Project Structure

```
src/
  app/                 # routes (App Router)
    admin/             # admin dashboard + sub-pages
    offers/ hotels/ destinations/ banks/   # public listing + detail pages
    my-cards/ saved/ compare/ alerts/ search/ profile/ login/
    sitemap.ts robots.ts  error.tsx not-found.tsx
  components/          # shared UI (OfferCard, FilterSidebar, NavBar, ...)
  lib/
    types.ts           # domain types — mirrors a future Prisma schema
    data.ts             # seed data + lookup helpers
    filters.ts           # filtering/sorting/search logic
    store.tsx            # client state (favorites, My Cards, compare, alerts)
    utils.ts
  ingestion/            # scaffolding + docs for the bank ingestion pipeline
```

## Going from demo to production

This build intentionally keeps the same shape the full spec describes, so
each of these is an additive step, not a rewrite:

1. **Database** — add Prisma, model `Bank`, `Card`, `Hotel`, `Destination`,
   `Offer`, `User`, `Favorite`, `DealAlert`, etc. matching `src/lib/types.ts`.
   Replace the functions in `src/lib/data.ts` with Prisma queries — the rest
   of the app (components, filters) doesn't need to change since it already
   consumes those functions.
2. **Auth** — add Auth.js with the Google provider and email magic links.
   Move `localStorage` state in `src/lib/store.tsx` into `User`-linked
   database rows once a session exists; keep localStorage as an anonymous
   fallback for guests.
3. **Ingestion** — implement per-bank adapters under
   `src/ingestion/banks/<bank>/` following `src/ingestion/README.md`.
   Never auto-publish scraped or AI-extracted offers — route them to
   `/admin/reviews` for approval, exactly as scaffolded.
4. **Search at scale** — swap the in-memory filter in `src/lib/filters.ts`
   for Postgres full-text search, then Meilisearch/Typesense if needed.
5. **Notifications** — implement `/api/alerts` to actually send email
   (Resend, SES, etc.) when a new offer matches a saved `DealAlert`.
6. **Caching** — add Upstash/Redis in front of the offer-listing queries.

## Adding a Bank

See `src/ingestion/README.md` for the ingestion adapter pattern. For the
demo data layer, add an entry to `banks` and `cards` in `src/lib/data.ts`.

## Adding an Offer

Demo data: add an entry to the `raw` array in `src/lib/data.ts` (relative
day offsets so status computes automatically). Production: via
`/admin/offers` → create, or an ingestion adapter → `/admin/reviews` →
approve.

## Testing

Not included in this build to keep scope focused on a working product
surface. Recommended next addition: Vitest for `src/lib/filters.ts` (pure
functions, easy to unit test) and Playwright for the My Cards → Offers →
Compare flow.

## Deployment

See the deployment walkthrough shared alongside this project (Vercel +
GitHub, free tier, custom domain optional).

## Troubleshooting

- **`npm run build` fails on fonts** — make sure `npm install` completed;
  fonts are bundled via `@fontsource`, not fetched from Google at build time.
- **Styles look unstyled after a fresh clone** — delete `.next` and
  re-run `npm run dev`.
- **`/admin` shows demo data only** — expected; see "Going from demo to
  production" above.
