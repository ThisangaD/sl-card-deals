import Link from "next/link";
import type { Metadata } from "next";
import { banks, getOffersForBank } from "@/lib/data";
import { SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Banks",
  description: "All Sri Lankan banks with hotel card offers on CardStays.",
};

export default function BanksPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeading eyebrow={`${banks.length} banks`} title="Browse by bank" />
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {banks.map((b) => {
          const count = getOffersForBank(b.id).filter((o) => o.status === "ACTIVE" || o.status === "EXPIRING_SOON").length;
          return (
            <Link key={b.id} href={`/banks/${b.slug}`} className="flex items-center gap-4 rounded-card border border-line bg-white p-5 hover:shadow-lg hover:shadow-lagoon-900/5">
              <span
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full font-mono-data text-sm font-bold text-white"
                style={{ backgroundColor: b.color }}
              >
                {b.logoInitials}
              </span>
              <div>
                <h3 className="font-display text-lg font-medium">{b.name}</h3>
                <p className="text-sm text-ink-muted">{count} active hotel offer{count === 1 ? "" : "s"}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
