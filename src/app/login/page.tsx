"use client";

import { useState } from "react";
import Link from "next/link";
import { Stamp, Mail } from "lucide-react";

export default function LoginPage() {
  const [sent, setSent] = useState(false);
  const [email, setEmail] = useState("");

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col items-center justify-center px-4 py-16 text-center">
      <Link href="/" className="mb-6 flex items-center gap-2 font-display text-xl font-semibold text-lagoon-900">
        <Stamp className="h-6 w-6 text-turmeric-500" /> CardStays
      </Link>
      <h1 className="font-display text-2xl font-medium">Sign in</h1>
      <p className="mt-1 text-sm text-ink-muted">Save offers, set alerts, and sync your cards across devices.</p>

      <div className="mt-8 w-full space-y-3">
        <button
          type="button"
          disabled
          title="Demo build — Google sign-in requires OAuth credentials in production"
          className="flex w-full items-center justify-center gap-2 rounded-full border border-line bg-white px-4 py-3 text-sm font-semibold text-ink opacity-60"
        >
          <svg className="h-4 w-4" viewBox="0 0 24 24"><path fill="#EA4335" d="M12 10.2v3.9h5.5c-.24 1.4-1.7 4.1-5.5 4.1-3.3 0-6-2.7-6-6.2s2.7-6.2 6-6.2c1.9 0 3.1.8 3.9 1.5l2.6-2.6C16.9 3 14.7 2 12 2 6.9 2 2.7 6.2 2.7 12S6.9 22 12 22c6.9 0 9.3-4.9 9.3-7.4 0-.5 0-.9-.1-1.3H12z"/></svg>
          Continue with Google
        </button>

        <div className="flex items-center gap-3 text-xs text-ink-muted">
          <span className="h-px flex-1 bg-line" /> or <span className="h-px flex-1 bg-line" />
        </div>

        {sent ? (
          <p className="rounded-xl border border-lagoon-100 bg-lagoon-50 px-4 py-3 text-sm text-lagoon-800">
            Check {email} for a sign-in link. (Demo build — no email is actually sent.)
          </p>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="flex items-center gap-2"
          >
            <div className="flex flex-1 items-center gap-2 rounded-full border border-line bg-white px-4 py-3">
              <Mail className="h-4 w-4 text-ink-muted" />
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full bg-transparent text-sm outline-none"
              />
            </div>
            <button type="submit" className="rounded-full bg-lagoon-800 px-5 py-3 text-sm font-semibold text-white hover:bg-lagoon-700">
              Send link
            </button>
          </form>
        )}
      </div>

      <p className="mt-8 text-xs text-ink-muted">
        This is a demo authentication screen. Production uses Auth.js with a real Google OAuth
        provider and email magic links, as described in the README.
      </p>
    </div>
  );
}
