"use client";

import { useState } from "react";
import { BellRing, Trash2 } from "lucide-react";
import { banks, destinations } from "@/lib/data";
import { useStore } from "@/lib/store";
import { SectionHeading } from "@/components/ui";

export default function AlertsPage() {
  const { alerts, addAlert, removeAlert, hydrated } = useStore();
  const [destination, setDestination] = useState("");
  const [bankId, setBankId] = useState("");
  const [minDiscount, setMinDiscount] = useState(20);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    addAlert({ destination, bankId, minDiscount });
    setDestination("");
    setBankId("");
    setMinDiscount(20);
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeading eyebrow="Stay ahead" title="Deal alerts" subtitle="Tell us what you're looking for — we'll notify you by email when a matching offer appears." />

      <form onSubmit={submit} className="mt-8 grid gap-4 rounded-card border border-line bg-white p-5 sm:grid-cols-2">
        <label className="text-sm">
          <span className="mb-1 block font-medium text-ink">Destination</span>
          <select value={destination} onChange={(e) => setDestination(e.target.value)} className="w-full rounded-lg border border-line px-3 py-2">
            <option value="">Any destination</option>
            {destinations.map((d) => <option key={d.id} value={d.slug}>{d.name}</option>)}
          </select>
        </label>
        <label className="text-sm">
          <span className="mb-1 block font-medium text-ink">Bank</span>
          <select value={bankId} onChange={(e) => setBankId(e.target.value)} className="w-full rounded-lg border border-line px-3 py-2">
            <option value="">Any bank</option>
            {banks.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
          </select>
        </label>
        <label className="text-sm sm:col-span-2">
          <span className="mb-1 block font-medium text-ink">Minimum discount: {minDiscount}%</span>
          <input type="range" min={10} max={50} step={5} value={minDiscount} onChange={(e) => setMinDiscount(Number(e.target.value))} className="w-full accent-lagoon-800" />
        </label>
        <button type="submit" className="flex items-center justify-center gap-2 rounded-full bg-lagoon-800 px-5 py-2.5 text-sm font-semibold text-white hover:bg-lagoon-700 sm:col-span-2">
          <BellRing className="h-4 w-4" /> Create Alert
        </button>
        <p className="text-xs text-ink-muted sm:col-span-2">
          Demo feature — alerts are stored on this device only. Production would send email notifications via a background job.
        </p>
      </form>

      {hydrated && alerts.length > 0 && (
        <div className="mt-8 space-y-2.5">
          {alerts.map((a) => (
            <div key={a.id} className="flex items-center justify-between rounded-xl border border-line bg-white px-4 py-3 text-sm">
              <span>
                Notify me: {a.destination ? destinations.find((d) => d.slug === a.destination)?.name : "Any destination"}
                {" · "}
                {a.bankId ? banks.find((b) => b.id === a.bankId)?.shortName : "Any bank"}
                {" · "}
                {a.minDiscount}%+
              </span>
              <button onClick={() => removeAlert(a.id)} aria-label="Remove alert" className="text-ink-muted hover:text-clay-600">
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
