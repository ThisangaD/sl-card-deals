"use client";

import { useEffect } from "react";
import { TriangleAlert } from "lucide-react";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center px-4 text-center">
      <TriangleAlert className="h-10 w-10 text-clay-600" />
      <h1 className="mt-4 font-display text-2xl font-medium">Something went wrong</h1>
      <p className="mt-2 text-sm text-ink-muted">
        We couldn&apos;t load this page. This has been logged — please try again.
      </p>
      <button onClick={reset} className="mt-6 rounded-full bg-lagoon-800 px-5 py-2.5 text-sm font-semibold text-white hover:bg-lagoon-700">
        Try again
      </button>
    </div>
  );
}
