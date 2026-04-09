import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/lib/data";

interface ProductCardProps {
  product: Product;
  variant?: "default" | "carousel";
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/products/${product.slug}`} className="product-card group block">
      <div
        className="aspect-[3/4] overflow-hidden mb-4"
        style={{ backgroundColor: "var(--surface-container)", borderRadius: "4px" }}
      >
        <Image
          src={product.image}
          alt={product.name}
          width={400}
          height={533}
          className="product-card-img w-full h-full object-cover"
        />
      </div>
      <h3
        className="font-headline text-base mb-1"
        style={{ fontFamily: "var(--font-serif)", color: "var(--on-surface)" }}
      >
        {product.name}
      </h3>
      <p className="price-tag">${product.price}.00</p>
    </Link>
  );
}
