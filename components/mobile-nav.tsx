"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Search, Heart, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/cart-context";
import { openSearch } from "@/components/search-modal";

export function MobileNav() {
  const pathname = usePathname();
  const { itemCount } = useCart();
  const isHome = pathname === "/";

  return (
    <div
      className="fixed bottom-0 left-0 w-full px-6 py-4 flex justify-between items-center z-[100] md:hidden"
      style={{ backgroundColor: "var(--surface-container)", borderTop: "1px solid var(--outline-variant)" }}
    >
      <Link
        href="/"
        className={`flex flex-col items-center gap-1.5 transition-opacity ${isHome ? "opacity-100" : "opacity-45 hover:opacity-80"}`}
        style={{ color: "var(--primary)" }}
      >
        <Home className="size-[20px]" strokeWidth={1.5} />
        <span className="label-caps" style={{ fontSize: "8px" }}>Home</span>
      </Link>

      <button
        type="button"
        onClick={openSearch}
        className="flex flex-col items-center gap-1.5 opacity-45 hover:opacity-80 transition-opacity bg-transparent border-none"
        style={{ color: "var(--primary)" }}
      >
        <Search className="size-[20px]" strokeWidth={1.5} />
        <span className="label-caps" style={{ fontSize: "8px" }}>Search</span>
      </button>

      <button
        type="button"
        aria-label="Saved"
        disabled
        className="flex flex-col items-center gap-1.5 opacity-25 cursor-not-allowed bg-transparent border-none"
        style={{ color: "var(--primary)" }}
      >
        <Heart className="size-[20px]" strokeWidth={1.5} />
        <span className="label-caps" style={{ fontSize: "8px" }}>Saved</span>
      </button>

      <Link
        href="/cart"
        className="flex flex-col items-center gap-1.5 opacity-45 hover:opacity-80 transition-opacity relative"
        style={{ color: "var(--primary)" }}
      >
        <ShoppingBag className="size-[20px]" strokeWidth={1.5} />
        <span className="label-caps" style={{ fontSize: "8px" }}>Bag</span>
        {itemCount > 0 && (
          <span
            className="absolute -top-1 -right-2 size-4 rounded-full flex items-center justify-center text-white"
            style={{ fontSize: "8px", fontWeight: 700, backgroundColor: "var(--primary)" }}
          >
            {itemCount > 9 ? "9+" : itemCount}
          </span>
        )}
      </Link>
    </div>
  );
}
