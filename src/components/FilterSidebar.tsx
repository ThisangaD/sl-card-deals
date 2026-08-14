"use client";

import type { OfferFilters } from "@/lib/filters";
import { defaultFilters } from "@/lib/filters";
import { cn } from "@/lib/utils";
import type { Bank, Destination } from "@/lib/types";

const networks = ["Visa", "Mastercard", "American Express", "Other"];
const discountSteps = [10, 20, 30, 40, 50];
const categories = ["5 Star", "4 Star", "3 Star", "Boutique", "Resort", "Villa"];
const offerTypes = ["Room", "Food & Beverage", "Spa", "Full Package"];

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-b border-line py-5 first:pt-0 last:border-b-0">
      <h3 className="mb-3 text-sm font-semibold text-ink">{title}</h3>
      {children}
    </div>
  );
}

function Check({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className="flex items-center gap-2.5 py-1 text-sm text-ink-muted">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="h-4 w-4 rounded border-line text-lagoon-700 focus:ring-lagoon-700"
      />
      {label}
    </label>
  );
}

export function FilterSidebar({
  filters,
  onChange,
  banks,
  destinations,
}: {
  filters: OfferFilters;
  onChange: (f: OfferFilters) => void;
  banks: Bank[];
  destinations: Destination[];
}) {
  const toggle = <K extends keyof OfferFilters>(key: K, value: string) => {
    const arr = filters[key] as unknown as string[];
    const next = arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value];
    onChange({ ...filters, [key]: next });
  };

  return (
    <div className="text-ink">
      <div className="flex items-center justify-between pb-4">
        <h2 className="font-display text-lg font-medium">Filters</h2>
        <button
          onClick={() => onChange(defaultFilters)}
          className="text-xs font-semibold text-lagoon-800 hover:underline"
        >
          Clear all
        </button>
      </div>

      <Group title="Destination">
        <select
          value={filters.destination}
          onChange={(e) => onChange({ ...filters, destination: e.target.value })}
          className="w-full rounded-lg border border-line bg-white px-3 py-2 text-sm"
        >
          <option value="">All destinations</option>
          {destinations.map((d) => (
            <option key={d.id} value={d.slug}>{d.name}</option>
          ))}
        </select>
      </Group>

      <Group title="Hotel">
        <input
          type="text"
          value={filters.hotel}
          onChange={(e) => onChange({ ...filters, hotel: e.target.value })}
          placeholder="Search hotel name"
          className="w-full rounded-lg border border-line bg-white px-3 py-2 text-sm"
        />
      </Group>

      <Group title="Bank">
        {banks.map((b) => (
          <Check key={b.id} label={b.name} checked={filters.banks.includes(b.id)} onChange={() => toggle("banks", b.id)} />
        ))}
      </Group>

      <Group title="Card Network">
        {networks.map((n) => (
          <Check key={n} label={n} checked={filters.networks.includes(n)} onChange={() => toggle("networks", n)} />
        ))}
      </Group>

      <Group title="Minimum Discount">
        <div className="flex flex-wrap gap-2">
          {discountSteps.map((d) => (
            <button
              key={d}
              onClick={() => onChange({ ...filters, minDiscount: filters.minDiscount === d ? 0 : d })}
              className={cn(
                "rounded-full border px-3 py-1.5 text-xs font-semibold",
                filters.minDiscount === d
                  ? "border-lagoon-800 bg-lagoon-800 text-white"
                  : "border-line text-ink-muted hover:border-lagoon-700"
              )}
            >
              {d}%+
            </button>
          ))}
        </div>
        <input
          type="range"
          min={0}
          max={50}
          step={5}
          value={filters.minDiscount}
          onChange={(e) => onChange({ ...filters, minDiscount: Number(e.target.value) })}
          className="mt-3 w-full accent-lagoon-800"
        />
      </Group>

      <Group title="Hotel Category">
        {categories.map((c) => (
          <Check key={c} label={c} checked={filters.categories.includes(c)} onChange={() => toggle("categories", c)} />
        ))}
      </Group>

      <Group title="Offer Type">
        {offerTypes.map((t) => (
          <Check key={t} label={t} checked={filters.offerTypes.includes(t)} onChange={() => toggle("offerTypes", t)} />
        ))}
      </Group>

      <Group title="Validity">
        <div className="flex flex-col gap-1">
          {(
            [
              ["all", "All"],
              ["active", "Active"],
              ["ending-soon", "Ending soon"],
              ["starting-soon", "Starting soon"],
            ] as const
          ).map(([value, label]) => (
            <label key={value} className="flex items-center gap-2.5 py-1 text-sm text-ink-muted">
              <input
                type="radio"
                name="validity"
                checked={filters.validity === value}
                onChange={() => onChange({ ...filters, validity: value })}
                className="h-4 w-4 border-line text-lagoon-700 focus:ring-lagoon-700"
              />
              {label}
            </label>
          ))}
        </div>
      </Group>

      <Group title="Conditions">
        <Check
          label="No minimum spend"
          checked={filters.noMinSpend}
          onChange={() => onChange({ ...filters, noMinSpend: !filters.noMinSpend })}
        />
        <Check
          label="Weekday only"
          checked={filters.weekdayOnly}
          onChange={() => onChange({ ...filters, weekdayOnly: !filters.weekdayOnly, weekendOnly: false })}
        />
        <Check
          label="Weekend only"
          checked={filters.weekendOnly}
          onChange={() => onChange({ ...filters, weekendOnly: !filters.weekendOnly, weekdayOnly: false })}
        />
      </Group>
    </div>
  );
}
