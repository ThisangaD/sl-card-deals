import { AdminScaffold } from "@/components/AdminScaffold";

export default function AdminSourcesPage() {
  return (
    <AdminScaffold
      title="Ingestion Sources"
      subtitle="Configure where offers come from: APIs, feeds, CSV imports, or admin entry."
      nextSteps={[
        "Register a source per bank under /src/ingestion/banks/<bank>/",
        "Trigger a manual ingestion run and view logs",
        "Track fetch failures and rate-limit backoff",
      ]}
    />
  );
}
