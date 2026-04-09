"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import { useAuth } from "@/context/auth-context";
import { useCart } from "@/context/cart-context";
import { CheckoutForm } from "@/components/checkout-form";
import { PhoneInput } from "@/components/phone-input";
import * as api from "@/lib/api";
import type { GuestDetails } from "@/lib/api";
import { ApiError } from "@/lib/api";

const stripePromise = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
  ? loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY)
  : null;

export default function CheckoutPage() {
  const { user, isLoading: authLoading } = useAuth();
  const { itemCount, isLoading: cartLoading } = useCart();
  const router = useRouter();

  const [guestName,       setGuestName]       = useState("");
  const [guestEmail,      setGuestEmail]      = useState("");
  const [guestPhoneE164,  setGuestPhoneE164]  = useState("");
  const [guestPhoneValid, setGuestPhoneValid] = useState(true);
  const [guestConfirmed,  setGuestConfirmed]  = useState(false);
  const [guestDetails,    setGuestDetails]    = useState<GuestDetails | undefined>();

  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [orderId,      setOrderId]      = useState<string | null>(null);
  const [orderError,   setOrderError]   = useState<string | null>(null);
  const isCreatingRef = useRef(false);

  useEffect(() => {
    if (!cartLoading && itemCount === 0 && !clientSecret) router.push("/cart");
  }, [cartLoading, itemCount, clientSecret, router]);

  const readyToOrder =
    !authLoading && !cartLoading && itemCount > 0 && !clientSecret &&
    (!!user || guestConfirmed);

  useEffect(() => {
    if (!readyToOrder || isCreatingRef.current) return;
    isCreatingRef.current = true;
    api.createOrder(guestDetails)
      .then(({ clientSecret: cs, orderId: oid }) => { setClientSecret(cs); setOrderId(oid); })
      .catch((err) => setOrderError(err instanceof ApiError ? err.message : "Failed to create order."))
      .finally(() => { isCreatingRef.current = false; });
  }, [readyToOrder, guestDetails]);

  function handleGuestSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!guestPhoneValid) return;
    setGuestDetails({ name: guestName, email: guestEmail, phone: guestPhoneE164 || undefined });
    setGuestConfirmed(true);
  }

  if (authLoading || cartLoading) return <Shell><LoadingState /></Shell>;

  if (!user && !guestConfirmed) {
    return (
      <Shell>
        <div className="flex-1 px-8 py-16 max-w-lg mx-auto w-full">
          <span className="label-caps mb-3 block">Step 1 of 2</span>
          <h1 className="font-headline mb-10" style={{ fontFamily: "var(--font-serif)", fontSize: "2rem" }}>
            Your Details
          </h1>

          <form onSubmit={handleGuestSubmit} className="space-y-6">
            <div>
              <label className="input-label">Full Name</label>
              <input type="text" required value={guestName} onChange={(e) => setGuestName(e.target.value)} className="input-field" placeholder="Jane Smith" autoComplete="name" />
            </div>
            <div>
              <label className="input-label">Email Address</label>
              <input type="email" required value={guestEmail} onChange={(e) => setGuestEmail(e.target.value)} className="input-field" placeholder="jane@example.com" autoComplete="email" />
            </div>
            <div>
              <label className="input-label">Phone <span style={{ opacity: 0.5 }}>(optional)</span></label>
              <PhoneInput onChange={(e164, valid) => { setGuestPhoneE164(e164); setGuestPhoneValid(valid); }} />
            </div>

            <button type="submit" disabled={!guestPhoneValid} className="btn-primary w-full" style={{ display: "block", textAlign: "center", marginTop: "8px" }}>
              Continue to Payment
            </button>
          </form>

          <div className="mt-8 pt-8 flex justify-between" style={{ borderTop: "1px solid var(--outline-variant)" }}>
            <Link href="/auth/login?redirect=/checkout" className="label-caps hover:opacity-100 transition-opacity" style={{ opacity: 0.6 }}>Sign In Instead</Link>
            <Link href="/auth/register?redirect=/checkout" className="label-caps hover:opacity-100 transition-opacity" style={{ opacity: 0.6 }}>Create Account</Link>
          </div>
        </div>
      </Shell>
    );
  }

  if (!clientSecret && !orderError) return <Shell><LoadingState /></Shell>;

  if (orderError) {
    return (
      <Shell>
        <div className="flex-1 flex items-center justify-center px-8">
          <div className="text-center max-w-sm">
            <span className="label-caps mb-4 block">Checkout Error</span>
            <p className="font-body mb-8" style={{ color: "var(--on-surface-variant)" }}>{orderError}</p>
            <Link href="/cart" className="btn-outline">Return to Bag</Link>
          </div>
        </div>
      </Shell>
    );
  }

  if (!stripePromise) {
    return (
      <Shell>
        <div className="flex-1 flex items-center justify-center px-8">
          <div className="text-center">
            <span className="label-caps mb-4 block">Configuration Error</span>
            <p className="font-body" style={{ color: "var(--on-surface-variant)" }}>Stripe publishable key is not configured.</p>
          </div>
        </div>
      </Shell>
    );
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "var(--surface)", color: "var(--on-surface)" }}>
      <header className="px-8 md:px-12 py-6 flex justify-between items-center" style={{ borderBottom: "1px solid var(--outline-variant)" }}>
        <Link href="/" className="font-headline text-xl italic" style={{ fontFamily: "var(--font-serif)", fontStyle: "italic" }}>Lyall & Lotus</Link>
        <Link href="/cart" className="label-caps hover:opacity-100 transition-opacity" style={{ opacity: 0.6 }}>← Back to Bag</Link>
      </header>

      <main className="flex-1 px-8 py-16 max-w-lg mx-auto w-full">
        <span className="label-caps mb-3 block">{user ? "Step 1 of 1" : "Step 2 of 2"}</span>
        <h1 className="font-headline mb-2" style={{ fontFamily: "var(--font-serif)", fontSize: "2rem" }}>Checkout</h1>
        {!user && guestDetails && (
          <p className="label-caps mb-10" style={{ opacity: 0.6 }}>{guestDetails.name} · {guestDetails.email}</p>
        )}

        <div className="mt-10">
          <Elements
            stripe={stripePromise}
            options={{
              clientSecret: clientSecret!,
              appearance: {
                theme: "flat",
                variables: {
                  colorPrimary: "#5a647c",
                  colorBackground: "#fffcf7",
                  colorText: "#383833",
                  colorDanger: "#ae4025",
                  fontFamily: "'Manrope', sans-serif",
                  borderRadius: "2px",
                },
                rules: {
                  ".Input": { border: "1px solid #bbb9b2", padding: "12px", fontSize: "14px" },
                  ".Input:focus": { border: "1px solid #5a647c", boxShadow: "none" },
                  ".Label": { fontSize: "10px", letterSpacing: "0.25em", textTransform: "uppercase", color: "#65655e", fontWeight: "600" },
                },
              },
            }}
          >
            <CheckoutForm orderId={orderId!} />
          </Elements>
        </div>
      </main>
    </div>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "var(--surface)", color: "var(--on-surface)" }}>
      <header className="px-8 md:px-12 py-6" style={{ borderBottom: "1px solid var(--outline-variant)" }}>
        <Link href="/" className="font-headline text-xl italic" style={{ fontFamily: "var(--font-serif)", fontStyle: "italic" }}>Lyall & Lotus</Link>
      </header>
      <div className="flex-1 flex flex-col">{children}</div>
    </div>
  );
}

function LoadingState() {
  return (
    <div className="flex-1 flex items-center justify-center">
      <p className="label-caps animate-pulse" style={{ opacity: 0.5 }}>Preparing your order...</p>
    </div>
  );
}
