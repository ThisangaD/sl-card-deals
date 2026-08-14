import { AdminScaffold } from "@/components/AdminScaffold";

export default function AdminBanksPage() {
  return (
    <AdminScaffold
      title="Banks"
      subtitle="Manage the list of supported banks and their branding."
      nextSteps={[
        "Add/edit Bank records (name, logo, color, slug)",
        "Toggle a bank's ingestion adapter on or off",
        "View per-bank offer counts and freshness",
      ]}
    />
  );
}
