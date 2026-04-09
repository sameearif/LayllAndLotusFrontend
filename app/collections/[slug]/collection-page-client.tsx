"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { Search } from "lucide-react";
import { getProductsByCollection, type Collection } from "@/lib/data";
import { ProductCard } from "@/components/product-card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationPrevious, PaginationNext, PaginationEllipsis } from "@/components/ui/pagination";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { MobileNav } from "@/components/mobile-nav";

const PRODUCTS_PER_PAGE = 8;
const SEARCH_DEBOUNCE_MS = 300;
const PRICE_RANGES = [
  { value: "all",     label: "All prices",  min: undefined, max: undefined },
  { value: "0-199",   label: "Under $200",  min: 0,   max: 199 },
  { value: "200-400", label: "$200 – $400", min: 200, max: 400 },
  { value: "400-600", label: "$400 – $600", min: 400, max: 600 },
  { value: "600+",    label: "Over $600",   min: 600, max: undefined },
];

function buildSearchParams(
  current: Record<string, string | string[] | undefined>,
  updates: Record<string, string | undefined>
): string {
  const params = new URLSearchParams();
  Object.entries({ ...current, ...updates }).forEach(([key, value]) => {
    if (value !== undefined && value !== "" && !Array.isArray(value))
      params.set(key, value);
  });
  return params.toString();
}

interface Props {
  collection: Collection;
  searchParams: Record<string, string | string[] | undefined>;
}

export function CollectionPageClient({ collection, searchParams }: Props) {
  const router   = useRouter();
  const pathname = usePathname();

  const search     = (searchParams.q     as string) || "";
  const priceRange = (searchParams.price as string) || "";
  const page       = Math.max(1, parseInt((searchParams.page as string) || "1", 10));
  const rangeConfig = PRICE_RANGES.find((r) => r.value === priceRange) ?? PRICE_RANGES[0];

  const filtered = useMemo(
    () => getProductsByCollection(collection.slug, { search: search || undefined, minPrice: rangeConfig.min, maxPrice: rangeConfig.max }),
    [collection.slug, search, rangeConfig.min, rangeConfig.max]
  );

  const totalPages  = Math.ceil(filtered.length / PRODUCTS_PER_PAGE);
  const currentPage = Math.min(page, totalPages || 1);
  const paginated   = useMemo(() => {
    const start = (currentPage - 1) * PRODUCTS_PER_PAGE;
    return filtered.slice(start, start + PRODUCTS_PER_PAGE);
  }, [filtered, currentPage]);

  const updateParams = useCallback(
    (updates: Record<string, string | undefined>) => {
      const query = buildSearchParams({ q: search, price: priceRange, page: "1" }, { ...updates, page: updates.page ?? "1" });
      router.push(`${pathname}${query ? `?${query}` : ""}`);
    },
    [pathname, router, search, priceRange]
  );

  const [searchInput, setSearchInput] = useState(search);
  useEffect(() => { setSearchInput(search); }, [search]);
  useEffect(() => {
    if (searchInput === "") { if (search !== "") updateParams({ q: undefined }); return; }
    const t = setTimeout(() => { if (search !== searchInput) updateParams({ q: searchInput }); }, SEARCH_DEBOUNCE_MS);
    return () => clearTimeout(t);
  }, [searchInput, search, updateParams]);

  const getPageHref = (p: number) => {
    const params = new URLSearchParams();
    if (search)     params.set("q", search);
    if (priceRange) params.set("price", priceRange);
    if (p > 1)      params.set("page", String(p));
    const q = params.toString();
    return `${pathname}${q ? `?${q}` : ""}`;
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: "var(--surface)", color: "var(--on-surface)", paddingBottom: "96px" }}>
      <Nav />

      {/* Collection header */}
      <div className="px-8 md:px-12 pt-16 pb-14 max-w-[1440px] mx-auto" style={{ borderBottom: "1px solid var(--outline-variant)" }}>
        <span className="label-caps mb-3 block">Collection</span>
        <h1 className="font-headline mb-3" style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(2.5rem,6vw,4.5rem)", lineHeight: 1 }}>
          {collection.name}
        </h1>
        <p className="font-body max-w-xl mt-4 leading-relaxed" style={{ color: "var(--on-surface-variant)" }}>
          {collection.description}
        </p>
      </div>

      {/* Toolbar */}
      <div className="px-8 md:px-12 py-5 max-w-[1440px] mx-auto flex flex-col sm:flex-row gap-4 items-stretch sm:items-center justify-between" style={{ borderBottom: "1px solid var(--outline-variant)", backgroundColor: "var(--surface-container-low)" }}>
        <div className="flex-1 max-w-xs relative flex items-center gap-3">
          <Search className="size-4 flex-shrink-0" style={{ color: "var(--outline)" }} strokeWidth={1.5} />
          <input
            type="search"
            placeholder="Search pieces..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="flex-1 bg-transparent border-none outline-none font-body text-sm pb-1"
            style={{ borderBottom: "1px solid var(--outline-variant)", color: "var(--on-surface)" }}
          />
        </div>
        <Select value={priceRange || "all"} onValueChange={(v) => updateParams({ price: v === "all" ? undefined : v })}>
          <SelectTrigger className="w-[180px] font-body text-xs rounded-none" style={{ borderColor: "var(--outline-variant)" }}>
            <SelectValue placeholder="Price" />
          </SelectTrigger>
          <SelectContent>
            {PRICE_RANGES.map((r) => (
              <SelectItem key={r.value} value={r.value} className="font-body text-xs">{r.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Count */}
      <div className="px-8 md:px-12 py-4 max-w-[1440px] mx-auto" style={{ borderBottom: "1px solid var(--outline-variant)" }}>
        <p className="label-caps" style={{ fontSize: "10px" }}>{filtered.length} {filtered.length === 1 ? "piece" : "pieces"}</p>
      </div>

      {/* Product grid */}
      <div className="px-8 md:px-12 py-12 max-w-[1440px] mx-auto">
        {paginated.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-14">
            {paginated.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        ) : (
          <div className="py-24 text-center">
            <p className="font-body mb-6" style={{ color: "var(--on-surface-variant)" }}>No pieces match your filters.</p>
            <button type="button" onClick={() => updateParams({ q: undefined, price: undefined })} className="btn-ghost">
              Clear filters
            </button>
          </div>
        )}

        {totalPages > 1 && (
          <div className="mt-16">
            <Pagination>
              <PaginationContent className="gap-1">
                <PaginationItem>
                  <PaginationPrevious href={currentPage > 1 ? getPageHref(currentPage - 1) : "#"} className={currentPage <= 1 ? "pointer-events-none opacity-30" : ""} aria-disabled={currentPage <= 1} />
                </PaginationItem>
                {(() => {
                  const pages: (number | "ellipsis")[] = [];
                  const show = new Set([1, totalPages, currentPage, currentPage - 1, currentPage + 1].filter((p) => p >= 1 && p <= totalPages));
                  const sorted = [...show].sort((a, b) => a - b);
                  for (let i = 0; i < sorted.length; i++) {
                    pages.push(sorted[i]);
                    if (i < sorted.length - 1 && sorted[i + 1] - sorted[i] > 1) pages.push("ellipsis");
                  }
                  return pages.map((p, i) =>
                    p === "ellipsis" ? (
                      <PaginationItem key={`el-${i}`}><PaginationEllipsis /></PaginationItem>
                    ) : (
                      <PaginationItem key={p}>
                        <PaginationLink href={getPageHref(p)} isActive={p === currentPage}>{p}</PaginationLink>
                      </PaginationItem>
                    )
                  );
                })()}
                <PaginationItem>
                  <PaginationNext href={currentPage < totalPages ? getPageHref(currentPage + 1) : "#"} className={currentPage >= totalPages ? "pointer-events-none opacity-30" : ""} aria-disabled={currentPage >= totalPages} />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </div>
        )}
      </div>

      <Footer />
      <MobileNav />
    </div>
  );
}
