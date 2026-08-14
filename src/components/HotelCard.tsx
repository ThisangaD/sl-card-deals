"use client";

import Link from "next/link";
import { Star, Bookmark } from "lucide-react";
import type { Hotel } from "@/lib/types";
import { getDestination, getOffersForHotel } from "@/lib/data";
import { PlaceholderArt } from "./PlaceholderArt";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export function HotelCard({ hotel }: { hotel: Hotel }) {
  const destination = getDestination(hotel.destinationId);
  const activeOffers = getOffersForHotel(hotel.id).filter((o) => o.status === "ACTIVE" || o.status === "EXPIRING_SOON");
  const best = activeOffers.sort((a, b) => b.discountPercent - a.discountPercent)[0];
  const { savedHotels, toggleSavedHotel, hydrated } = useStore();
  const saved = hydrated && savedHotels.includes(hotel.id);

  return (
    <div className="group relative overflow-hidden rounded-card border border-line bg-white transition-shadow hover:shadow-lg hover:shadow-lagoon-900/5">
      <Link href={`/hotels/${hotel.slug}`}>
        <div className="relative h-40 w-full">
          <PlaceholderArt tag={hotel.imageTag} label={hotel.name} className="h-full w-full" />
          {best && (
            <div className="absolute left-3 top-3 rounded-full bg-lagoon-950/85 px-3 py-1 font-mono-data text-sm font-semibold text-turmeric-400 backdrop-blur">
              Up to {best.discountPercent}% off
            </div>
          )}
        </div>
      </Link>
      <div className="p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold uppercase tracking-wide text-lagoon-700">{hotel.category}</span>
          <span className="flex items-center gap-1 text-xs font-semibold text-ink">
            <Star className="h-3.5 w-3.5 fill-turmeric-500 text-turmeric-500" /> {hotel.rating}
          </span>
        </div>
        <Link href={`/hotels/${hotel.slug}`}>
          <h3 className="mt-1 font-display text-lg font-medium text-ink group-hover:text-lagoon-800">{hotel.name}</h3>
        </Link>
        <p className="text-sm text-ink-muted">{destination.name}</p>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-xs text-ink-muted">{activeOffers.length} card offer{activeOffers.length === 1 ? "" : "s"}</span>
          <button
            onClick={() => toggleSavedHotel(hotel.id)}
            aria-label={saved ? "Remove from saved" : "Save hotel"}
            aria-pressed={saved}
            className={cn(
              "flex h-8 w-8 items-center justify-center rounded-full border transition-colors",
              saved ? "border-turmeric-600 bg-turmeric-100 text-turmeric-600" : "border-line text-ink-muted hover:border-turmeric-600 hover:text-turmeric-600"
            )}
          >
            <Bookmark className={cn("h-4 w-4", saved && "fill-current")} />
          </button>
        </div>
      </div>
    </div>
  );
}
