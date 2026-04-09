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

const RIVIERA_FEATURES = [
  {
    label: "Riviera Shirt",
    href: "/products/the-riviera-linen-shirt",
    image: "/riviera-shirt.png",
    alt: "Riviera shirt",
    className: "col-span-12 sm:col-span-7",
  },
  {
    label: "Riviera Trouser",
    href: "/products/estate-linen-trouser",
    image: "/riviera-pant.png",
    alt: "Riviera trouser",
    className: "col-span-12 sm:col-span-5 sm:pt-10 sm:translate-x-2",
  },
] as const;

export function LimitedEdition() {
  return (
    <section className="py-24 md:py-32" style={{ backgroundColor: "var(--surface-container)" }}>
      <div className="mx-auto max-w-[1280px] px-8 md:px-12">
        <div className="grid items-center gap-16 lg:grid-cols-[minmax(0,640px)_minmax(320px,1fr)] lg:gap-20">
          <div className="order-2 lg:order-1">
            <div className="relative">
              <div
                className="absolute -left-5 top-10 hidden h-[65%] w-[38%] lg:block"
                style={{ backgroundColor: "rgba(255,255,255,0.45)" }}
              />

              <div className="relative z-10 grid grid-cols-12 gap-4 md:gap-5">
                {RIVIERA_FEATURES.map((feature) => (
                  <article key={feature.label} className={`${feature.className} group`}>
                    <Link href={feature.href} className="block">
                      <div
                        className="overflow-hidden p-3 md:p-4"
                        style={{ backgroundColor: "var(--surface-container-low)" }}
                      >
                        <Image
                          src={feature.image}
                          alt={feature.alt}
                          width={900}
                          height={1125}
                          className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                        />
                      </div>
                      <span
                        className="mt-4 block text-[10px] uppercase"
                        style={{ fontFamily: "var(--font-sans)", letterSpacing: "0.18em", color: "var(--on-surface-variant)" }}
                      >
                        {feature.label}
                      </span>
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          </div>

          <div className="order-1 space-y-8 lg:order-2 lg:pl-4">
            <p
              className="text-[11px] uppercase"
              style={{ fontFamily: "var(--font-sans)", letterSpacing: "0.3em", color: "var(--secondary)" }}
            >
              The Riviera Lore
            </p>

            <h2
              className={`${editorialSerif.className} text-4xl leading-[0.98] md:text-5xl`}
              style={{ color: "var(--primary)", letterSpacing: "-0.01em" }}
            >
              For Days That Unfold Gently.
            </h2>

            <p
              className={`${editorialSerif.className} max-w-md leading-[1.55]`}
              style={{ color: "var(--on-surface-variant)", fontSize: "1.12rem", letterSpacing: "0.01em" }}
            >
              Inspired by the understated opulence of coastal retreats, this collection captures the essence of summer
              in the Mediterranean. Pieces designed for the transition from a sun-lit terrace to a moonlit dinner.
            </p>

            <div className="pt-4">
              <Link
                href="/collections/mens"
                className="group inline-flex items-center gap-4 text-xs uppercase"
                style={{
                  fontFamily: "var(--font-sans)",
                  letterSpacing: "0.2em",
                  color: "var(--primary)",
                }}
              >
                Explore the Riviera
                <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" size={18} strokeWidth={1.5} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
