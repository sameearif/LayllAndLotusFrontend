"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { COLLECTIONS } from "@/lib/data";
import { ChevronDown } from "lucide-react";

export function CollectionsDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const close = (e: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) setIsOpen(false);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setIsOpen(false); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen]);

  return (
    <div ref={containerRef} className="relative" onMouseEnter={() => setIsOpen(true)} onMouseLeave={() => setIsOpen(false)}>
      <button
        type="button"
        aria-expanded={isOpen}
        aria-haspopup="true"
        onClick={() => setIsOpen((o) => !o)}
        className="nav-link flex items-center gap-1.5"
      >
        Collections
        <ChevronDown className={`size-3 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} strokeWidth={1.5} />
      </button>

      {isOpen && (
        <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 z-50 min-w-[580px]">
          <div className="overflow-hidden shadow-xl" style={{ backgroundColor: "var(--surface)", border: "1px solid var(--outline-variant)", borderRadius: "4px" }}>
            {/* Header */}
            <div className="px-6 py-5" style={{ borderBottom: "1px solid var(--outline-variant)", backgroundColor: "var(--surface-container-low)" }}>
              <span className="label-caps mb-1 block">Browse</span>
              <h3 className="font-headline text-xl" style={{ fontFamily: "var(--font-serif)" }}>All Collections</h3>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-3">
              {COLLECTIONS.map((col) => (
                <Link
                  key={col.id}
                  href={`/collections/${col.slug}`}
                  onClick={() => setIsOpen(false)}
                  className="dropdown-item flex flex-col p-4"
                  style={{ borderBottom: "1px solid var(--outline-variant)", borderRight: "1px solid var(--outline-variant)" }}
                >
                  <div className="aspect-square mb-3 overflow-hidden" style={{ backgroundColor: "var(--surface-container)", borderRadius: "2px" }}>
                    {col.image ? (
                      <Image src={col.image} alt={col.name} width={160} height={160} className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center" style={{ color: "var(--outline)" }}>—</div>
                    )}
                  </div>
                  <span className="font-headline text-sm" style={{ fontFamily: "var(--font-serif)", color: "var(--on-surface)" }}>{col.name}</span>
                  <span className="label-caps mt-1" style={{ fontSize: "9px" }}>{col.productCount} pieces</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
