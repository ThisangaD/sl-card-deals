import { AdminScaffold } from "@/components/AdminScaffold";

export default function AdminCardsPage() {
  return (
    <AdminScaffold
      title="Cards"
      subtitle="Manage card products per bank — network, tier, and eligibility."
      nextSteps={[
        "Add/edit Card records linked to a Bank",
        "Bulk-assign cards to an offer",
        "Flag deprecated card products",
      ]}
    />
  );
}
