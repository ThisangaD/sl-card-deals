"use client";

import Link from "next/link";
import { Bookmark, Scale } from "lucide-react";
import type { Offer } from "@/lib/types";
import { cn, daysUntil, formatDate } from "@/lib/utils";
import { PlaceholderArt } from "./PlaceholderArt";
import { BankBadge, OfferBadge } from "./ui";
import { useStore } from "@/lib/store";

type HotelProps = {
  id: string;
  name: string;
  slug: string;
  imageTag: string;
  category: string;
  destinationId: string;
  rating?: number;
  description?: string;
};

type DestinationProps = {
  id: string;
  name: string;
  slug: string;
};

export function OfferCard({
  offer,
  hotel,
  destination,
  className,
}: {
  offer: Offer;
  hotel?: HotelProps;
  destination?: DestinationProps;
  className?: string;
}) {
  const { savedOffers, toggleSavedOffer, compareOffers, toggleCompare, hydrated } = useStore();
  const saved = hydrated && savedOffers.includes(offer.id);
  const inCompare = hydrated && compareOffers.includes(offer.id);
  const left = daysUntil(offer.validUntil);

  // Fallback values when hotel/destination not passed
  const hotelName = hotel?.name ?? offer.hotelId;
  const hotelImageTag = hotel?.imageTag ?? offer.hotelId;
  const hotelSlug = hotel?.slug ?? offer.hotelId;
  const destinationName = destination?.name ?? "";

  return (
    <div
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-card border border-line bg-white transition-shadow hover:shadow-lg hover:shadow-lagoon-900/5",
        className
      )}
    >
      <Link href={`/offers/${offer.slug}`} className="block">
        <div className="relative h-40 w-full">
          <PlaceholderArt tag={hotelImageTag} label={hotelName} className="h-full w-full" />
          <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-lagoon-950/85 px-3 py-1 font-mono-data text-sm font-semibold text-turmeric-400 backdrop-blur">
            {offer.discountPercent}% OFF
          </div>
          {Array.isArray(offer.badges) && offer.badges[0] && (
            <div className="absolute right-3 top-3">
              <OfferBadge label={offer.badges[0]} />
            </div>
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col gap-2.5 p-4">
        <div className="flex items-center justify-between gap-2">
          <BankBadge bankId={offer.bankId} />
          <span className="font-mono-data text-[11px] text-ink-muted">
            {left > 0 ? `${left}d left` : "Ended"}
          </span>
        </div>

        <Link href={`/offers/${offer.slug}`}>
          <h3 className="font-display text-lg font-medium leading-tight text-ink group-hover:text-lagoon-800">
            {hotelName}
          </h3>
        </Link>
        <p className="text-sm text-ink-muted">
          {destinationName && `${destinationName} · `}{offer.offerType}
        </p>
        <p className="line-clamp-2 text-sm text-ink-muted">{offer.shortDescription}</p>

        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="text-xs text-ink-muted">Valid until {formatDate(offer.validUntil)}</span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              aria-label={inCompare ? "Remove from compare" : "Add to compare"}
              aria-pressed={inCompare}
              onClick={() => toggleCompare(offer.id)}
              className={cn(
                "flex h-8 w-8 items-center justify-center rounded-full border transition-colors",
                inCompare ? "border-lagoon-700 bg-lagoon-100 text-lagoon-800" : "border-line text-ink-muted hover:border-lagoon-700 hover:text-lagoon-800"
              )}
            >
              <Scale className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label={saved ? "Remove from saved" : "Save offer"}
              aria-pressed={saved}
              onClick={() => toggleSavedOffer(offer.id)}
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
    </div>
  );
}
