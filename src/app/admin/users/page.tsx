import { AdminScaffold } from "@/components/AdminScaffold";

export default function AdminUsersPage() {
  return (
    <AdminScaffold
      title="Users"
      subtitle="Registered users, roles, and account status."
      nextSteps={[
        "List users from the User table with role (user/admin)",
        "Promote a user to admin",
        "View a user's saved offers and alerts for support purposes",
      ]}
    />
  );
}
