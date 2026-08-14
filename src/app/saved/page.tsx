"use client";

import { Bookmark } from "lucide-react";
import { offers, hotels } from "@/lib/data";
import { useStore } from "@/lib/store";
import { OfferCard } from "@/components/OfferCard";
import { HotelCard } from "@/components/HotelCard";
import { SectionHeading } from "@/components/ui";

export default function SavedPage() {
  const { savedOffers, savedHotels, recentlyViewed, hydrated } = useStore();

  const savedOfferItems = offers.filter((o) => savedOffers.includes(o.id));
  const savedHotelItems = hotels.filter((h) => savedHotels.includes(h.id));
  const recentItems = offers.filter((o) => recentlyViewed.includes(o.id));

  if (!hydrated) return null;

  const empty = savedOfferItems.length === 0 && savedHotelItems.length === 0;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeading eyebrow="Your list" title="Saved" subtitle="Offers and hotels you've bookmarked, stored on this device." />

      {empty ? (
        <div className="mt-10 flex flex-col items-center justify-center rounded-card border border-dashed border-line bg-white py-20 text-center">
          <Bookmark className="h-8 w-8 text-ink-muted" />
          <p className="mt-4 font-display text-xl font-medium">Nothing saved yet</p>
          <p className="mt-1 max-w-sm text-sm text-ink-muted">Tap the bookmark icon on any offer or hotel to save it here.</p>
        </div>
      ) : (
        <>
          {savedOfferItems.length > 0 && (
            <section className="mt-10">
              <h2 className="mb-4 font-display text-2xl font-medium">Saved offers</h2>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {savedOfferItems.map((o) => <OfferCard key={o.id} offer={o} />)}
              </div>
            </section>
          )}
          {savedHotelItems.length > 0 && (
            <section className="mt-10">
              <h2 className="mb-4 font-display text-2xl font-medium">Saved hotels</h2>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {savedHotelItems.map((h) => <HotelCard key={h.id} hotel={h} />)}
              </div>
            </section>
          )}
        </>
      )}

      {recentItems.length > 0 && (
        <section className="mt-14 border-t border-line pt-10">
          <h2 className="mb-4 font-display text-2xl font-medium">Recently viewed</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {recentItems.slice(0, 6).map((o) => <OfferCard key={o.id} offer={o} />)}
          </div>
        </section>
      )}
    </div>
  );
}
