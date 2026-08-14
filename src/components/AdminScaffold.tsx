import { AdminShell } from "@/components/AdminShell";
import { Construction } from "lucide-react";

export function AdminScaffold({
  title,
  subtitle,
  nextSteps,
}: {
  title: string;
  subtitle: string;
  nextSteps: string[];
}) {
  return (
    <AdminShell title={title} subtitle={subtitle}>
      <div className="rounded-card border border-dashed border-line bg-white p-8 text-center">
        <Construction className="mx-auto h-8 w-8 text-ink-muted" />
        <p className="mt-3 font-display text-lg font-medium">Scaffolded, not wired up yet</p>
        <p className="mx-auto mt-1 max-w-md text-sm text-ink-muted">
          This route exists and is styled, but reads from mock data only. Wiring it to Prisma follows the same pattern as Admin → Offers.
        </p>
        <ul className="mx-auto mt-4 max-w-md space-y-1.5 text-left text-sm text-ink-muted">
          {nextSteps.map((s) => (
            <li key={s} className="flex gap-2">
              <span className="text-lagoon-700">•</span> {s}
            </li>
          ))}
        </ul>
      </div>
    </AdminShell>
  );
}
