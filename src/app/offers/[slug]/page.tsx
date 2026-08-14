import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowUpRight, MapPin, Calendar, Wallet, CreditCard, CalendarCheck } from "lucide-react";
import { offers, getHotel, getDestination, getBank, getCard, getOffersForHotel } from "@/lib/data";
import { PlaceholderArt } from "@/components/PlaceholderArt";
import { BankBadge, OfferBadge, StatusPill, VerifiedStamp } from "@/components/ui";
import { SaveCompareRow, ShareRow, ReportOffer } from "@/components/OfferActions";
import { TrackView } from "@/components/TrackView";
import { OfferCard } from "@/components/OfferCard";
import { formatDate, formatLKR } from "@/lib/utils";

export function generateStaticParams() {
  return offers.map((o) => ({ slug: o.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const offer = offers.find((o) => o.slug === params.slug);
  if (!offer) return {};
  const hotel = getHotel(offer.hotelId);
  const bank = getBank(offer.bankId);
  return {
    title: `${offer.discountPercent}% off ${hotel.name} — ${bank.shortName} Cards`,
    description: offer.shortDescription,
    openGraph: {
      title: `${offer.discountPercent}% off ${hotel.name}`,
      description: offer.shortDescription,
    },
  };
}

export default function OfferDetailPage({ params }: { params: { slug: string } }) {
  const offer = offers.find((o) => o.slug === params.slug);
  if (!offer) notFound();

  const hotel = getHotel(offer.hotelId);
  const destination = getDestination(hotel.destinationId);
  const relatedForHotel = getOffersForHotel(hotel.id).filter((o) => o.id !== offer.id);

  return (
    <div>
      <TrackView id={offer.id} />

      {/* Hero */}
      <section className="relative border-b border-line">
        <div className="relative h-64 w-full sm:h-80">
          <PlaceholderArt tag={hotel.imageTag} label={hotel.name} className="h-full w-full" />
          <div className="absolute inset-0 bg-gradient-to-t from-lagoon-950/80 via-lagoon-950/20 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-4 pb-6 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-turmeric-500 px-3 py-1 font-mono-data text-sm font-bold text-lagoon-950">
                {offer.discountPercent}% OFF
              </span>
              <StatusPill status={offer.status} />
              {offer.badges.map((b) => <OfferBadge key={b} label={b} />)}
            </div>
            <h1 className="mt-3 font-display text-3xl font-medium text-paper sm:text-4xl">{hotel.name}</h1>
            <p className="mt-1 flex items-center gap-1.5 text-paper/80">
              <MapPin className="h-4 w-4" /> {destination.name}, Sri Lanka
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_360px] lg:px-8">
        <div className="min-w-0 space-y-10">
          {/* Summary */}
          <section>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-xl font-medium">Offer Summary</h2>
              <BankBadge bankId={offer.bankId} size="md" />
            </div>
            <p className="text-ink-muted">{offer.title} — {offer.shortDescription}</p>
            <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-5 rounded-card border border-line bg-white p-5 sm:grid-cols-3">
              <Field icon={Calendar} label="Valid from">{formatDate(offer.validFrom)}</Field>
              <Field icon={Calendar} label="Valid until">{formatDate(offer.validUntil)}</Field>
              <Field icon={CalendarCheck} label="Applicable days">{offer.applicableDays}</Field>
              <Field icon={Wallet} label="Minimum spend">{offer.minimumSpend ? formatLKR(offer.minimumSpend) : "None"}</Field>
              <Field icon={Wallet} label="Maximum discount">{offer.maximumDiscount ? formatLKR(offer.maximumDiscount) : "Uncapped"}</Field>
              <Field icon={CreditCard} label="Offer type">{offer.offerType}</Field>
            </dl>
            <div className="mt-4">
              <p className="mb-2 text-sm font-semibold text-ink">Eligible cards</p>
              <div className="flex flex-wrap gap-2">
                {offer.cardIds.map((id) => {
                  const card = getCard(id);
                  return (
                    <span key={id} className="rounded-full border border-line bg-white px-3 py-1.5 text-xs font-medium text-ink-muted">
                      {card.name}
                    </span>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Redeem */}
          <section>
            <h2 className="mb-4 font-display text-xl font-medium">How to Redeem</h2>
            <ol className="space-y-3">
              {offer.redemptionSteps.map((step, i) => (
                <li key={i} className="flex gap-3 rounded-xl border border-line bg-white p-4">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-lagoon-800 font-mono-data text-xs font-semibold text-white">
                    {i + 1}
                  </span>
                  <span className="text-sm text-ink-muted">{step}</span>
                </li>
              ))}
            </ol>
            <p className="mt-2 text-xs text-ink-muted">
              Booking: {offer.bookingRequirement} · Payment: {offer.paymentRequirement}
            </p>
          </section>

          {/* Terms */}
          <section>
            <h2 className="mb-4 font-display text-xl font-medium">Terms &amp; Conditions</h2>
            <ul className="list-disc space-y-1.5 pl-5 text-sm text-ink-muted">
              {offer.terms.map((t, i) => <li key={i}>{t}</li>)}
            </ul>
          </section>

          {/* Source */}
          <section className="rounded-card border border-line bg-lagoon-50 p-5">
            <h2 className="mb-1 font-display text-lg font-medium">Original Source</h2>
            <p className="text-sm text-ink-muted">Source: {offer.source.name}</p>
            <div className="mt-3 flex flex-wrap items-center gap-4">
              <a
                href={offer.source.url}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="inline-flex items-center gap-1.5 rounded-full bg-lagoon-800 px-4 py-2 text-sm font-semibold text-white hover:bg-lagoon-700"
              >
                View Original Offer <ArrowUpRight className="h-4 w-4" />
              </a>
              <VerifiedStamp verifiedAt={offer.source.verifiedAt} />
            </div>
          </section>

          <ReportOffer />
        </div>

        {/* Sticky action rail */}
        <aside className="space-y-5">
          <div className="sticky top-24 space-y-5 rounded-card border border-line bg-white p-5">
            <SaveCompareRow offerId={offer.id} />
            <div className="border-t border-line pt-4">
              <p className="mb-2 text-sm font-semibold">Share this deal</p>
              <ShareRow title={`${offer.discountPercent}% off ${hotel.name}`} />
            </div>
            <div className="border-t border-line pt-4 text-sm text-ink-muted">
              <Link href={`/hotels/${hotel.slug}`} className="font-semibold text-lagoon-800 hover:underline">
                See all offers at {hotel.name} →
              </Link>
            </div>
          </div>
        </aside>
      </div>

      {relatedForHotel.length > 0 && (
        <section className="border-t border-line bg-paper-dim/60 py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="mb-6 font-display text-2xl font-medium">Other card offers at {hotel.name}</h2>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {relatedForHotel.map((o) => <OfferCard key={o.id} offer={o} />)}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

function Field({ icon: Icon, label, children }: { icon: React.ComponentType<{ className?: string }>; label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-2.5">
      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-lagoon-700" />
      <div>
        <p className="text-xs text-ink-muted">{label}</p>
        <p className="text-sm font-semibold text-ink">{children}</p>
      </div>
    </div>
  );
}
