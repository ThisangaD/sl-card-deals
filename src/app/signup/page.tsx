"use client";

import { signIn } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Stamp, Eye, EyeOff, UserPlus, Building2, Landmark } from "lucide-react";

export default function SignUpPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "HOTEL" as "HOTEL" | "BANK",
    businessName: "",
    website: "",
    contactEmail: "",
    phoneNumber: "",
  });
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function set(key: string, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data.error || "Registration failed. Please try again.");
      setLoading(false);
      return;
    }

    // Auto sign in after registration
    const result = await signIn("credentials", {
      email: form.email,
      password: form.password,
      redirect: false,
    });

    setLoading(false);

    if (result?.error) {
      setError("Account created but sign-in failed. Please go to Login.");
    } else {
      router.push("/merchant");
      router.refresh();
    }
  }

  return (
    <div className="flex min-h-screen">
      {/* Left decorative panel */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-between p-12 bg-lagoon-900 text-white">
        <Link href="/" className="flex items-center gap-2 font-display text-2xl font-semibold">
          <Stamp className="h-7 w-7 text-turmeric-400" strokeWidth={1.75} />
          CardStays
        </Link>
        <div>
          <h2 className="font-display text-4xl font-bold leading-tight">
            List your offers. Reach more customers.
          </h2>
          <p className="mt-4 text-lagoon-200">
            Join hotels and banks already using CardStays to promote their exclusive card deals to thousands of Sri Lankan travellers.
          </p>
          <ul className="mt-6 space-y-2 text-sm text-lagoon-200">
            <li>✓ Free to list your offers</li>
            <li>✓ Reach credit cardholders actively looking for deals</li>
            <li>✓ Manage and update your offers anytime</li>
            <li>✓ Offers auto-expire after the due date — no cleanup needed</li>
          </ul>
        </div>
        <p className="text-sm text-lagoon-400">© 2025 CardStays Sri Lanka</p>
      </div>

      {/* Right form panel */}
      <div className="flex flex-1 flex-col items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          <Link href="/" className="flex items-center gap-2 font-display text-xl font-semibold text-lagoon-900 lg:hidden mb-8">
            <Stamp className="h-6 w-6 text-turmeric-500" strokeWidth={1.75} />
            CardStays
          </Link>

          <h1 className="font-display text-3xl font-bold text-lagoon-950">Create your account</h1>
          <p className="mt-2 text-sm text-ink-muted">
            Already have an account?{" "}
            <Link href="/login" className="font-semibold text-lagoon-700 hover:text-lagoon-900 underline">
              Sign in
            </Link>
          </p>

          {/* Step indicator */}
          <div className="mt-6 flex items-center gap-2">
            <div className={`h-2 flex-1 rounded-full transition-colors ${step >= 1 ? "bg-lagoon-700" : "bg-line"}`} />
            <div className={`h-2 flex-1 rounded-full transition-colors ${step >= 2 ? "bg-lagoon-700" : "bg-line"}`} />
          </div>
          <p className="mt-2 text-xs text-ink-muted">Step {step} of 2</p>

          {error && (
            <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}

          <form onSubmit={step === 1 ? (e) => { e.preventDefault(); setStep(2); } : handleSubmit} className="mt-6 space-y-4">

            {step === 1 && (
              <>
                <div>
                  <label className="block text-sm font-medium text-ink mb-1.5">I am registering as a</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => set("role", "HOTEL")}
                      className={`flex flex-col items-center gap-2 rounded-xl border-2 p-4 transition ${form.role === "HOTEL" ? "border-lagoon-700 bg-lagoon-50" : "border-line hover:border-lagoon-300"}`}
                    >
                      <Building2 className={`h-6 w-6 ${form.role === "HOTEL" ? "text-lagoon-700" : "text-ink-muted"}`} />
                      <span className="text-sm font-medium">Hotel / Resort</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => set("role", "BANK")}
                      className={`flex flex-col items-center gap-2 rounded-xl border-2 p-4 transition ${form.role === "BANK" ? "border-lagoon-700 bg-lagoon-50" : "border-line hover:border-lagoon-300"}`}
                    >
                      <Landmark className={`h-6 w-6 ${form.role === "BANK" ? "text-lagoon-700" : "text-ink-muted"}`} />
                      <span className="text-sm font-medium">Bank</span>
                    </button>
                  </div>
                </div>

                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-ink mb-1.5">Your Full Name</label>
                  <input id="name" type="text" required value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="John Perera" className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink placeholder-ink-muted/60 outline-none transition focus:border-lagoon-700 focus:ring-2 focus:ring-lagoon-700/10" />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-ink mb-1.5">Email Address</label>
                  <input id="email" type="email" required value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="you@yourbusiness.com" className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink placeholder-ink-muted/60 outline-none transition focus:border-lagoon-700 focus:ring-2 focus:ring-lagoon-700/10" />
                </div>

                <div>
                  <label htmlFor="signup-password" className="block text-sm font-medium text-ink mb-1.5">Password</label>
                  <div className="relative">
                    <input id="signup-password" type={showPass ? "text" : "password"} required minLength={8} value={form.password} onChange={(e) => set("password", e.target.value)} placeholder="Min. 8 characters" className="w-full rounded-xl border border-line bg-white px-4 py-3 pr-11 text-sm text-ink placeholder-ink-muted/60 outline-none transition focus:border-lagoon-700 focus:ring-2 focus:ring-lagoon-700/10" />
                    <button type="button" onClick={() => setShowPass((v) => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted hover:text-ink">
                      {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-xl bg-lagoon-800 px-4 py-3 text-sm font-semibold text-white transition hover:bg-lagoon-700">
                  Continue →
                </button>
              </>
            )}

            {step === 2 && (
              <>
                <div>
                  <label htmlFor="businessName" className="block text-sm font-medium text-ink mb-1.5">
                    {form.role === "HOTEL" ? "Hotel / Resort Name" : "Bank Name"}
                  </label>
                  <input id="businessName" type="text" required value={form.businessName} onChange={(e) => set("businessName", e.target.value)} placeholder={form.role === "HOTEL" ? "e.g. Shangri-La Colombo" : "e.g. Hatton National Bank"} className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink placeholder-ink-muted/60 outline-none transition focus:border-lagoon-700 focus:ring-2 focus:ring-lagoon-700/10" />
                </div>

                <div>
                  <label htmlFor="website" className="block text-sm font-medium text-ink mb-1.5">Website <span className="text-ink-muted font-normal">(optional)</span></label>
                  <input id="website" type="url" value={form.website} onChange={(e) => set("website", e.target.value)} placeholder="https://yourhotel.com" className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink placeholder-ink-muted/60 outline-none transition focus:border-lagoon-700 focus:ring-2 focus:ring-lagoon-700/10" />
                </div>

                <div>
                  <label htmlFor="contactEmail" className="block text-sm font-medium text-ink mb-1.5">Business Contact Email <span className="text-ink-muted font-normal">(optional)</span></label>
                  <input id="contactEmail" type="email" value={form.contactEmail} onChange={(e) => set("contactEmail", e.target.value)} placeholder="reservations@yourhotel.com" className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink placeholder-ink-muted/60 outline-none transition focus:border-lagoon-700 focus:ring-2 focus:ring-lagoon-700/10" />
                </div>

                <div>
                  <label htmlFor="phoneNumber" className="block text-sm font-medium text-ink mb-1.5">Phone Number <span className="text-ink-muted font-normal">(optional)</span></label>
                  <input id="phoneNumber" type="tel" value={form.phoneNumber} onChange={(e) => set("phoneNumber", e.target.value)} placeholder="+94 11 234 5678" className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink placeholder-ink-muted/60 outline-none transition focus:border-lagoon-700 focus:ring-2 focus:ring-lagoon-700/10" />
                </div>

                <div className="flex gap-3">
                  <button type="button" onClick={() => setStep(1)} className="flex-1 rounded-xl border border-line px-4 py-3 text-sm font-semibold text-ink transition hover:bg-lagoon-50">
                    ← Back
                  </button>
                  <button type="submit" disabled={loading} className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-lagoon-800 px-4 py-3 text-sm font-semibold text-white transition hover:bg-lagoon-700 disabled:opacity-60">
                    {loading ? (
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    ) : (
                      <UserPlus className="h-4 w-4" />
                    )}
                    {loading ? "Creating account…" : "Create Account"}
                  </button>
                </div>

                <p className="text-center text-xs text-ink-muted">
                  By creating an account you confirm that all offer information you post is accurate and that you are an authorised representative of the business.
                </p>
              </>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
