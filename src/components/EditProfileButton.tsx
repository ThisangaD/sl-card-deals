"use client";

import { useState } from "react";
import { Save, X, Pencil } from "lucide-react";

type Profile = {
  businessName: string;
  website?: string | null;
  contactEmail?: string | null;
  phoneNumber?: string | null;
};

export function EditProfileButton({ profile }: { profile: Profile }) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    businessName: profile?.businessName ?? "",
    website: profile?.website ?? "",
    contactEmail: profile?.contactEmail ?? "",
    phoneNumber: profile?.phoneNumber ?? "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  function set(key: string, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);

    const res = await fetch("/api/merchant/profile", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setError(data.error || "Failed to update profile.");
      return;
    }

    setSuccess(true);
    setTimeout(() => {
      setOpen(false);
      setSuccess(false);
      window.location.reload();
    }, 1000);
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="mt-4 w-full flex items-center justify-center gap-1.5 rounded-xl border border-lagoon-700 px-4 py-2 text-sm font-medium text-lagoon-800 hover:bg-lagoon-50 transition"
      >
        <Pencil className="h-3.5 w-3.5" /> Edit Profile
      </button>

      {/* Modal Overlay */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <div className="relative z-10 w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-display text-lg font-bold text-lagoon-950">Edit Business Profile</h2>
              <button onClick={() => setOpen(false)} className="text-ink-muted hover:text-ink transition">
                <X className="h-5 w-5" />
              </button>
            </div>

            {error && (
              <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm text-red-700">{error}</div>
            )}
            {success && (
              <div className="mb-4 rounded-lg border border-green-200 bg-green-50 px-4 py-2 text-sm text-green-700">✓ Profile updated successfully!</div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-ink mb-1.5">Business Name *</label>
                <input required value={form.businessName} onChange={(e) => set("businessName", e.target.value)} className="w-full rounded-xl border border-line bg-white px-4 py-2.5 text-sm text-ink outline-none focus:border-lagoon-700 focus:ring-2 focus:ring-lagoon-700/10 transition" />
              </div>
              <div>
                <label className="block text-sm font-medium text-ink mb-1.5">Website <span className="font-normal text-ink-muted">(optional)</span></label>
                <input type="url" value={form.website} onChange={(e) => set("website", e.target.value)} placeholder="https://" className="w-full rounded-xl border border-line bg-white px-4 py-2.5 text-sm text-ink outline-none focus:border-lagoon-700 focus:ring-2 focus:ring-lagoon-700/10 transition" />
              </div>
              <div>
                <label className="block text-sm font-medium text-ink mb-1.5">Contact Email <span className="font-normal text-ink-muted">(optional)</span></label>
                <input type="email" value={form.contactEmail} onChange={(e) => set("contactEmail", e.target.value)} placeholder="reservations@hotel.com" className="w-full rounded-xl border border-line bg-white px-4 py-2.5 text-sm text-ink outline-none focus:border-lagoon-700 focus:ring-2 focus:ring-lagoon-700/10 transition" />
              </div>
              <div>
                <label className="block text-sm font-medium text-ink mb-1.5">Phone Number <span className="font-normal text-ink-muted">(optional)</span></label>
                <input type="tel" value={form.phoneNumber} onChange={(e) => set("phoneNumber", e.target.value)} placeholder="+94 11 234 5678" className="w-full rounded-xl border border-line bg-white px-4 py-2.5 text-sm text-ink outline-none focus:border-lagoon-700 focus:ring-2 focus:ring-lagoon-700/10 transition" />
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setOpen(false)} className="flex-1 rounded-xl border border-line px-4 py-2.5 text-sm font-medium text-ink hover:bg-gray-50 transition">
                  Cancel
                </button>
                <button type="submit" disabled={loading} className="flex-1 flex items-center justify-center gap-1.5 rounded-xl bg-lagoon-800 px-4 py-2.5 text-sm font-semibold text-white hover:bg-lagoon-700 transition disabled:opacity-60">
                  {loading ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" /> : <Save className="h-4 w-4" />}
                  {loading ? "Saving…" : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
