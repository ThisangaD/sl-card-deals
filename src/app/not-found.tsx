import Link from "next/link";
import { Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center px-4 text-center">
      <Compass className="h-10 w-10 text-ink-muted" />
      <h1 className="mt-4 font-display text-3xl font-medium">Page not found</h1>
      <p className="mt-2 text-sm text-ink-muted">
        This page may have moved, or the offer you&apos;re looking for may have expired.
      </p>
      <Link href="/offers" className="mt-6 rounded-full bg-lagoon-800 px-5 py-2.5 text-sm font-semibold text-white hover:bg-lagoon-700">
        Browse all offers
      </Link>
    </div>
  );
}
