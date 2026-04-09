import Image from "next/image";
import { Baskervville } from "next/font/google";
import Link from "next/link";

const heroDisplay = Baskervville({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
});

export function Hero() {
  return (
    <section className="relative w-full overflow-hidden" style={{ height: "100vh", minHeight: "640px" }}>
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero-bg.png"
          alt="Hero background for the summer collection"
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
      </div>

      {/* Subtle full-frame overlay for centered text legibility */}
      <div
        className="absolute inset-0 z-10"
        style={{ background: "linear-gradient(to bottom, rgba(8, 12, 20, 0.18) 0%, rgba(8, 12, 20, 0.38) 100%)" }}
      />

      {/* Centered content */}
      <div
        className="relative z-20 flex h-full flex-col items-center justify-center px-8 text-center md:px-16 lg:px-24"
        style={{
          background:
            "radial-gradient(circle at center, rgba(7, 12, 20, 0.66) 0%, rgba(7, 12, 20, 0.5) 20%, rgba(7, 12, 20, 0.26) 40%, rgba(7, 12, 20, 0.08) 56%, rgba(7, 12, 20, 0) 70%)",
        }}
      >
        <span
          className="mb-2 text-white/95 uppercase"
          style={{ fontFamily: "var(--font-sans)", fontSize: "11px", fontWeight: 500, letterSpacing: "0.3em" }}
        >
          Summer Lore 2026
        </span>

        <span
          aria-hidden="true"
          className="mb-8 block h-px w-16 bg-white/80"
        />

        <h1
          className={`${heroDisplay.className} mb-7 text-white uppercase leading-none`}
          style={{
            fontSize: "clamp(2rem, 5vw, 3.6rem)",
            fontWeight: 400,
            maxWidth: "820px",
            letterSpacing: "0.18em",
            textShadow: "0 18px 42px rgba(0, 0, 0, 0.42)",
          }}
        >
          IN QUIETUDE
        </h1>

        <p
          className={`${heroDisplay.className} mb-10 text-white/95 leading-[1.55]`}
          style={{
            fontSize: "clamp(1.05rem, 1.8vw, 1.3rem)",
            fontWeight: 400,
            letterSpacing: "0.01em",
            maxWidth: "620px",
            textShadow: "0 12px 30px rgba(0, 0, 0, 0.34)",
          }}
        >
          Considered silhouettes in the world&apos;s finest natural fibres.
          For a life lived gently, luxuriously, in the warmth of the sun.
        </p>

        <div>
          <Link
            href="/collections/mens"
            className="inline-block text-white text-xs font-medium uppercase px-9 py-4 transition-transform active:scale-95"
            style={{
              fontFamily: "var(--font-sans)",
              letterSpacing: "0.2em",
              backgroundColor: "var(--primary)",
              border: "1px solid var(--primary)",
            }}
          >
            Explore Collection
          </Link>
        </div>
      </div>
    </section>
  );
}
