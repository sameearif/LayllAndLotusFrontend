"use client";

import { useState, useEffect } from "react";
import { Cormorant_Garamond } from "next/font/google";
import Link from "next/link";
import { useCart } from "@/context/cart-context";
import { useAuth } from "@/context/auth-context";
import { openSearch } from "@/components/search-modal";
import { Search, ShoppingBag, User } from "lucide-react";

const brandWordmark = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal"],
  display: "swap",
});

export function Nav() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { itemCount } = useCart();
  const { user, logout } = useAuth();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className="sticky top-0 z-50 transition-all duration-500"
      style={{
        backgroundColor: isScrolled ? "rgba(252,249,244,0.96)" : "#fcf9f4",
        backdropFilter: isScrolled ? "blur(16px)" : "none",
        borderBottom: "1px solid rgba(0,32,70,0.07)",
        boxShadow: isScrolled ? "0 12px 40px rgba(0,32,70,0.05)" : "none",
      }}
    >
      {/* ── Three-column grid: left links | brand | right links + icons ── */}
      <div
        className="relative flex items-center justify-end px-5 py-[16px] max-w-[1440px] mx-auto md:grid md:px-14"
        style={{ gridTemplateColumns: "1fr auto 1fr" }}
      >

        {/* ── Left: nav links ── */}
        <div className="hidden md:flex items-center gap-10">
          <Link href="/collections/resort" className="nav-lux-link">
            Summer
          </Link>
          <Link href="/collections/mens" className="nav-lux-link">
            The Wardrobe
          </Link>
        </div>

        {/* ── Centre: brand name — true visual anchor ── */}
        <div className="absolute left-1/2 -translate-x-1/2 md:static md:translate-x-0 md:flex md:justify-center md:px-6">
          <Link href="/" aria-label="Layll & Lotus — Home" className="block">
            <span
              className={brandWordmark.className}
              style={{
                fontSize: "24px",
                fontWeight: 600,
                letterSpacing: "0.08em",
                color: "var(--primary)",
                whiteSpace: "nowrap",
                lineHeight: 1,
              }}
            >
              Layll &amp; Lotus
            </span>
          </Link>
        </div>

        {/* ── Right: desktop links/icons, mobile auth only ── */}
        <div className="flex items-center justify-end md:min-w-0">
          <div className="hidden md:flex items-center gap-8">
            <Link href="/technical-specs" className="nav-lux-link">
              Our Story
            </Link>

            <span
              style={{
                width: "1px",
                height: "14px",
                backgroundColor: "var(--primary)",
                opacity: 0.15,
                flexShrink: 0,
              }}
            />

            <div className="flex items-center gap-[18px]">
              <button
                type="button"
                onClick={openSearch}
                className="nav-icon-btn"
                aria-label="Search"
              >
                <Search style={{ width: "15px", height: "15px" }} strokeWidth={1.25} />
              </button>

              {user ? (
                <button
                  type="button"
                  onClick={() => logout()}
                  className="nav-lux-link"
                >
                  Sign Out
                </button>
              ) : (
                <Link href="/auth/login" className="nav-icon-btn" aria-label="Account">
                  <User style={{ width: "15px", height: "15px" }} strokeWidth={1.25} />
                </Link>
              )}

              <Link href="/cart" className="relative nav-icon-btn" aria-label="Shopping bag">
                <ShoppingBag style={{ width: "15px", height: "15px" }} strokeWidth={1.25} />
                {itemCount > 0 && (
                  <span
                    className="absolute flex items-center justify-center rounded-full text-white"
                    style={{
                      top: "-7px",
                      right: "-8px",
                      width: "14px",
                      height: "14px",
                      fontSize: "8px",
                      fontWeight: 600,
                      fontFamily: "var(--font-sans)",
                      backgroundColor: "var(--primary)",
                    }}
                  >
                    {itemCount > 9 ? "9+" : itemCount}
                  </span>
                )}
              </Link>
            </div>
          </div>

          <div className="md:hidden">
            {user ? (
              <button
                type="button"
                onClick={() => logout()}
                className="nav-icon-btn"
                aria-label="Sign out"
              >
                <User style={{ width: "15px", height: "15px" }} strokeWidth={1.25} />
              </button>
            ) : (
              <Link href="/auth/login" className="nav-icon-btn" aria-label="Account">
                <User style={{ width: "15px", height: "15px" }} strokeWidth={1.25} />
              </Link>
            )}
          </div>
        </div>

      </div>
    </header>
  );
}
