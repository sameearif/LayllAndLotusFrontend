import Image from "next/image";
import { Baskervville } from "next/font/google";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const editorialSerif = Baskervville({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
});

const VERANDA_FEATURES = [
  {
    label: "Veranda Shirt",
    href: "/products/the-riviera-linen-shirt",
    image: "/veranda-shirt.png",
    alt: "Veranda shirt",
  },
  {
    label: "Veranda Trouser",
    href: "/products/estate-linen-trouser",
    image: "/veranda-pant.png",
    alt: "Veranda trouser",
  },
] as const;

export function TrendingCarousel() {
  return (
    <section className="bg-surface py-24 md:py-32" style={{ backgroundColor: "var(--surface)" }}>
      <div className="mx-auto max-w-screen-2xl px-8 md:px-12">
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-12">
          <div className="space-y-8 md:col-span-5">
            <span
              className="block text-[11px] font-medium uppercase"
              style={{ fontFamily: "var(--font-sans)", letterSpacing: "0.3em", color: "var(--secondary)" }}
            >
              The Veranda Lore
            </span>

            <h2
              className={`${editorialSerif.className} text-4xl leading-[0.98] md:text-5xl`}
              style={{ color: "var(--on-surface)", letterSpacing: "-0.01em" }}
            >
              Effortless elegance for the discerning eye.
            </h2>

            <p
              className={`${editorialSerif.className} max-w-md leading-[1.55]`}
              style={{ color: "var(--on-surface-variant)", fontSize: "1.12rem", letterSpacing: "0.01em" }}
            >
              Our linen is made to soften, breathe, and age with grace, offering a quiet ease that only grows more
              personal with time, feeling like a family heirloom from the very first wear.
            </p>

            <div className="pt-8">
              <Link
                href="/collections/mens"
                className="group inline-flex items-center gap-4 text-xs uppercase"
                style={{
                  fontFamily: "var(--font-sans)",
                  letterSpacing: "0.2em",
                  color: "var(--primary)",
                }}
              >
                Explore the Veranda
                <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" size={18} strokeWidth={1.5} />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:col-span-7 md:items-end">
            {VERANDA_FEATURES.map((feature, index) => (
              <article key={feature.label} className={`group ${index === 1 ? "md:mb-12" : ""}`}>
                <Link href={feature.href} className="block">
                  <div
                    className="bg-surface-container-low p-4"
                    style={{ backgroundColor: "var(--surface-container-low)" }}
                  >
                    <Image
                      src={feature.image}
                      alt={feature.alt}
                      width={760}
                      height={950}
                      unoptimized
                      className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                    />
                    <div
                      className="mt-4 text-[10px] uppercase"
                      style={{ fontFamily: "var(--font-sans)", letterSpacing: "0.16em", color: "var(--on-surface-variant)" }}
                    >
                      {feature.label}
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
