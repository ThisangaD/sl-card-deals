import Link from "next/link";
import { Stamp } from "lucide-react";
import { banks, destinations } from "@/lib/data";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line bg-lagoon-950 text-paper">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 font-display text-xl font-semibold">
              <Stamp className="h-6 w-6 text-turmeric-400" strokeWidth={1.75} />
              CardStays
            </div>
            <p className="mt-3 max-w-xs text-sm text-paper/65">
              Every hotel card offer from Sri Lanka&apos;s banks, verified and compared in one place.
              Demo data shown for illustration.
            </p>
          </div>
          <div>
            <p className="mb-3 font-mono-data text-xs font-semibold uppercase tracking-wide text-paper/50">Explore</p>
            <ul className="space-y-2 text-sm text-paper/80">
              <li><Link href="/offers" className="hover:text-turmeric-400">All Offers</Link></li>
              <li><Link href="/hotels" className="hover:text-turmeric-400">Hotels</Link></li>
              <li><Link href="/destinations" className="hover:text-turmeric-400">Destinations</Link></li>
              <li><Link href="/offers?sort=best" className="hover:text-turmeric-400">Best Deals</Link></li>
            </ul>
          </div>
          <div>
            <p className="mb-3 font-mono-data text-xs font-semibold uppercase tracking-wide text-paper/50">Banks</p>
            <ul className="space-y-2 text-sm text-paper/80">
              {banks.slice(0, 5).map((b) => (
                <li key={b.id}><Link href={`/banks/${b.slug}`} className="hover:text-turmeric-400">{b.shortName}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-3 font-mono-data text-xs font-semibold uppercase tracking-wide text-paper/50">Destinations</p>
            <ul className="space-y-2 text-sm text-paper/80">
              {destinations.slice(0, 5).map((d) => (
                <li key={d.id}><Link href={`/destinations/${d.slug}`} className="hover:text-turmeric-400">{d.name}</Link></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-4 border-t border-paper/10 pt-6 text-xs text-paper/50 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-1">
            <p>&copy; {new Date().getFullYear()} CardStays. Demo product for illustrative purposes only.</p>
            <p>Not affiliated with any bank. Offer details always link back to the original source.</p>
          </div>
          <Link href="/developer" className="inline-flex items-center rounded-full border border-paper/20 px-3 py-1.5 font-medium text-paper hover:bg-paper/10 transition">
            Developer Info
          </Link>
        </div>
      </div>
    </footer>
  );
}
