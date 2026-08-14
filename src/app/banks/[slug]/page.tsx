import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { banks, getOffersForBank, getCardsForBank } from "@/lib/data";
import { OfferCard } from "@/components/OfferCard";

export function generateStaticParams() {
  return banks.map((b) => ({ slug: b.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const bank = banks.find((b) => b.slug === params.slug);
  if (!bank) return {};
  return { title: `${bank.name} Hotel Card Offers`, description: `All hotel offers available for ${bank.name} credit and debit cards.` };
}

export default function BankDetailPage({ params }: { params: { slug: string } }) {
  const bank = banks.find((b) => b.slug === params.slug);
  if (!bank) notFound();
  const cards = getCardsForBank(bank.id);
  const offersHere = getOffersForBank(bank.id).filter((o) => o.status === "ACTIVE" || o.status === "EXPIRING_SOON");

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex items-center gap-4">
        <span
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full font-mono-data text-base font-bold text-white"
          style={{ backgroundColor: bank.color }}
        >
          {bank.logoInitials}
        </span>
        <div>
          <h1 className="font-display text-3xl font-medium">{bank.name}</h1>
          <p className="text-sm text-ink-muted">{offersHere.length} active hotel offers</p>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {cards.map((c) => (
          <span key={c.id} className="rounded-full border border-line bg-white px-3 py-1.5 text-xs font-medium text-ink-muted">
            {c.name}
          </span>
        ))}
      </div>

      <h2 className="mb-4 mt-10 font-display text-2xl font-medium">Active offers</h2>
      {offersHere.length === 0 ? (
        <p className="text-ink-muted">No active offers from this bank right now.</p>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {offersHere.map((o) => <OfferCard key={o.id} offer={o} />)}
        </div>
      )}
    </div>
  );
}
