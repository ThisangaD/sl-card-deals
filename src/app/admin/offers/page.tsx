"use client";

import { useState } from "react";
import { Check, X, ShieldCheck, Pencil } from "lucide-react";
import { offers as seedOffers, getHotel, getBank } from "@/lib/data";
import { AdminShell } from "@/components/AdminShell";
import { StatusPill } from "@/components/ui";
import { formatDate } from "@/lib/utils";
import { cn } from "@/lib/utils";
import type { OfferStatus } from "@/lib/types";

export default function AdminOffersPage() {
  const [overrides, setOverrides] = useState<Record<string, OfferStatus>>({});
  const [filter, setFilter] = useState<"all" | OfferStatus>("all");

  const rows = seedOffers.map((o) => ({ ...o, status: overrides[o.id] ?? o.status }));
  const visible = filter === "all" ? rows : rows.filter((r) => r.status === filter);

  function setStatus(id: string, status: OfferStatus) {
    setOverrides((prev) => ({ ...prev, [id]: status }));
  }

  return (
    <AdminShell title="Offers" subtitle="Create, approve, reject, and verify offers before they go live.">
      <div className="mb-4 flex flex-wrap gap-2">
        {(["all", "ACTIVE", "EXPIRING_SOON", "PENDING_REVIEW", "EXPIRED"] as const).map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={cn(
              "rounded-full border px-3 py-1.5 text-xs font-semibold",
              filter === s ? "border-lagoon-800 bg-lagoon-800 text-white" : "border-line text-ink-muted"
            )}
          >
            {s === "all" ? "All" : s.replace("_", " ")}
          </button>
        ))}
      </div>

      <div className="overflow-x-auto rounded-card border border-line bg-white">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="border-b border-line bg-paper-dim/60 text-xs uppercase tracking-wide text-ink-muted">
            <tr>
              <th className="px-4 py-3">Hotel</th>
              <th className="px-4 py-3">Bank</th>
              <th className="px-4 py-3">Discount</th>
              <th className="px-4 py-3">Valid Until</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((o) => (
              <tr key={o.id} className="border-b border-line last:border-0 hover:bg-paper-dim/40">
                <td className="px-4 py-3 font-medium">{getHotel(o.hotelId).name}</td>
                <td className="px-4 py-3 text-ink-muted">{getBank(o.bankId).shortName}</td>
                <td className="px-4 py-3 font-mono-data font-semibold text-lagoon-800">{o.discountPercent}%</td>
                <td className="px-4 py-3 text-ink-muted">{formatDate(o.validUntil)}</td>
                <td className="px-4 py-3"><StatusPill status={o.status} /></td>
                <td className="px-4 py-3">
                  <div className="flex gap-1.5">
                    <button title="Approve" onClick={() => setStatus(o.id, "ACTIVE")} className="flex h-7 w-7 items-center justify-center rounded-full border border-line text-lagoon-700 hover:bg-lagoon-100">
                      <Check className="h-3.5 w-3.5" />
                    </button>
                    <button title="Reject" onClick={() => setStatus(o.id, "REJECTED")} className="flex h-7 w-7 items-center justify-center rounded-full border border-line text-clay-600 hover:bg-clay-100">
                      <X className="h-3.5 w-3.5" />
                    </button>
                    <button title="Mark verified" className="flex h-7 w-7 items-center justify-center rounded-full border border-line text-turmeric-600 hover:bg-turmeric-100">
                      <ShieldCheck className="h-3.5 w-3.5" />
                    </button>
                    <button title="Edit" className="flex h-7 w-7 items-center justify-center rounded-full border border-line text-ink-muted hover:bg-paper-dim">
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminShell>
  );
}
