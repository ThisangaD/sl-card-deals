"use client";

import Link from "next/link";
import { Scale, X, Trophy } from "lucide-react";
import { offers, getHotel, getBank } from "@/lib/data";
import { useStore } from "@/lib/store";
import { dealScore } from "@/lib/filters";
import { formatDate, formatLKR } from "@/lib/utils";

export default function ComparePage() {
  const { compareOffers, toggleCompare, clearCompare, hydrated } = useStore();
  if (!hydrated) return null;

  const items = offers.filter((o) => compareOffers.includes(o.id));
  const bestId = items.length > 1 ? [...items].sort((a, b) => dealScore(b) - dealScore(a))[0].id : null;

  const rows: { label: string; render: (o: (typeof items)[number]) => React.ReactNode }[] = [
    { label: "Hotel", render: (o) => getHotel(o.hotelId).name },
    { label: "Bank", render: (o) => getBank(o.bankId).shortName },
    { label: "Discount", render: (o) => `${o.discountPercent}%` },
    { label: "Minimum spend", render: (o) => (o.minimumSpend ? formatLKR(o.minimumSpend) : "None") },
    { label: "Maximum discount", render: (o) => (o.maximumDiscount ? formatLKR(o.maximumDiscount) : "Uncapped") },
    { label: "Valid until", render: (o) => formatDate(o.validUntil) },
    { label: "Applicable days", render: (o) => o.applicableDays },
    { label: "Booking requirement", render: (o) => o.bookingRequirement },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-medium">Compare offers</h1>
          <p className="mt-1 text-sm text-ink-muted">Select up to 3 offers from any listing using the compare icon.</p>
        </div>
        {items.length > 0 && (
          <button onClick={clearCompare} className="text-sm font-semibold text-clay-600 hover:underline">Clear all</button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-card border border-dashed border-line bg-white py-20 text-center">
          <Scale className="h-8 w-8 text-ink-muted" />
          <p className="mt-4 font-display text-xl font-medium">Nothing to compare yet</p>
          <Link href="/offers" className="mt-5 rounded-full bg-lagoon-800 px-5 py-2.5 text-sm font-semibold text-white hover:bg-lagoon-700">
            Browse offers
          </Link>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-card border border-line bg-white">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead>
              <tr className="border-b border-line">
                <th className="w-40 px-4 py-3 text-xs uppercase tracking-wide text-ink-muted"></th>
                {items.map((o) => (
                  <th key={o.id} className="px-4 py-3">
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-display text-base font-medium">{getHotel(o.hotelId).name}</span>
                      <button onClick={() => toggleCompare(o.id)} aria-label="Remove from compare" className="text-ink-muted hover:text-clay-600">
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                    {bestId === o.id && (
                      <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-turmeric-100 px-2 py-0.5 text-[11px] font-semibold text-turmeric-600">
                        <Trophy className="h-3 w-3" /> Best Deal
                      </span>
                    )}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.label} className="border-b border-line last:border-0">
                  <td className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-ink-muted">{row.label}</td>
                  {items.map((o) => (
                    <td key={o.id} className="px-4 py-3 text-ink">{row.render(o)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
