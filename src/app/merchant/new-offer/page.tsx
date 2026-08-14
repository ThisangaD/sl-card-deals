"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { ArrowLeft, Save, X } from "lucide-react";

const OFFER_TYPES = ["Room", "Food & Beverage", "Spa", "Full Package", "Activity"];
const APPLICABLE_DAYS = ["All Days", "Weekdays", "Weekends"];

export default function NewOfferPage() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const [hotels, setHotels] = useState<{ id: string; name: string }[]>([]);
  const [banks, setBanks] = useState<{ id: string; name: string }[]>([]);

  const [form, setForm] = useState({
    title: "",
    shortDescription: "",
    hotelId: "",
    bankId: "",
    discountPercent: "",
    offerType: "Room",
    validFrom: "",
    validUntil: "",
    minimumSpend: "",
    maximumDiscount: "",
    applicableDays: "All Days",
    bookingRequirement: "Book directly via the hotel website or reservations hotline.",
    paymentRequirement: "Pay the full amount using your eligible bank card.",
    terms: "",
    sourceName: "",
    sourceUrl: "",
  });

  useEffect(() => {
    // Load hotels and banks for the dropdowns
    Promise.all([
      fetch("/api/merchant/data").then((r) => r.json()),
    ]).then(([data]) => {
      setHotels(data.hotels || []);
      setBanks(data.banks || []);
    });
  }, []);

  if (status === "unauthenticated") {
    router.push("/login");
    return null;
  }

  function set(key: string, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await fetch("/api/merchant/offers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setError(data.error || "Failed to create offer.");
      return;
    }

    setSuccess(true);
    setTimeout(() => router.push("/merchant"), 1500);
  }

  if (success) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <div className="text-5xl mb-4">🎉</div>
          <h2 className="font-display text-2xl font-bold text-lagoon-900">Offer Published!</h2>
          <p className="mt-2 text-ink-muted">Redirecting you back to your dashboard…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex items-center gap-3 mb-8">
          <Link href="/merchant" className="flex items-center gap-1.5 text-sm text-ink-muted hover:text-ink transition">
            <ArrowLeft className="h-4 w-4" /> Back to Dashboard
          </Link>
        </div>

        <h1 className="font-display text-3xl font-bold text-lagoon-950 mb-2">Add New Offer</h1>
        <p className="text-ink-muted mb-8">Fill in the details below. All published offers will appear on the public site immediately.</p>

        {error && (
          <div className="mb-6 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            <X className="h-4 w-4 shrink-0" /> {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Section: Basic Info */}
          <div className="rounded-2xl border border-line bg-white p-6 shadow-sm">
            <h2 className="font-semibold text-ink mb-4">Basic Information</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-ink mb-1.5">Offer Title *</label>
                <input required value={form.title} onChange={(e) => set("title", e.target.value)} placeholder="e.g. 30% off Room Rates for HNB Cardholders" className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink outline-none focus:border-lagoon-700 focus:ring-2 focus:ring-lagoon-700/10 transition" />
              </div>
              <div>
                <label className="block text-sm font-medium text-ink mb-1.5">Short Description *</label>
                <textarea required rows={2} value={form.shortDescription} onChange={(e) => set("shortDescription", e.target.value)} placeholder="A brief sentence summarising the deal…" className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink outline-none focus:border-lagoon-700 focus:ring-2 focus:ring-lagoon-700/10 transition resize-none" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-ink mb-1.5">Offer Type</label>
                  <select value={form.offerType} onChange={(e) => set("offerType", e.target.value)} className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink outline-none focus:border-lagoon-700 transition">
                    {OFFER_TYPES.map((t) => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-ink mb-1.5">Discount % *</label>
                  <input required type="number" min={1} max={100} value={form.discountPercent} onChange={(e) => set("discountPercent", e.target.value)} placeholder="e.g. 30" className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink outline-none focus:border-lagoon-700 focus:ring-2 focus:ring-lagoon-700/10 transition" />
                </div>
              </div>
            </div>
          </div>

          {/* Section: Hotel & Bank */}
          <div className="rounded-2xl border border-line bg-white p-6 shadow-sm">
            <h2 className="font-semibold text-ink mb-4">Hotel & Bank</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-ink mb-1.5">Hotel *</label>
                <select required value={form.hotelId} onChange={(e) => set("hotelId", e.target.value)} className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink outline-none focus:border-lagoon-700 transition">
                  <option value="">Select a hotel…</option>
                  {hotels.map((h) => <option key={h.id} value={h.id}>{h.name}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-ink mb-1.5">Bank *</label>
                <select required value={form.bankId} onChange={(e) => set("bankId", e.target.value)} className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink outline-none focus:border-lagoon-700 transition">
                  <option value="">Select a bank…</option>
                  {banks.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
                </select>
              </div>
            </div>
          </div>

          {/* Section: Validity */}
          <div className="rounded-2xl border border-line bg-white p-6 shadow-sm">
            <h2 className="font-semibold text-ink mb-4">Validity & Conditions</h2>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-ink mb-1.5">Valid From *</label>
                  <input required type="date" value={form.validFrom} onChange={(e) => set("validFrom", e.target.value)} className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink outline-none focus:border-lagoon-700 focus:ring-2 focus:ring-lagoon-700/10 transition" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-ink mb-1.5">Valid Until *</label>
                  <input required type="date" value={form.validUntil} onChange={(e) => set("validUntil", e.target.value)} className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink outline-none focus:border-lagoon-700 focus:ring-2 focus:ring-lagoon-700/10 transition" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-ink mb-1.5">Applicable Days</label>
                  <select value={form.applicableDays} onChange={(e) => set("applicableDays", e.target.value)} className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink outline-none focus:border-lagoon-700 transition">
                    {APPLICABLE_DAYS.map((d) => <option key={d}>{d}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-ink mb-1.5">Maximum Discount (LKR) <span className="font-normal text-ink-muted">(optional)</span></label>
                  <input type="number" min={0} value={form.maximumDiscount} onChange={(e) => set("maximumDiscount", e.target.value)} placeholder="e.g. 25000" className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink outline-none focus:border-lagoon-700 focus:ring-2 focus:ring-lagoon-700/10 transition" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-ink mb-1.5">Minimum Spend (LKR) <span className="font-normal text-ink-muted">(optional)</span></label>
                <input type="number" min={0} value={form.minimumSpend} onChange={(e) => set("minimumSpend", e.target.value)} placeholder="e.g. 10000" className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink outline-none focus:border-lagoon-700 focus:ring-2 focus:ring-lagoon-700/10 transition" />
              </div>
            </div>
          </div>

          {/* Section: Requirements */}
          <div className="rounded-2xl border border-line bg-white p-6 shadow-sm">
            <h2 className="font-semibold text-ink mb-4">Booking Requirements</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-ink mb-1.5">Booking Requirement</label>
                <input value={form.bookingRequirement} onChange={(e) => set("bookingRequirement", e.target.value)} className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink outline-none focus:border-lagoon-700 focus:ring-2 focus:ring-lagoon-700/10 transition" />
              </div>
              <div>
                <label className="block text-sm font-medium text-ink mb-1.5">Payment Requirement</label>
                <input value={form.paymentRequirement} onChange={(e) => set("paymentRequirement", e.target.value)} className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink outline-none focus:border-lagoon-700 focus:ring-2 focus:ring-lagoon-700/10 transition" />
              </div>
              <div>
                <label className="block text-sm font-medium text-ink mb-1.5">Terms & Conditions <span className="font-normal text-ink-muted">(one per line)</span></label>
                <textarea rows={4} value={form.terms} onChange={(e) => set("terms", e.target.value)} placeholder={"Subject to room availability\nNot combinable with other promotions\nBlackout dates may apply"} className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink outline-none focus:border-lagoon-700 focus:ring-2 focus:ring-lagoon-700/10 transition resize-none font-mono" />
              </div>
            </div>
          </div>

          {/* Section: Source */}
          <div className="rounded-2xl border border-line bg-white p-6 shadow-sm">
            <h2 className="font-semibold text-ink mb-1">Source <span className="font-normal text-ink-muted text-sm">(optional)</span></h2>
            <p className="text-xs text-ink-muted mb-4">Link to the official bank page or press release so users can verify the deal.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-ink mb-1.5">Source Name</label>
                <input value={form.sourceName} onChange={(e) => set("sourceName", e.target.value)} placeholder="e.g. HNB Official Promotions Page" className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink outline-none focus:border-lagoon-700 transition" />
              </div>
              <div>
                <label className="block text-sm font-medium text-ink mb-1.5">Source URL</label>
                <input type="url" value={form.sourceUrl} onChange={(e) => set("sourceUrl", e.target.value)} placeholder="https://hnb.net/promotions/..." className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink outline-none focus:border-lagoon-700 transition" />
              </div>
            </div>
          </div>

          <div className="flex gap-3 pb-10">
            <Link href="/merchant" className="flex-1 flex items-center justify-center rounded-xl border border-line px-4 py-3 text-sm font-semibold text-ink hover:bg-gray-100 transition">
              Cancel
            </Link>
            <button type="submit" disabled={loading} className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-lagoon-800 px-4 py-3 text-sm font-semibold text-white hover:bg-lagoon-700 transition disabled:opacity-60">
              {loading ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" /> : <Save className="h-4 w-4" />}
              {loading ? "Publishing…" : "Publish Offer"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
