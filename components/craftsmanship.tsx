import Image from "next/image";
import { Baskervville } from "next/font/google";
import Link from "next/link";

const editorialSerif = Baskervville({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
});

export function Craftsmanship() {
  return (
    <section
      className="relative py-36 md:py-48 overflow-hidden"
      style={{ backgroundColor: "#00091b", color: "#ffffff" }}
    >
      {/* Faded textile texture background */}
      <div className="absolute inset-0 opacity-[0.12]">
        <Image
          src="/threaded-in-time.png"
          alt="Woven textile background"
          fill
          className="object-cover"
          sizes="100vw"
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-10 md:px-12 text-center">
        <h2
          className={`${editorialSerif.className} mb-10 leading-[0.98]`}
          style={{
            fontSize: "clamp(2.2rem, 5vw, 3.6rem)",
            fontWeight: 400,
            letterSpacing: "-0.01em",
            color: "#ffffff",
          }}
        >
          Threaded in Time.
        </h2>

        <p
          className={`${editorialSerif.className} mb-12 leading-[1.55]`}
          style={{
            fontSize: "1.12rem",
            letterSpacing: "0.01em",
            color: "rgba(255,255,255,0.70)",
            maxWidth: "620px",
            margin: "0 auto 3rem",
          }}
        >
          Lyall &amp; Lotus was built on a reverence for the art of weaving. Each thread reflects a tradition of
          patience, precision, and quiet confidence, where true luxury is found not in excess, but in a cloth made
          right.
        </p>

        <div className="w-20 h-px mx-auto mb-10" style={{ backgroundColor: "rgba(255,255,255,0.25)" }} />

        <Link
          href="/technical-specs"
          className="inline-block text-xs font-medium uppercase transition-colors"
          style={{
            fontFamily: "var(--font-sans)",
            letterSpacing: "0.2em",
            color: "rgba(255,255,255,0.75)",
          }}
        >
          Discover Our Roots
        </Link>
      </div>
    </section>
  );
}
