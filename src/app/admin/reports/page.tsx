import { AdminScaffold } from "@/components/AdminScaffold";

export default function AdminReportsPage() {
  return (
    <AdminScaffold
      title="User Reports"
      subtitle="Offers flagged by users as expired, incorrect, or broken."
      nextSteps={[
        "List OfferReport rows grouped by offer, newest first",
        "One-click re-verify or expire the reported offer",
        "Notify the reporting user once resolved",
      ]}
    />
  );
}
