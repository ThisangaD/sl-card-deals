import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Star, MapPin } from "lucide-react";
import { hotels, getDestination, getOffersForHotel, getBank, getCard } from "@/lib/data";
import { PlaceholderArt } from "@/components/PlaceholderArt";
import { StatusPill } from "@/components/ui";
import { formatDate } from "@/lib/utils";

export function generateStaticParams() {
  return hotels.map((h) => ({ slug: h.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const hotel = hotels.find((h) => h.slug === params.slug);
  if (!hotel) return {};
  return { title: hotel.name, description: hotel.description };
}

export default function HotelDetailPage({ params }: { params: { slug: string } }) {
  const hotel = hotels.find((h) => h.slug === params.slug);
  if (!hotel) notFound();
  const destination = getDestination(hotel.destinationId);
  const allOffers = getOffersForHotel(hotel.id);
  const active = allOffers.filter((o) => o.status === "ACTIVE" || o.status === "EXPIRING_SOON");
  const upcoming = allOffers.filter((o) => o.status === "PENDING_REVIEW");

  return (
    <div>
      <div className="relative h-56 w-full sm:h-72">
        <PlaceholderArt tag={hotel.imageTag} label={hotel.name} className="h-full w-full" />
        <div className="absolute inset-0 bg-gradient-to-t from-lagoon-950/75 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-4 pb-6 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl font-medium text-paper sm:text-4xl">{hotel.name}</h1>
          <p className="mt-1 flex items-center gap-3 text-paper/80">
            <span className="flex items-center gap-1"><MapPin className="h-4 w-4" /> {destination.name}, Sri Lanka</span>
            <span className="flex items-center gap-1"><Star className="h-4 w-4 fill-turmeric-400 text-turmeric-400" /> {hotel.rating}</span>
            <span>{hotel.category}</span>
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <p className="max-w-3xl text-ink-muted">{hotel.description}</p>

        <h2 className="mb-4 mt-10 font-display text-2xl font-medium">Available Card Offers</h2>
        {active.length === 0 ? (
          <p className="text-ink-muted">No active card offers right now — check back soon.</p>
        ) : (
          <div className="overflow-x-auto rounded-card border border-line bg-white">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-line bg-paper-dim/60 text-xs uppercase tracking-wide text-ink-muted">
                <tr>
                  <th className="px-4 py-3">Bank</th>
                  <th className="px-4 py-3">Card</th>
                  <th className="px-4 py-3">Discount</th>
                  <th className="px-4 py-3">Valid Until</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3"></th>
                </tr>
              </thead>
              <tbody>
                {active.map((o) => {
                  const bank = getBank(o.bankId);
                  return (
                    <tr key={o.id} className="border-b border-line last:border-0 hover:bg-paper-dim/40">
                      <td className="px-4 py-3 font-medium">{bank.shortName}</td>
                      <td className="px-4 py-3 text-ink-muted">{o.cardIds.map((id) => getCard(id).network).filter((v, i, a) => a.indexOf(v) === i).join(", ")}</td>
                      <td className="px-4 py-3 font-mono-data font-semibold text-lagoon-800">{o.discountPercent}%</td>
                      <td className="px-4 py-3 text-ink-muted">{formatDate(o.validUntil)}</td>
                      <td className="px-4 py-3"><StatusPill status={o.status} /></td>
                      <td className="px-4 py-3">
                        <Link href={`/offers/${o.slug}`} className="font-semibold text-lagoon-800 hover:underline">View →</Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {upcoming.length > 0 && (
          <>
            <h2 className="mb-4 mt-10 font-display text-2xl font-medium">Upcoming Offers</h2>
            <ul className="space-y-2">
              {upcoming.map((o) => (
                <li key={o.id} className="flex items-center justify-between rounded-xl border border-line bg-white px-4 py-3 text-sm">
                  <span>{getBank(o.bankId).shortName} — {o.discountPercent}% from {formatDate(o.validFrom)}</span>
                  <Link href={`/offers/${o.slug}`} className="font-semibold text-lagoon-800 hover:underline">View →</Link>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}
