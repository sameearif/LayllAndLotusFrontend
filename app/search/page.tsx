import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { MobileNav } from "@/components/mobile-nav";
import { searchProducts } from "@/lib/data";
import { ProductCard } from "@/components/product-card";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
} from "@/components/ui/pagination";
import Link from "next/link";

const PRODUCTS_PER_PAGE = 8;

interface PageProps {
  searchParams: Promise<{ q?: string | string[]; page?: string | string[] }>;
}

export default async function SearchPage({ searchParams }: PageProps) {
  const resolved = await searchParams;
  const q = resolved.q;
  const query = (typeof q === "string" ? q : Array.isArray(q) ? q[0] : "").trim();
  const pageParam = resolved.page;
  const page = Math.max(
    1,
    parseInt(typeof pageParam === "string" ? pageParam : Array.isArray(pageParam) ? pageParam[0] || "1" : "1", 10)
  );

  const allProducts = query ? searchProducts(query) : [];
  const totalPages = Math.ceil(allProducts.length / PRODUCTS_PER_PAGE);
  const currentPage = Math.min(page, totalPages || 1);
  const start = (currentPage - 1) * PRODUCTS_PER_PAGE;
  const products = allProducts.slice(start, start + PRODUCTS_PER_PAGE);

  const getPageHref = (pageNum: number) => {
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (pageNum > 1) params.set("page", String(pageNum));
    const queryString = params.toString();
    return `/search${queryString ? `?${queryString}` : ""}`;
  };

  return (
    <div className="bg-[#F7F7F7] min-h-screen text-[#171717] pb-24 font-sans">
      <Nav />
      <main className="border-b border-[#8F928B]">
        <div className="p-8 lg:p-12 border-b border-[#8F928B] bg-[#F7F7F7]">
          <p
            className="mono text-[10px] mb-2 font-bold tracking-widest"
            style={{ color: "var(--accent-earth)" }}
          >
            / SEARCH
          </p>
          <h1 className="text-4xl md:text-5xl font-black tracking-tighter">
            {query ? `"${query}"` : "Search"}
          </h1>
          <p className="text-xs mt-4 max-w-xl normal-case tracking-wide text-[#171717]/70">
            {query
              ? `${allProducts.length} product${allProducts.length !== 1 ? "s" : ""} found`
              : "Enter a search term above to find products."}
          </p>
        </div>

        <div className="p-6 lg:p-10">
          {products.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
              {totalPages > 1 && (
                <div className="mt-12">
                  <Pagination>
                    <PaginationContent className="gap-2">
                      <PaginationItem>
                        <PaginationPrevious
                          href={currentPage > 1 ? getPageHref(currentPage - 1) : "#"}
                          className={
                            currentPage <= 1
                              ? "pointer-events-none opacity-50"
                              : "border-[#8F928B] rounded-none text-[10px]"
                          }
                          aria-disabled={currentPage <= 1}
                        />
                      </PaginationItem>
                      {(() => {
                        const pages: (number | "ellipsis")[] = [];
                        const show = new Set<number>(
                          [1, totalPages, currentPage, currentPage - 1, currentPage + 1].filter(
                            (p) => p >= 1 && p <= totalPages
                          )
                        );
                        const sorted = [...show].sort((a, b) => a - b);
                        for (let i = 0; i < sorted.length; i++) {
                          pages.push(sorted[i]);
                          if (i < sorted.length - 1 && sorted[i + 1] - sorted[i] > 1) {
                            pages.push("ellipsis");
                          }
                        }
                        return pages.map((p, i) =>
                          p === "ellipsis" ? (
                            <PaginationItem key={`ellipsis-${i}`}>
                              <PaginationEllipsis />
                            </PaginationItem>
                          ) : (
                            <PaginationItem key={p}>
                              <PaginationLink
                                href={getPageHref(p)}
                                isActive={p === currentPage}
                                className="border-[#8F928B] rounded-none text-[10px] min-w-9"
                              >
                                {p}
                              </PaginationLink>
                            </PaginationItem>
                          )
                        );
                      })()}
                      <PaginationItem>
                        <PaginationNext
                          href={currentPage < totalPages ? getPageHref(currentPage + 1) : "#"}
                          className={
                            currentPage >= totalPages
                              ? "pointer-events-none opacity-50"
                              : "border-[#8F928B] rounded-none text-[10px]"
                          }
                          aria-disabled={currentPage >= totalPages}
                        />
                      </PaginationItem>
                    </PaginationContent>
                  </Pagination>
                </div>
              )}
            </>
          ) : query ? (
            <div className="py-20 text-center">
              <p className="text-[#45403B] text-sm">No products match your search.</p>
              <Link
                href="/"
                className="mt-4 inline-block text-[10px] font-bold underline hover:no-underline"
              >
                Back to home
              </Link>
            </div>
          ) : (
            <div className="py-20 text-center">
              <p className="text-[#45403B] text-sm">Use the search in the navbar to find products.</p>
              <Link
                href="/"
                className="mt-4 inline-block text-[10px] font-bold underline hover:no-underline"
              >
                Back to home
              </Link>
            </div>
          )}
        </div>
      </main>
      <Footer />
      <MobileNav />
    </div>
  );
}
