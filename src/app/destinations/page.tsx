import Link from "next/link";
import type { Metadata } from "next";
import { destinations, getOffersForDestination } from "@/lib/data";
import { PlaceholderArt } from "@/components/PlaceholderArt";
import { SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Destinations",
  description: "Explore Sri Lankan destinations and the hotel card offers available in each.",
};

export default function DestinationsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeading eyebrow={`${destinations.length} destinations`} title="Browse by destination" />
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {destinations.map((d) => {
          const count = getOffersForDestination(d.id).filter((o) => o.status === "ACTIVE" || o.status === "EXPIRING_SOON").length;
          return (
            <Link key={d.id} href={`/destinations/${d.slug}`} className="group overflow-hidden rounded-card border border-line bg-white">
              <div className="relative h-36 w-full">
                <PlaceholderArt tag={d.heroTag + d.id} label={d.name} className="h-full w-full" />
              </div>
              <div className="p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-lagoon-700">{d.region} Province</p>
                <h3 className="font-display text-xl font-medium group-hover:text-lagoon-800">{d.name}</h3>
                <p className="mt-1 text-sm text-ink-muted">{d.blurb}</p>
                <p className="mt-2 text-xs font-semibold text-ink-muted">{count} active offer{count === 1 ? "" : "s"}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
