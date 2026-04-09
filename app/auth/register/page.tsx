"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/auth-context";
import { ApiError } from "@/lib/api";

export default function RegisterPage() {
  const { register } = useAuth();
  const router = useRouter();
  const [name,     setName]     = useState("");
  const [email,    setEmail]    = useState("");
  const [password, setPassword] = useState("");
  const [error,    setError]    = useState<string | null>(null);
  const [loading,  setLoading]  = useState(false);

  const redirectTo = typeof window !== "undefined"
    ? new URLSearchParams(window.location.search).get("redirect") ?? "/"
    : "/";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await register(email, password, name || undefined);
      router.push(new URLSearchParams(window.location.search).get("redirect") ?? "/");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "var(--surface)", color: "var(--on-surface)" }}>
      <header className="px-8 md:px-12 py-6" style={{ borderBottom: "1px solid var(--outline-variant)" }}>
        <Link href="/" className="font-headline text-xl italic" style={{ fontFamily: "var(--font-serif)", fontStyle: "italic" }}>
          Lyall & Lotus
        </Link>
      </header>

      <main className="flex-1 flex items-center justify-center px-6 py-20">
        <div className="w-full max-w-sm">
          <span className="label-caps mb-3 block">Join Lyall & Lotus</span>
          <h1 className="font-headline mb-10" style={{ fontFamily: "var(--font-serif)", fontSize: "2rem" }}>
            Create Account
          </h1>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="input-label">Full Name <span style={{ opacity: 0.5 }}>(optional)</span></label>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className="input-field" placeholder="Your name" />
            </div>
            <div>
              <label className="input-label">Email Address</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" className="input-field" placeholder="you@example.com" />
            </div>
            <div>
              <label className="input-label">Password</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={8} autoComplete="new-password" className="input-field" placeholder="Min. 8 characters" />
            </div>

            {error && <p className="font-body text-sm" style={{ color: "#ae4025" }}>{error}</p>}

            <button type="submit" disabled={loading} className="btn-primary w-full mt-2" style={{ display: "block", textAlign: "center" }}>
              {loading ? "Creating account..." : "Create Account"}
            </button>
          </form>

          <div className="mt-10 pt-8 flex justify-between items-center" style={{ borderTop: "1px solid var(--outline-variant)" }}>
            <Link href="/auth/login" className="label-caps hover:opacity-100 transition-opacity" style={{ opacity: 0.6 }}>
              Sign In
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
