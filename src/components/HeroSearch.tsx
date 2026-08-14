"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { MapPin, CreditCard, ArrowRight } from "lucide-react";
import { banks, destinations } from "@/lib/data";

export function HeroSearch() {
  const router = useRouter();
  const [destination, setDestination] = useState("");
  const [bankId, setBankId] = useState("");

  function go(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (destination) params.set("destination", destination);
    if (bankId) params.set("bank", bankId);
    router.push(`/offers${params.toString() ? `?${params.toString()}` : ""}`);
  }

  return (
    <form
      onSubmit={go}
      className="stamp-ticket-edge flex flex-col gap-3 rounded-2xl border border-line bg-white p-3 shadow-xl shadow-lagoon-950/10 sm:flex-row sm:items-center"
    >
      <label className="flex flex-1 items-center gap-2.5 rounded-xl px-3 py-2.5 sm:border-r sm:border-line">
        <MapPin className="h-4 w-4 shrink-0 text-lagoon-700" />
        <div className="flex-1">
          <span className="block text-[11px] font-semibold uppercase tracking-wide text-ink-muted">
            Where are you going?
          </span>
          <select
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            className="w-full bg-transparent text-sm font-medium text-ink outline-none"
          >
            <option value="">Any destination</option>
            {destinations.map((d) => (
              <option key={d.id} value={d.slug}>{d.name}</option>
            ))}
          </select>
        </div>
      </label>

      <label className="flex flex-1 items-center gap-2.5 rounded-xl px-3 py-2.5">
        <CreditCard className="h-4 w-4 shrink-0 text-lagoon-700" />
        <div className="flex-1">
          <span className="block text-[11px] font-semibold uppercase tracking-wide text-ink-muted">
            What cards do you have?
          </span>
          <select
            value={bankId}
            onChange={(e) => setBankId(e.target.value)}
            className="w-full bg-transparent text-sm font-medium text-ink outline-none"
          >
            <option value="">Any bank</option>
            {banks.map((b) => (
              <option key={b.id} value={b.id}>{b.name}</option>
            ))}
          </select>
        </div>
      </label>

      <button
        type="submit"
        className="flex items-center justify-center gap-2 rounded-xl bg-turmeric-500 px-5 py-3.5 text-sm font-semibold text-lagoon-950 transition-colors hover:bg-turmeric-400 sm:shrink-0"
      >
        Find My Best Deals
        <ArrowRight className="h-4 w-4" />
      </button>
    </form>
  );
}
