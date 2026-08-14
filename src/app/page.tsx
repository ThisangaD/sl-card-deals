import Link from "next/link";
import { ArrowRight, ShieldCheck, Sparkles, Wallet } from "lucide-react";
import { HeroSearch } from "@/components/HeroSearch";
import { OfferCard } from "@/components/OfferCard";
import { PlaceholderArt } from "@/components/PlaceholderArt";
import { SectionHeading } from "@/components/ui";
import { banks, destinations, visibleOffers } from "@/lib/data";

export default function HomePage() {
  const live = visibleOffers();
  const trending = [...live].sort((a, b) => b.views - a.views).slice(0, 6);
  const highestDiscount = [...live].sort((a, b) => b.discountPercent - a.discountPercent)[0];
  const endingSoon = [...live].filter((o) => o.status === "EXPIRING_SOON").sort((a, b) => a.discountPercent - b.discountPercent)[0];
  const popular = [...live].sort((a, b) => b.views - a.views)[1];
  const exclusive = live.find((o) => o.badges.includes("Exclusive")) ?? live[2];

  const spotlight = [highestDiscount, endingSoon, popular, exclusive].filter(Boolean);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line bg-lagoon-950 text-paper">
        <div className="absolute inset-0 opacity-[0.14]" aria-hidden>
          <svg width="100%" height="100%">
            <pattern id="grid" width="34" height="34" patternUnits="userSpaceOnUse">
              <path d="M 34 0 L 0 0 0 34" fill="none" stroke="#F3F5F0" strokeWidth="1" />
            </pattern>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
        <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 sm:pt-20 lg:px-8">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-paper/20 bg-paper/5 px-3 py-1 font-mono-data text-xs uppercase tracking-wide text-turmeric-400">
            <Sparkles className="h-3.5 w-3.5" /> {banks.length} banks &middot; {live.length} live offers today
          </p>
          <h1 className="max-w-3xl font-display text-4xl font-medium leading-[1.08] sm:text-6xl">
            Find the best hotel deals for your cards.
          </h1>
          <p className="mt-5 max-w-xl text-lg text-paper/75">
            Compare hotel offers from Sri Lankan banks in one place &mdash; instead of checking eight
            bank websites, check one.
          </p>
          <div className="mt-9 max-w-3xl">
            <HeroSearch />
          </div>
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm text-paper/60">
            <span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-turmeric-400" /> Every offer links back to its bank source</span>
            <span className="flex items-center gap-2"><Wallet className="h-4 w-4 text-turmeric-400" /> Free to use, no bank sign-up needed</span>
          </div>
        </div>
      </section>

      {/* Best deals right now */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading eyebrow="Updated automatically" title="🔥 Best deals right now" />
          <Link href="/offers?sort=best" className="flex items-center gap-1 text-sm font-semibold text-lagoon-800 hover:text-lagoon-900">
            See all best deals <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {spotlight.map((offer) => (
            <OfferCard key={offer.id} offer={offer} />
          ))}
        </div>
      </section>

      {/* Trending */}
      <section className="border-t border-line bg-paper-dim/60 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Most viewed this week" title="Trending deals" />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {trending.map((offer) => (
              <OfferCard key={offer.id} offer={offer} />
            ))}
          </div>
        </div>
      </section>

      {/* Which card should I use */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 rounded-card border border-line bg-lagoon-900 p-8 text-paper sm:p-12 lg:grid-cols-2">
          <div>
            <p className="mb-2 font-mono-data text-xs font-semibold uppercase tracking-wide text-turmeric-400">
              Coming soon
            </p>
            <h2 className="font-display text-3xl font-medium sm:text-4xl">Which card should I use?</h2>
            <p className="mt-4 text-paper/75">
              Enter a hotel and a rough bill amount, and CardStays works out which of your saved
              cards gives you the biggest saving &mdash; and by how much.
            </p>
            <Link
              href="/my-cards"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-turmeric-500 px-5 py-3 text-sm font-semibold text-lagoon-950 hover:bg-turmeric-400"
            >
              Set up My Cards <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="rounded-2xl border border-paper/15 bg-paper/5 p-5 font-mono-data text-sm">
            <p className="text-paper/50">Hotel XYZ &middot; LKR 75,000 bill</p>
            <div className="mt-4 space-y-3">
              <div className="flex items-center justify-between rounded-xl border border-turmeric-500/40 bg-turmeric-500/10 px-4 py-3">
                <span>HNB Visa &middot; 30%</span>
                <span className="font-semibold text-turmeric-400">Save 22,500</span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-paper/10 px-4 py-3 text-paper/70">
                <span>Sampath Mastercard &middot; 20%</span>
                <span>Save 15,000</span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-paper/10 px-4 py-3 text-paper/70">
                <span>ComBank Visa &middot; 12%</span>
                <span>Save 9,000</span>
              </div>
            </div>
            <p className="mt-4 text-xs text-paper/50">Illustrative preview &mdash; live calculator ships in the next release.</p>
          </div>
        </div>
      </section>

      {/* Destinations */}
      <section className="border-t border-line bg-paper-dim/60 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Where to next" title="Browse by destination" />
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {destinations.map((d) => (
              <Link
                key={d.id}
                href={`/destinations/${d.slug}`}
                className="group relative overflow-hidden rounded-2xl border border-line"
              >
                <PlaceholderArt tag={d.heroTag + d.id} label={d.name} className="h-28 w-full" />
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-lagoon-950/80 via-lagoon-950/10 to-transparent p-3">
                  <span className="font-display text-base font-medium text-paper">{d.name}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trust */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 rounded-card border border-line bg-white p-8 sm:p-10 lg:grid-cols-3">
          <div>
            <ShieldCheck className="h-7 w-7 text-lagoon-700" />
            <h3 className="mt-3 font-display text-xl font-medium">Verified, not scraped-and-forgotten</h3>
            <p className="mt-2 text-sm text-ink-muted">
              Every offer shows when it was last checked and links straight back to the bank&apos;s
              own page &mdash; no copied promotional text, ever.
            </p>
          </div>
          <div>
            <Sparkles className="h-7 w-7 text-lagoon-700" />
            <h3 className="mt-3 font-display text-xl font-medium">Built to grow</h3>
            <p className="mt-2 text-sm text-ink-muted">
              Hotels today, dining, airlines and shopping next &mdash; the same filters and card
              matching will carry over to every category.
            </p>
          </div>
          <div>
            <Wallet className="h-7 w-7 text-lagoon-700" />
            <h3 className="mt-3 font-display text-xl font-medium">Free, always</h3>
            <p className="mt-2 text-sm text-ink-muted">
              No bank login, no commission on your booking. Save your cards once and see only what
              applies to you.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
