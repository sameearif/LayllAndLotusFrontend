import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { PRODUCTS } from "@/lib/data";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { MobileNav } from "@/components/mobile-nav";
import { ProductAddToCart } from "@/components/product-add-to-cart";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);
  if (!product) return { title: "Product | Lyall & Lotus" };
  return {
    title: `${product.name} | Lyall & Lotus`,
    description: `${product.name} — $${product.price} — Lyall & Lotus Summer Collection 2025`,
  };
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);
  if (!product) notFound();

  return (
    <div className="min-h-screen" style={{ backgroundColor: "var(--surface)", color: "var(--on-surface)", paddingBottom: "96px" }}>
      <Nav />
      <main className="max-w-[1440px] mx-auto px-8 md:px-12 py-12 md:py-20">

        {/* Breadcrumb */}
        <Link
          href={`/collections/${product.collectionSlug}`}
          className="label-caps mb-10 inline-flex items-center gap-2 hover:opacity-100 transition-opacity"
          style={{ opacity: 0.6 }}
        >
          ← Back to Collection
        </Link>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 mt-4">

          {/* Image */}
          <div className="aspect-[3/4] relative overflow-hidden" style={{ backgroundColor: "var(--surface-container)", borderRadius: "4px" }}>
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
          </div>

          {/* Product info */}
          <div className="flex flex-col py-2">
            <span className="label-caps mb-4">Summer Collection 2025</span>

            <h1
              className="font-headline mb-4 leading-tight"
              style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(1.8rem, 3vw, 2.8rem)" }}
            >
              {product.name}
            </h1>

            <p className="price-tag text-lg mb-8">${product.price}.00</p>

            <div className="h-px mb-8" style={{ backgroundColor: "var(--outline-variant)" }} />

            <p className="font-body leading-relaxed mb-8" style={{ color: "var(--on-surface-variant)" }}>
              {product.description}
            </p>

            <div className="mb-8">
              <p className="label-caps mb-3">Material</p>
              <p className="font-body text-sm" style={{ color: "var(--on-surface-variant)" }}>
                Premium linen & natural fibre blend · Garment washed
              </p>
            </div>

            <ProductAddToCart product={product} />

            <div className="h-px mt-10 mb-8" style={{ backgroundColor: "var(--outline-variant)" }} />

            <div className="grid grid-cols-3 gap-4 text-center">
              {["Free Shipping", "Easy Returns", "Ethically Made"].map((t) => (
                <div key={t}>
                  <p className="label-caps" style={{ fontSize: "10px" }}>{t}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <MobileNav />
    </div>
  );
}
