"use client";

import { useSearchParams } from "next/navigation";
import { SearchX } from "lucide-react";
import { searchAll } from "@/lib/filters";
import { OfferCard } from "@/components/OfferCard";

export function SearchResults() {
  const params = useSearchParams();
  const q = params.get("q") ?? "";
  const { offers } = searchAll(q);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="font-display text-3xl font-medium">
        {q ? <>Results for &ldquo;{q}&rdquo;</> : "Search"}
      </h1>
      <p className="mt-1 text-sm text-ink-muted">{offers.length} offer{offers.length === 1 ? "" : "s"} found</p>

      {offers.length === 0 ? (
        <div className="mt-10 flex flex-col items-center justify-center rounded-card border border-dashed border-line bg-white py-20 text-center">
          <SearchX className="h-8 w-8 text-ink-muted" />
          <p className="mt-4 font-display text-xl font-medium">No results</p>
          <p className="mt-1 max-w-sm text-sm text-ink-muted">Try a hotel name, a bank, a destination, or a discount like &ldquo;30%&rdquo;.</p>
        </div>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {offers.map((o) => <OfferCard key={o.id} offer={o} />)}
        </div>
      )}
    </div>
  );
}
