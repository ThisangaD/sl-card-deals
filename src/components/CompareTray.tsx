"use client";

import Link from "next/link";
import { Scale } from "lucide-react";
import { useStore } from "@/lib/store";

export function CompareTray() {
  const { compareOffers, hydrated } = useStore();
  if (!hydrated || compareOffers.length === 0) return null;

  return (
    <div className="fixed inset-x-0 bottom-16 z-40 flex justify-center px-4 sm:bottom-6">
      <Link
        href="/compare"
        className="flex items-center gap-2 rounded-full bg-lagoon-950 px-5 py-3 text-sm font-semibold text-paper shadow-xl shadow-lagoon-950/30 hover:bg-lagoon-900"
      >
        <Scale className="h-4 w-4 text-turmeric-400" />
        Compare {compareOffers.length} offer{compareOffers.length === 1 ? "" : "s"}
      </Link>
    </div>
  );
}
