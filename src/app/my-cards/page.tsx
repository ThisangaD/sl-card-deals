"use client";

import { useMemo } from "react";
import { CreditCard, Check } from "lucide-react";
import { banks, getCardsForBank } from "@/lib/data";
import { offersForCards } from "@/lib/filters";
import { useStore } from "@/lib/store";
import { OfferCard } from "@/components/OfferCard";
import { SectionHeading } from "@/components/ui";
import { cn } from "@/lib/utils";

export default function MyCardsPage() {
  const { myCards, toggleMyCard, hydrated } = useStore();
  const matches = useMemo(() => offersForCards(myCards), [myCards]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Your wallet"
        title="My Cards"
        subtitle="Select the cards you own and CardStays will surface only the offers you can actually use."
      />

      <div className="mt-8 grid gap-8 lg:grid-cols-[340px_1fr]">
        <div className="space-y-5">
          {banks.map((bank) => (
            <div key={bank.id} className="rounded-card border border-line bg-white p-4">
              <div className="mb-3 flex items-center gap-2.5">
                <span
                  className="flex h-8 w-8 items-center justify-center rounded-full font-mono-data text-xs font-bold text-white"
                  style={{ backgroundColor: bank.color }}
                >
                  {bank.logoInitials}
                </span>
                <p className="font-semibold">{bank.shortName}</p>
              </div>
              <div className="space-y-1.5">
                {getCardsForBank(bank.id).map((card) => {
                  const active = hydrated && myCards.includes(card.id);
                  return (
                    <button
                      key={card.id}
                      onClick={() => toggleMyCard(card.id)}
                      aria-pressed={active}
                      className={cn(
                        "flex w-full items-center justify-between rounded-lg border px-3 py-2 text-left text-sm transition-colors",
                        active ? "border-lagoon-700 bg-lagoon-100 text-lagoon-900" : "border-line text-ink-muted hover:border-lagoon-700"
                      )}
                    >
                      <span className="flex items-center gap-2">
                        <CreditCard className="h-4 w-4" /> {card.name}
                      </span>
                      {active && <Check className="h-4 w-4" />}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div>
          {myCards.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-card border border-dashed border-line bg-white py-20 text-center">
              <CreditCard className="h-8 w-8 text-ink-muted" />
              <p className="mt-4 font-display text-xl font-medium">No cards selected yet</p>
              <p className="mt-1 max-w-sm text-sm text-ink-muted">
                Tick the cards you own on the left to see offers available for your wallet.
              </p>
            </div>
          ) : (
            <>
              <p className="mb-5 font-display text-lg">
                You have <span className="font-semibold text-lagoon-800">{matches.length}</span> active hotel offer{matches.length === 1 ? "" : "s"} available.
              </p>
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {matches.map((o) => <OfferCard key={o.id} offer={o} />)}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
