"use client";

import { useState } from "react";
import { PaymentElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { useCart } from "@/context/cart-context";

interface CheckoutFormProps {
  orderId: string;
}

export function CheckoutForm({ orderId }: CheckoutFormProps) {
  const stripe   = useStripe();
  const elements = useElements();
  const { items } = useCart();
  const [error,       setError]       = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!stripe || !elements) return;
    setError(null);
    setIsProcessing(true);
    const { error: stripeError } = await stripe.confirmPayment({
      elements,
      confirmParams: { return_url: `${window.location.origin}/order-confirmation/${orderId}` },
    });
    if (stripeError) {
      setError(stripeError.message ?? "Payment failed. Please try again.");
      setIsProcessing(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Payment element */}
      <div className="p-6" style={{ border: "1px solid var(--outline-variant)", borderRadius: "2px" }}>
        <p className="label-caps mb-5">Payment Details</p>
        <PaymentElement options={{ layout: "tabs" }} />
      </div>

      {/* Order summary */}
      <div className="p-6" style={{ border: "1px solid var(--outline-variant)", borderRadius: "2px" }}>
        <p className="label-caps mb-5">Order Summary</p>
        <div className="space-y-4">
          {items.map((item) => (
            <div key={item.id} className="flex justify-between items-start">
              <div>
                <p className="font-body text-sm">{item.name}</p>
                <p className="label-caps mt-0.5" style={{ fontSize: "9px" }}>{item.size} × {item.quantity}</p>
              </div>
              <p className="price-tag">${(item.price * item.quantity).toLocaleString()}</p>
            </div>
          ))}
        </div>
        <div className="flex justify-between mt-6 pt-5" style={{ borderTop: "1px solid var(--outline-variant)" }}>
          <span className="font-headline text-base" style={{ fontFamily: "var(--font-serif)" }}>Total</span>
          <span className="font-headline text-base" style={{ fontFamily: "var(--font-serif)" }}>${subtotal.toLocaleString()}</span>
        </div>
      </div>

      {error && <p className="font-body text-sm" style={{ color: "#ae4025" }}>{error}</p>}

      <button
        type="submit"
        disabled={!stripe || !elements || isProcessing}
        className="btn-primary w-full"
        style={{ display: "block", textAlign: "center", opacity: (!stripe || !elements || isProcessing) ? 0.5 : 1 }}
      >
        {isProcessing ? "Processing payment..." : `Pay $${subtotal.toLocaleString()}`}
      </button>
    </form>
  );
}
