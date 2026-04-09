"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/auth-context";
import { ApiError } from "@/lib/api";

export default function LoginPage() {
  const { login } = useAuth();
  const router    = useRouter();
  const [email,    setEmail]    = useState("");
  const [password, setPassword] = useState("");
  const [error,    setError]    = useState<string | null>(null);
  const [loading,  setLoading]  = useState(false);

  function safeRedirect(raw: string | null): string {
    if (raw && raw.startsWith("/") && !raw.startsWith("//")) return raw;
    return "/";
  }
  const redirectTo = safeRedirect(
    typeof window !== "undefined" ? new URLSearchParams(window.location.search).get("redirect") : null
  );

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await login(email, password);
      router.push(safeRedirect(new URLSearchParams(window.location.search).get("redirect")));
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "var(--surface)", color: "var(--on-surface)" }}>
      {/* Minimal header */}
      <header className="px-8 md:px-12 py-6" style={{ borderBottom: "1px solid var(--outline-variant)" }}>
        <Link href="/" className="font-headline text-xl italic" style={{ fontFamily: "var(--font-serif)", fontStyle: "italic" }}>
          Lyall & Lotus
        </Link>
      </header>

      <main className="flex-1 flex items-center justify-center px-6 py-20">
        <div className="w-full max-w-sm">
          <span className="label-caps mb-3 block">Welcome back</span>
          <h1 className="font-headline mb-10" style={{ fontFamily: "var(--font-serif)", fontSize: "2rem" }}>
            Sign In
          </h1>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="input-label">Email Address</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" className="input-field" placeholder="you@example.com" />
            </div>
            <div>
              <label className="input-label">Password</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="current-password" className="input-field" placeholder="••••••••" />
            </div>

            {error && <p className="font-body text-sm" style={{ color: "#ae4025" }}>{error}</p>}

            <button type="submit" disabled={loading} className="btn-primary w-full mt-2" style={{ display: "block", textAlign: "center" }}>
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <div className="mt-10 pt-8 flex justify-between items-center" style={{ borderTop: "1px solid var(--outline-variant)" }}>
            <Link href="/auth/register" className="label-caps hover:opacity-100 transition-opacity" style={{ opacity: 0.6 }}>
              Create Account
            </Link>
            <Link href={redirectTo} className="label-caps hover:opacity-100 transition-opacity" style={{ opacity: 0.6 }}>
              Guest Checkout
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
