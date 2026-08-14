# Offer Ingestion Architecture (extension point)

This folder is scaffolding for the ingestion pipeline described in the main
README. It is **not wired up** in the demo build — offers currently come
from `src/lib/data.ts`. This is where real ingestion adapters would live.

```
Source → Fetcher → Raw Content → Parser → Normalizer → Validation
       → Duplicate Detection → Admin Review → Published Offer
```

Each bank gets its own adapter folder:

```
src/ingestion/banks/
  hnb/
    fetch.ts       // pulls raw promotional content (API, feed, or permitted import)
    parse.ts       // turns raw content into a PartialOffer draft
    index.ts       // exports a BankAdapter implementing the shared interface
  sampath/
    ...
```

## Adding a new bank

1. Create `src/ingestion/banks/<bank-slug>/`.
2. Implement `fetch()` — respecting robots.txt, the bank's Terms of Service,
   rate limits, and never bypassing authentication or CAPTCHAs. If no public
   API or feed exists, this is where a CSV import or manual admin entry
   adapter goes instead.
3. Implement `parse()` — map raw content to the `Offer` shape in
   `src/lib/types.ts`. Use `AI extraction` here only as an optional aid;
   always validate the output with Zod and never auto-publish it.
4. Run it through duplicate detection (match on bank + hotel + discount +
   validity window + source) before it reaches `/admin/reviews`.
5. Register the adapter in `src/ingestion/banks/index.ts` (create this file
   once you add your first real adapter) so scheduled jobs can find it.

## Example interface

```ts
export interface BankAdapter {
  bankId: string;
  fetch(): Promise<RawOfferContent[]>;
  parse(raw: RawOfferContent): Promise<PartialOffer>;
}
```

Wire scheduled runs with a cron-triggered API route (`/api/admin/ingestion/run`)
or a platform scheduler (e.g. Vercel Cron, a queue worker) once deployed.
