import { CheckCircle2, TriangleAlert } from "lucide-react";
import { cn, daysSince, formatDate } from "@/lib/utils";
import { getBank } from "@/lib/data";
import type { Offer } from "@/lib/types";

export function BankBadge({ bankId, size = "sm" }: { bankId: string; size?: "sm" | "md" }) {
  const bank = getBank(bankId);
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-line bg-white/70 font-medium text-ink-muted",
        size === "sm" ? "px-2 py-0.5 text-xs" : "px-3 py-1 text-sm"
      )}
    >
      <span
        className={cn(
          "flex items-center justify-center rounded-full font-mono-data font-semibold text-white",
          size === "sm" ? "h-4 w-4 text-[8px]" : "h-5 w-5 text-[9px]"
        )}
        style={{ backgroundColor: bank.color }}
      >
        {bank.logoInitials.slice(0, 1)}
      </span>
      {bank.shortName}
    </span>
  );
}

const badgeStyles: Record<string, string> = {
  "Best Value": "bg-lagoon-100 text-lagoon-800 border-lagoon-700/20",
  "Highest Discount": "bg-turmeric-100 text-turmeric-600 border-turmeric-600/25",
  "Ending Soon": "bg-clay-100 text-clay-600 border-clay-600/25",
  Popular: "bg-lagoon-100 text-lagoon-800 border-lagoon-700/20",
  New: "bg-turmeric-100 text-turmeric-600 border-turmeric-600/25",
  Exclusive: "bg-lagoon-950 text-paper border-lagoon-950",
};

export function OfferBadge({ label }: { label: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide",
        badgeStyles[label] ?? "bg-white text-ink-muted border-line"
      )}
    >
      {label}
    </span>
  );
}

export function VerifiedStamp({ verifiedAt }: { verifiedAt: string }) {
  const days = daysSince(verifiedAt);
  const fresh = days <= 7;
  return (
    <span
      className={cn(
        "stamp gap-1 px-3 py-1 text-[11px] font-mono-data font-semibold uppercase tracking-wide",
        fresh ? "text-lagoon-700" : "text-clay-600"
      )}
    >
      {fresh ? <CheckCircle2 className="h-3.5 w-3.5" /> : <TriangleAlert className="h-3.5 w-3.5" />}
      {fresh ? `Verified ${days === 0 ? "today" : `${days}d ago`}` : `Check: ${formatDate(verifiedAt)}`}
    </span>
  );
}

export function StatusPill({ status }: { status: Offer["status"] }) {
  const map: Record<Offer["status"], { text: string; cls: string }> = {
    ACTIVE: { text: "Active", cls: "bg-lagoon-100 text-lagoon-800" },
    EXPIRING_SOON: { text: "Ending soon", cls: "bg-clay-100 text-clay-600" },
    EXPIRED: { text: "Expired", cls: "bg-line text-ink-muted" },
    PENDING_REVIEW: { text: "Starting soon", cls: "bg-turmeric-100 text-turmeric-600" },
    DRAFT: { text: "Draft", cls: "bg-line text-ink-muted" },
    REJECTED: { text: "Rejected", cls: "bg-line text-ink-muted" },
  };
  const m = map[status];
  return (
    <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold", m.cls)}>
      {m.text}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  className,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", className)}>
      {eyebrow && (
        <p className="mb-2 font-mono-data text-xs font-semibold uppercase tracking-[0.14em] text-lagoon-700">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-3xl font-medium text-ink sm:text-4xl">{title}</h2>
      {subtitle && <p className="mt-3 text-ink-muted">{subtitle}</p>}
    </div>
  );
}
