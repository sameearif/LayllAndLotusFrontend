"use client";

/**
 * Cart context — backed by the backend API.
 * Guest carts are managed via the `cart_session` HttpOnly cookie set by the backend.
 * On login/register, the backend merges the guest cart into the user cart.
 *
 * API mapping:
 *   addToCart      → POST /api/cart/items
 *   removeFromCart → DELETE /api/cart/items/:id
 *   updateQuantity → PATCH /api/cart/items/:id
 *   initial load   → GET /api/cart
 */

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { Product } from "@/lib/data";
import * as api from "@/lib/api";
import type { CartItem } from "@/lib/api";

interface CartContextValue {
  items: CartItem[];
  itemCount: number;
  isLoading: boolean;
  addToCart: (product: Product, size: string, quantity?: number) => Promise<void>;
  removeFromCart: (itemId: string) => Promise<void>;
  updateQuantity: (itemId: string, quantity: number) => Promise<void>;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchCart = useCallback(async () => {
    try {
      const cart = await api.getCart();
      setItems(cart.items);
    } catch {
      // Fail silently — cart stays empty
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Load cart on mount
  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  // Re-fetch when auth state changes (login/logout merges/resets cart)
  useEffect(() => {
    const handler = () => fetchCart();
    window.addEventListener("auth-changed", handler);
    return () => window.removeEventListener("auth-changed", handler);
  }, [fetchCart]);

  const addToCart = useCallback(
    async (product: Product, size: string, quantity = 1) => {
      // product.id is the SKU (e.g. "ARCH-H-01") — matches backend expectation
      const cart = await api.addCartItem(product.id, size, quantity);
      setItems(cart.items);
    },
    []
  );

  const removeFromCart = useCallback(async (itemId: string) => {
    const cart = await api.removeCartItem(itemId);
    setItems(cart.items);
  }, []);

  const updateQuantity = useCallback(async (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      const cart = await api.removeCartItem(itemId);
      setItems(cart.items);
    } else {
      const cart = await api.updateCartItem(itemId, quantity);
      setItems(cart.items);
    }
  }, []);

  const itemCount = useMemo(
    () => items.reduce((sum, i) => sum + i.quantity, 0),
    [items]
  );

  const value = useMemo(
    () => ({
      items,
      itemCount,
      isLoading,
      addToCart,
      removeFromCart,
      updateQuantity,
    }),
    [items, itemCount, isLoading, addToCart, removeFromCart, updateQuantity]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
