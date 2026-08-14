import { AdminScaffold } from "@/components/AdminScaffold";

export default function AdminReviewsPage() {
  return (
    <AdminScaffold
      title="Pending Review"
      subtitle="Offers extracted by ingestion or AI extraction, awaiting human approval."
      nextSteps={[
        "Show extraction confidence and raw source text side-by-side with parsed fields",
        "One-click approve/reject with duplicate-detection warnings",
        "Route low-confidence extractions here automatically — never auto-publish",
      ]}
    />
  );
}
