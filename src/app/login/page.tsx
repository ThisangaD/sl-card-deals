"use client";

import { signIn } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Stamp, Eye, EyeOff, LogIn } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    setLoading(false);

    if (result?.error) {
      setError("Invalid email or password. Please try again.");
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
            Sri Lanka's best bank card deals — all in one place.
          </h2>
          <p className="mt-4 text-lagoon-200">
            Sign in to manage your hotel or bank offers and reach thousands of cardholders.
          </p>
        </div>
        <p className="text-sm text-lagoon-400">© 2025 CardStays Sri Lanka</p>
      </div>

      {/* Right form panel */}
      <div className="flex flex-1 flex-col items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <Link href="/" className="flex items-center gap-2 font-display text-xl font-semibold text-lagoon-900 lg:hidden mb-8">
            <Stamp className="h-6 w-6 text-turmeric-500" strokeWidth={1.75} />
            CardStays
          </Link>

          <h1 className="font-display text-3xl font-bold text-lagoon-950">Welcome back</h1>
          <p className="mt-2 text-sm text-ink-muted">
            Don&apos;t have an account?{" "}
            <Link href="/signup" className="font-semibold text-lagoon-700 hover:text-lagoon-900 underline">
              Sign up for free
            </Link>
          </p>

          {error && (
            <div className="mt-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-ink mb-1.5">
                Email address
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@yourbusiness.com"
                className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink placeholder-ink-muted/60 outline-none transition focus:border-lagoon-700 focus:ring-2 focus:ring-lagoon-700/10"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-ink mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPass ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-line bg-white px-4 py-3 pr-11 text-sm text-ink placeholder-ink-muted/60 outline-none transition focus:border-lagoon-700 focus:ring-2 focus:ring-lagoon-700/10"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted hover:text-ink"
                >
                  {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-lagoon-800 px-4 py-3 text-sm font-semibold text-white transition hover:bg-lagoon-700 disabled:opacity-60"
            >
              {loading ? (
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
              ) : (
                <LogIn className="h-4 w-4" />
              )}
              {loading ? "Signing in…" : "Sign In"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
