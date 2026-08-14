"use client";

import { useState } from "react";
import { Bookmark, Flag, Link2, Scale, Check } from "lucide-react";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const reasons = ["This offer is expired", "Discount is incorrect", "Hotel information is incorrect", "Source link is broken"];

export function SaveCompareRow({ offerId }: { offerId: string }) {
  const { savedOffers, toggleSavedOffer, compareOffers, toggleCompare, hydrated } = useStore();
  const saved = hydrated && savedOffers.includes(offerId);
  const inCompare = hydrated && compareOffers.includes(offerId);

  return (
    <div className="flex flex-wrap gap-2.5">
      <button
        onClick={() => toggleSavedOffer(offerId)}
        className={cn(
          "flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors",
          saved ? "border-turmeric-600 bg-turmeric-100 text-turmeric-600" : "border-line text-ink-muted hover:border-turmeric-600 hover:text-turmeric-600"
        )}
      >
        <Bookmark className={cn("h-4 w-4", saved && "fill-current")} />
        {saved ? "Saved" : "Save Offer"}
      </button>
      <button
        onClick={() => toggleCompare(offerId)}
        className={cn(
          "flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors",
          inCompare ? "border-lagoon-700 bg-lagoon-100 text-lagoon-800" : "border-line text-ink-muted hover:border-lagoon-700 hover:text-lagoon-800"
        )}
      >
        <Scale className="h-4 w-4" />
        {inCompare ? "In Compare" : "Add to Compare"}
      </button>
    </div>
  );
}

export function ShareRow({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // clipboard unavailable
    }
  }

  function nativeShare() {
    if (navigator.share) {
      navigator.share({ title, url: window.location.href }).catch(() => {});
    } else {
      copyLink();
    }
  }

  const waHref = `https://wa.me/?text=${encodeURIComponent(`${title} — check it out on CardStays: ${typeof window !== "undefined" ? window.location.href : ""}`)}`;
  const fbHref = `https://www.facebook.com/sharer/sharer.php?u=${typeof window !== "undefined" ? encodeURIComponent(window.location.href) : ""}`;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <a href={waHref} target="_blank" rel="noopener noreferrer" className="rounded-full border border-line px-4 py-2 text-sm font-medium hover:border-lagoon-700">
        WhatsApp
      </a>
      <a href={fbHref} target="_blank" rel="noopener noreferrer" className="rounded-full border border-line px-4 py-2 text-sm font-medium hover:border-lagoon-700">
        Facebook
      </a>
      <button onClick={copyLink} className="flex items-center gap-1.5 rounded-full border border-line px-4 py-2 text-sm font-medium hover:border-lagoon-700">
        {copied ? <Check className="h-3.5 w-3.5" /> : <Link2 className="h-3.5 w-3.5" />}
        {copied ? "Copied" : "Copy link"}
      </button>
      <button onClick={nativeShare} className="rounded-full bg-lagoon-800 px-4 py-2 text-sm font-semibold text-white hover:bg-lagoon-700 sm:hidden">
        Share
      </button>
    </div>
  );
}

export function ReportOffer() {
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState<string | null>(null);

  if (submitted) {
    return <p className="text-sm text-lagoon-700">Thanks — reported &ldquo;{submitted}&rdquo;. Our team will re-verify this offer.</p>;
  }

  return (
    <div>
      <button onClick={() => setOpen((v) => !v)} className="flex items-center gap-1.5 text-sm font-medium text-ink-muted hover:text-clay-600">
        <Flag className="h-3.5 w-3.5" />
        Report a problem with this offer
      </button>
      {open && (
        <div className="mt-3 flex flex-col gap-1.5 rounded-xl border border-line bg-white p-3">
          {reasons.map((r) => (
            <button
              key={r}
              onClick={() => setSubmitted(r)}
              className="rounded-lg px-3 py-2 text-left text-sm text-ink-muted hover:bg-clay-100 hover:text-clay-600"
            >
              {r}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
