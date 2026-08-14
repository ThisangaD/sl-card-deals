import Link from "next/link";
import {
  LayoutDashboard,
  Tag,
  Building2,
  Landmark,
  CreditCard,
  Database,
  ClipboardCheck,
  Flag,
  Users,
} from "lucide-react";

const links = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/offers", label: "Offers", icon: Tag },
  { href: "/admin/hotels", label: "Hotels", icon: Building2 },
  { href: "/admin/banks", label: "Banks", icon: Landmark },
  { href: "/admin/cards", label: "Cards", icon: CreditCard },
  { href: "/admin/sources", label: "Ingestion Sources", icon: Database },
  { href: "/admin/reviews", label: "Pending Review", icon: ClipboardCheck },
  { href: "/admin/reports", label: "User Reports", icon: Flag },
  { href: "/admin/users", label: "Users", icon: Users },
];

export function AdminShell({ children, title, subtitle }: { children: React.ReactNode; title: string; subtitle?: string }) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 rounded-xl border border-turmeric-500/40 bg-turmeric-100 px-4 py-2.5 text-xs font-medium text-turmeric-600">
        Demo admin area — actions here update local UI state only and are not persisted to a real database.
      </div>
      <div className="grid gap-8 lg:grid-cols-[220px_1fr]">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <nav className="flex gap-1 overflow-x-auto rounded-card border border-line bg-white p-2 lg:flex-col lg:overflow-visible">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="flex shrink-0 items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-ink-muted hover:bg-lagoon-100 hover:text-lagoon-900"
              >
                <l.icon className="h-4 w-4" />
                {l.label}
              </Link>
            ))}
          </nav>
        </aside>
        <div className="min-w-0">
          <h1 className="font-display text-2xl font-medium">{title}</h1>
          {subtitle && <p className="mt-1 text-sm text-ink-muted">{subtitle}</p>}
          <div className="mt-6">{children}</div>
        </div>
      </div>
    </div>
  );
}
