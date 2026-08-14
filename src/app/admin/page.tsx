import { offers, hotels, banks } from "@/lib/data";
import { AdminShell } from "@/components/AdminShell";
import { getHotel, getBank } from "@/lib/data";
import { formatDate } from "@/lib/utils";
import { StatusPill } from "@/components/ui";

export default function AdminDashboard() {
  const active = offers.filter((o) => o.status === "ACTIVE").length;
  const expiringSoon = offers.filter((o) => o.status === "EXPIRING_SOON").length;
  const expired = offers.filter((o) => o.status === "EXPIRED").length;
  const pending = offers.filter((o) => o.status === "PENDING_REVIEW").length;
  const recent = [...offers].sort((a, b) => new Date(b.source.verifiedAt).getTime() - new Date(a.source.verifiedAt).getTime()).slice(0, 6);

  const stats = [
    { label: "Active offers", value: active },
    { label: "Expiring soon", value: expiringSoon },
    { label: "Expired", value: expired },
    { label: "Pending review", value: pending },
    { label: "Hotels tracked", value: hotels.length },
    { label: "Banks connected", value: banks.length },
  ];

  return (
    <AdminShell title="Dashboard" subtitle="Overview of offers, ingestion health, and review queue.">
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {stats.map((s) => (
          <div key={s.label} className="rounded-card border border-line bg-white p-4">
            <p className="font-display text-2xl font-medium">{s.value}</p>
            <p className="text-xs text-ink-muted">{s.label}</p>
          </div>
        ))}
      </div>

      <h2 className="mb-3 mt-8 font-display text-lg font-medium">Recently verified</h2>
      <div className="overflow-x-auto rounded-card border border-line bg-white">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead className="border-b border-line bg-paper-dim/60 text-xs uppercase tracking-wide text-ink-muted">
            <tr>
              <th className="px-4 py-3">Hotel</th>
              <th className="px-4 py-3">Bank</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Verified</th>
            </tr>
          </thead>
          <tbody>
            {recent.map((o) => (
              <tr key={o.id} className="border-b border-line last:border-0">
                <td className="px-4 py-3 font-medium">{getHotel(o.hotelId).name}</td>
                <td className="px-4 py-3 text-ink-muted">{getBank(o.bankId).shortName}</td>
                <td className="px-4 py-3"><StatusPill status={o.status} /></td>
                <td className="px-4 py-3 text-ink-muted">{formatDate(o.source.verifiedAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="mb-3 mt-8 font-display text-lg font-medium">Ingestion jobs</h2>
      <div className="rounded-card border border-line bg-white p-5 text-sm text-ink-muted">
        No ingestion adapters connected in this demo build. Once bank adapters are added under
        <code className="mx-1 rounded bg-paper-dim px-1.5 py-0.5 font-mono-data text-xs">/src/ingestion/banks/</code>
        job runs and their status will appear here.
      </div>
    </AdminShell>
  );
}
