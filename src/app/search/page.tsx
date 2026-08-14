import { Suspense } from "react";
import { SearchResults } from "./SearchResults";

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="py-24 text-center text-ink-muted">Searching…</div>}>
      <SearchResults />
    </Suspense>
  );
}
