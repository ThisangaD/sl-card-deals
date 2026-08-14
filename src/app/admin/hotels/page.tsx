import { AdminScaffold } from "@/components/AdminScaffold";

export default function AdminHotelsPage() {
  return (
    <AdminScaffold
      title="Hotels"
      subtitle="Manage hotel records, images, and destination assignments."
      nextSteps={[
        "Create/edit hotel form backed by the Hotel Prisma model",
        "Image upload to object storage (e.g. S3-compatible bucket)",
        "Bulk CSV import for hotel records",
      ]}
    />
  );
}
