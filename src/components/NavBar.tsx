"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search, Bookmark, CreditCard, Menu, X, Stamp } from "lucide-react";
import { cn } from "@/lib/utils";
import { useStore } from "@/lib/store";

const links = [
  { href: "/offers", label: "Offers" },
  { href: "/hotels", label: "Hotels" },
  { href: "/destinations", label: "Destinations" },
  { href: "/banks", label: "Banks" },
  { href: "/offers?sort=best", label: "Best Deals" },
];

export function NavBar() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const router = useRouter();
  const { savedOffers, myCards, hydrated } = useStore();

  function onSearch(e: React.FormEvent) {
    e.preventDefault();
    if (!q.trim()) return;
    router.push(`/search?q=${encodeURIComponent(q.trim())}`);
    setOpen(false);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 font-display text-xl font-semibold text-lagoon-900">
          <Stamp className="h-6 w-6 text-turmeric-500" strokeWidth={1.75} />
          <span className="hidden sm:inline">CardStays</span>
          <span className="sm:hidden">CardStays</span>
        </Link>

        <nav className="hidden items-center gap-5 text-sm font-medium text-ink-muted lg:flex">
          {links.map((l) => (
            <Link key={l.label} href={l.href} className="transition-colors hover:text-lagoon-900">
              {l.label}
            </Link>
          ))}
        </nav>

        <form onSubmit={onSearch} className="ml-auto hidden max-w-xs flex-1 items-center lg:flex">
          <div className="flex w-full items-center gap-2 rounded-full border border-line bg-white px-3.5 py-2 text-sm text-ink-muted focus-within:border-lagoon-700">
            <Search className="h-4 w-4 shrink-0" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search hotels, banks, destinations"
              className="w-full bg-transparent outline-none placeholder:text-ink-muted/70"
            />
          </div>
        </form>

        <div className="ml-auto flex items-center gap-1.5 lg:ml-0">
          <Link
            href="/my-cards"
            className="hidden items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-ink-muted hover:bg-lagoon-100 hover:text-lagoon-900 sm:flex"
          >
            <CreditCard className="h-4 w-4" />
            My Cards
            {hydrated && myCards.length > 0 && (
              <span className="rounded-full bg-lagoon-800 px-1.5 text-xs text-white">{myCards.length}</span>
            )}
          </Link>
          <Link
            href="/saved"
            className="hidden items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-ink-muted hover:bg-lagoon-100 hover:text-lagoon-900 sm:flex"
          >
            <Bookmark className="h-4 w-4" />
            Saved
            {hydrated && savedOffers.length > 0 && (
              <span className="rounded-full bg-turmeric-500 px-1.5 text-xs text-lagoon-950">{savedOffers.length}</span>
            )}
          </Link>
          <Link
            href="/signup"
            className="hidden rounded-full bg-turmeric-500 px-4 py-2 text-sm font-semibold text-lagoon-950 transition-colors hover:bg-turmeric-400 sm:block"
          >
            List Your Offers
          </Link>
          <Link
            href="/login"
            className="hidden rounded-full border border-lagoon-800 px-4 py-2 text-sm font-semibold text-lagoon-900 transition-colors hover:bg-lagoon-50 sm:block"
          >
            Sign In
          </Link>
          <button
            aria-label="Open menu"
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full text-ink-muted hover:bg-lagoon-100 lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-line bg-paper px-4 py-4 lg:hidden">
          <form onSubmit={onSearch} className="mb-4 flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-2 text-sm">
            <Search className="h-4 w-4 shrink-0 text-ink-muted" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search hotels, banks, destinations"
              className="w-full bg-transparent outline-none"
            />
          </form>
          <nav className="flex flex-col gap-1 text-sm font-medium">
            {[...links, { href: "/my-cards", label: "My Cards" }, { href: "/saved", label: "Saved" }, { href: "/login", label: "Sign In" }, { href: "/signup", label: "List Your Offers (Sign Up)" }].map((l) => (
              <Link
                key={l.label}
                href={l.href}
                onClick={() => setOpen(false)}
                className={cn("rounded-lg px-3 py-2.5 text-ink hover:bg-lagoon-100")}
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
