"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { SlidersHorizontal, X, Frown } from "lucide-react";
import { FilterSidebar } from "@/components/FilterSidebar";
import { OfferCard } from "@/components/OfferCard";
import { defaultFilters, applyFilters, type SortKey, type OfferFilters } from "@/lib/filters";
import { cn } from "@/lib/utils";

const sortOptions: { value: SortKey; label: string }[] = [
  { value: "best", label: "Best deals" },
  { value: "discount", label: "Highest discount" },
  { value: "ending-soon", label: "Ending soon" },
  { value: "newest", label: "Newest" },
  { value: "popular", label: "Most popular" },
];

export function OffersExplorer() {
  const params = useSearchParams();
  const [filters, setFilters] = useState<OfferFilters>(() => {
    const destination = params.get("destination");
    const bank = params.get("bank");
    return {
      ...defaultFilters,
      destination: destination || defaultFilters.destination,
      banks: bank ? [bank] : defaultFilters.banks,
    };
  });
  const [sort, setSort] = useState<SortKey>((params.get("sort") as SortKey) || "best");
  const [mobileOpen, setMobileOpen] = useState(false);

  const results = useMemo(() => applyFilters(filters, sort), [filters, sort]);
  const activeCount =
    filters.banks.length +
    filters.networks.length +
    filters.categories.length +
    filters.offerTypes.length +
    (filters.minDiscount ? 1 : 0) +
    (filters.destination ? 1 : 0) +
    (filters.hotel ? 1 : 0) +
    (filters.validity !== "all" ? 1 : 0) +
    (filters.weekdayOnly ? 1 : 0) +
    (filters.weekendOnly ? 1 : 0) +
    (filters.noMinSpend ? 1 : 0);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-medium text-ink sm:text-4xl">Explore offers</h1>
          <p className="mt-1 text-sm text-ink-muted">{results.length} live offers match your filters</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setMobileOpen(true)}
            className="flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-sm font-medium lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4" />
            Filters {activeCount > 0 && `(${activeCount})`}
          </button>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="rounded-full border border-line bg-white px-4 py-2 text-sm font-medium"
          >
            {sortOptions.map((o) => (
              <option key={o.value} value={o.value}>Sort: {o.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
        <aside className="hidden lg:block">
          <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto rounded-card border border-line bg-white p-5">
            <FilterSidebar filters={filters} onChange={setFilters} />
          </div>
        </aside>

        <div>
          {results.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-card border border-dashed border-line bg-white py-20 text-center">
              <Frown className="h-8 w-8 text-ink-muted" />
              <p className="mt-4 font-display text-xl font-medium">No offers found</p>
              <p className="mt-1 max-w-sm text-sm text-ink-muted">
                Try reducing your filters or searching another destination.
              </p>
              <button
                onClick={() => setFilters(defaultFilters)}
                className="mt-5 rounded-full bg-lagoon-800 px-5 py-2.5 text-sm font-semibold text-white hover:bg-lagoon-700"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {results.map((offer) => (
                <OfferCard key={offer.id} offer={offer} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile filter drawer */}
      <div
        className={cn(
          "fixed inset-0 z-50 lg:hidden",
          mobileOpen ? "pointer-events-auto" : "pointer-events-none"
        )}
      >
        <div
          className={cn(
            "absolute inset-0 bg-lagoon-950/40 transition-opacity",
            mobileOpen ? "opacity-100" : "opacity-0"
          )}
          onClick={() => setMobileOpen(false)}
        />
        <div
          className={cn(
            "absolute inset-y-0 right-0 flex w-[86%] max-w-sm flex-col bg-paper p-5 shadow-2xl transition-transform",
            mobileOpen ? "translate-x-0" : "translate-x-full"
          )}
        >
          <div className="mb-2 flex items-center justify-between">
            <span className="font-display text-lg font-medium">Filters</span>
            <button onClick={() => setMobileOpen(false)} aria-label="Close filters">
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto">
            <FilterSidebar filters={filters} onChange={setFilters} />
          </div>
          <button
            onClick={() => setMobileOpen(false)}
            className="mt-4 rounded-full bg-lagoon-800 py-3 text-sm font-semibold text-white"
          >
            Show {results.length} offers
          </button>
        </div>
      </div>
    </div>
  );
}
