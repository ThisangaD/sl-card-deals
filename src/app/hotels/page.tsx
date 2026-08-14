import type { Metadata } from "next";
import { hotels } from "@/lib/data";
import { HotelCard } from "@/components/HotelCard";
import { SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Hotels with Card Offers in Sri Lanka",
  description: "Browse hotels across Sri Lanka with active bank card discounts.",
};

export default function HotelsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeading eyebrow={`${hotels.length} hotels`} title="Hotels with card offers" subtitle="Every hotel currently carrying at least one Sri Lankan bank promotion." />
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {hotels.map((h) => <HotelCard key={h.id} hotel={h} />)}
      </div>
    </div>
  );
}
