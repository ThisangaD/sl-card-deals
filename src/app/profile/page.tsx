"use client";

import Link from "next/link";
import { User, Bookmark, CreditCard, BellRing } from "lucide-react";
import { useStore } from "@/lib/store";
import { SectionHeading } from "@/components/ui";

export default function ProfilePage() {
  const { savedOffers, savedHotels, myCards, alerts, hydrated } = useStore();

  const stats = [
    { label: "Saved offers", value: savedOffers.length, icon: Bookmark, href: "/saved" },
    { label: "Saved hotels", value: savedHotels.length, icon: Bookmark, href: "/saved" },
    { label: "Cards on file", value: myCards.length, icon: CreditCard, href: "/my-cards" },
    { label: "Active alerts", value: alerts.length, icon: BellRing, href: "/alerts" },
  ];

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-lagoon-100 text-lagoon-800">
          <User className="h-6 w-6" />
        </div>
        <div>
          <h1 className="font-display text-2xl font-medium">Guest</h1>
          <p className="text-sm text-ink-muted">
            <Link href="/login" className="font-semibold text-lagoon-800 hover:underline">Sign in</Link> to sync this across devices.
          </p>
        </div>
      </div>

      <SectionHeading title="Your activity" className="mt-10" />
      <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {stats.map((s) => (
          <Link key={s.label} href={s.href} className="rounded-card border border-line bg-white p-4 hover:border-lagoon-700">
            <s.icon className="h-5 w-5 text-lagoon-700" />
            <p className="mt-3 font-display text-2xl font-medium">{hydrated ? s.value : "–"}</p>
            <p className="text-xs text-ink-muted">{s.label}</p>
          </Link>
        ))}
      </div>

      <p className="mt-10 text-xs text-ink-muted">
        This demo build stores your activity in this browser only, via local storage. Production
        would attach this data to your signed-in account in Postgres.
      </p>
    </div>
  );
}
