"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/cart-context";
import { Minus, Plus, X } from "lucide-react";

export function CartContent() {
  const { items, itemCount, removeFromCart, updateQuantity } = useCart();
  const router = useRouter();

  if (itemCount === 0) {
    return (
      <div className="py-24 text-center">
        <p className="font-body mb-8" style={{ color: "var(--on-surface-variant)" }}>
          Your bag is empty.
        </p>
        <Link href="/" className="btn-primary">
          Continue Shopping
        </Link>
      </div>
    );
  }

  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <div>
      {/* Items */}
      <div style={{ borderTop: "1px solid var(--outline-variant)" }}>
        {items.map((item) => (
          <div
            key={item.id}
            className="flex gap-6 py-8"
            style={{ borderBottom: "1px solid var(--outline-variant)" }}
          >
            {/* Image */}
            <div className="w-24 h-32 flex-shrink-0 overflow-hidden" style={{ backgroundColor: "var(--surface-container)", borderRadius: "2px" }}>
              <Image src={item.image} alt={item.name} width={96} height={128} className="w-full h-full object-cover" />
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <Link href={`/products/${item.slug}`} className="font-headline text-base hover:opacity-70 transition-opacity block mb-1" style={{ fontFamily: "var(--font-serif)" }}>
                {item.name}
              </Link>
              <p className="label-caps mb-4" style={{ fontSize: "10px" }}>Size: {item.size}</p>

              {/* Qty controls */}
              <div className="flex items-center gap-1" style={{ border: "1px solid var(--outline-variant)", display: "inline-flex", borderRadius: "2px" }}>
                <button type="button" onClick={() => updateQuantity(item.id, item.quantity - 1)} className="size-9 flex items-center justify-center transition-colors hover:opacity-60" aria-label="Decrease">
                  <Minus className="size-3" strokeWidth={1.5} />
                </button>
                <span className="w-8 text-center font-body text-sm">{item.quantity}</span>
                <button type="button" onClick={() => updateQuantity(item.id, item.quantity + 1)} className="size-9 flex items-center justify-center transition-colors hover:opacity-60" aria-label="Increase">
                  <Plus className="size-3" strokeWidth={1.5} />
                </button>
              </div>
            </div>

            {/* Price + remove */}
            <div className="flex flex-col items-end justify-between py-1">
              <button type="button" onClick={() => removeFromCart(item.id)} className="opacity-40 hover:opacity-80 transition-opacity" aria-label="Remove">
                <X className="size-4" strokeWidth={1.5} />
              </button>
              <p className="price-tag">${(item.price * item.quantity).toLocaleString()}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="mt-10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
        <Link href="/" className="btn-ghost">← Continue Shopping</Link>

        <div className="flex flex-col items-end gap-4">
          <p className="font-body text-sm" style={{ color: "var(--on-surface-variant)" }}>
            Subtotal:{" "}
            <span className="font-headline text-xl" style={{ fontFamily: "var(--font-serif)", color: "var(--on-surface)" }}>
              ${total.toLocaleString()}
            </span>
          </p>
          <button type="button" onClick={() => router.push("/checkout")} className="btn-primary">
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
}
