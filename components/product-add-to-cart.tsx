"use client";

import { useEffect, useRef, useState } from "react";
import type { Product } from "@/lib/data";
import { useCart } from "@/context/cart-context";
import { Button } from "@/components/ui/button";

interface ProductAddToCartProps {
  product: Product;
}

export function ProductAddToCart({ product }: ProductAddToCartProps) {
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [added, setAdded] = useState(false);
  const [cartError, setCartError] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { addToCart } = useCart();

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleAddToCart = async () => {
    if (!selectedSize) return;
    setCartError(null);
    try {
      await addToCart(product, selectedSize);
      setAdded(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setAdded(false), 2000);
    } catch {
      setCartError("Failed to add to cart. Please try again.");
    }
  };

  return (
    <div className="space-y-10">
      <div>
        <p className="text-[10px] font-bold tracking-widest mb-3">SIZE</p>
        <div className="flex gap-2 flex-wrap">
          {product.sizes.map((size) => (
            <button
              key={size}
              type="button"
              onClick={() => setSelectedSize(size)}
              className={`size-12 border text-[10px] font-bold transition-colors ${
                selectedSize === size
                  ? "bg-black text-white border-black"
                  : "border-[#8F928B] hover:bg-black hover:text-white hover:border-black"
              }`}
            >
              {size}
            </button>
          ))}
        </div>
        {!selectedSize && (
          <p className="text-[10px] text-[#45403B] mt-2">
            Select a size to continue
          </p>
        )}
        {cartError && (
          <p className="text-[10px] text-red-600 mt-2 mono">{cartError}</p>
        )}
      </div>
      <div className="pt-4">
      <Button
        onClick={handleAddToCart}
        disabled={!selectedSize}
        className={`w-full max-w-xs py-4 text-[11px] font-bold tracking-[0.2em] rounded-none border transition-all ${
          selectedSize
            ? "bg-black text-white hover:bg-transparent hover:text-black border-black"
            : "bg-neutral-200 text-neutral-400 border-neutral-300 cursor-not-allowed"
        }`}
      >
        {added ? "ADDED TO CART" : "ADD TO CART"}
      </Button>
      </div>
    </div>
  );
}
