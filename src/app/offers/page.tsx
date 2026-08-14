import { Suspense } from "react";
import type { Metadata } from "next";
import { OffersExplorer } from "./OffersExplorer";

export const metadata: Metadata = {
  title: "Explore Hotel Offers",
  description: "Filter and compare hotel card offers from every major Sri Lankan bank.",
};

export default function OffersPage() {
  return (
    <Suspense fallback={<div className="py-24 text-center text-ink-muted">Loading offers…</div>}>
      <OffersExplorer />
    </Suspense>
  );
}
