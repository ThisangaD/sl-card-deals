import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { destinations, getHotelsForDestination, getOffersForDestination } from "@/lib/data";
import { PlaceholderArt } from "@/components/PlaceholderArt";
import { HotelCard } from "@/components/HotelCard";
import { OfferCard } from "@/components/OfferCard";

export function generateStaticParams() {
  return destinations.map((d) => ({ slug: d.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const d = destinations.find((x) => x.slug === params.slug);
  if (!d) return {};
  return { title: `Best Hotel Card Offers in ${d.name}`, description: `Find the latest hotel promotions available for Sri Lankan bank cards in ${d.name}.` };
}

export default function DestinationDetailPage({ params }: { params: { slug: string } }) {
  const destination = destinations.find((d) => d.slug === params.slug);
  if (!destination) notFound();
  const hotelsHere = getHotelsForDestination(destination.id);
  const offersHere = getOffersForDestination(destination.id).filter((o) => o.status === "ACTIVE" || o.status === "EXPIRING_SOON");
  const bestOffers = [...offersHere].sort((a, b) => b.discountPercent - a.discountPercent).slice(0, 3);

  return (
    <div>
      <div className="relative h-56 w-full sm:h-72">
        <PlaceholderArt tag={destination.heroTag + destination.id} label={destination.name} className="h-full w-full" />
        <div className="absolute inset-0 bg-gradient-to-t from-lagoon-950/75 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-4 pb-6 sm:px-6 lg:px-8">
          <p className="font-mono-data text-xs uppercase tracking-wide text-turmeric-400">{destination.region} Province</p>
          <h1 className="font-display text-3xl font-medium text-paper sm:text-4xl">Best Hotel Card Offers in {destination.name}</h1>
          <p className="mt-1 max-w-lg text-paper/80">Find the latest hotel promotions available for Sri Lankan bank cards in {destination.name}.</p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {bestOffers.length > 0 && (
          <section className="mb-12">
            <h2 className="mb-4 font-display text-2xl font-medium">Best deals in {destination.name}</h2>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {bestOffers.map((o) => <OfferCard key={o.id} offer={o} />)}
            </div>
          </section>
        )}

        <section>
          <h2 className="mb-4 font-display text-2xl font-medium">Hotels in {destination.name}</h2>
          {hotelsHere.length === 0 ? (
            <p className="text-ink-muted">No hotels listed yet for this destination.</p>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {hotelsHere.map((h) => <HotelCard key={h.id} hotel={h} />)}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
