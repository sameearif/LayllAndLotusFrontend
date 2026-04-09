import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { MobileNav } from "@/components/mobile-nav";
import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Our Story | Lyall & Lotus",
  description: "Quiet luxury for the sun-drenched life — the Lyall & Lotus story.",
};

const SECTIONS = [
  {
    num: "01",
    title: "The Heritage",
    body: [
      "Lyall & Lotus was founded with a single conviction: that true luxury is quiet. It does not announce itself — it is felt in the weight of a fabric, the fall of a silhouette, the ease with which a garment moves.",
      "Rooted in the traditions of Mediterranean craftsmanship, each collection is a study in restraint. We source only from family-owned mills that have spent generations perfecting their craft.",
    ],
  },
  {
    num: "02",
    title: "The Fabric",
    body: [
      "Our linen is sourced exclusively from heritage mills in Northern France, where the climate produces the world's most durable and breathable flax fibres. Woven with a slightly open structure to encourage airflow.",
      "Each piece is garment-washed for a soft, lived-in feel from the very first day of summer. No two pieces are identical — the natural variation is part of the story.",
    ],
  },
  {
    num: "03",
    title: "The Craft",
    body: [
      "Every garment passes through the hands of at least three craftspeople before it reaches you. Seams are hand-finished. Buttons are selected individually. Hems are checked under natural light.",
      "We do not chase trends. Our silhouettes are designed to outlast seasons, to be worn and loved across decades — not discarded at the end of a summer.",
    ],
  },
  {
    num: "04",
    title: "Care & Longevity",
    body: [
      "Hand wash or machine wash cold with a gentle cycle. Lay flat or hang to dry in shade. Iron lightly on reverse while slightly damp. Avoid tumble drying — linen softens naturally over time with washing.",
      "Store in a cool, breathable space. Your Lyall & Lotus pieces will become more beautiful with age — this is by design.",
    ],
  },
  {
    num: "05",
    title: "Our Commitment",
    body: [
      "We partner only with suppliers who share our values: transparent supply chains, fair wages, and a genuine respect for the land. Our packaging is compostable. Our dyes are OEKO-TEX certified.",
      "Lyall & Lotus is not fast fashion — it is the opposite. Every piece is made to be loved for a lifetime.",
    ],
  },
];

export default function OurStoryPage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: "var(--surface)", color: "var(--on-surface)", paddingBottom: "96px" }}>
      <Nav />

      <main>
        {/* Hero banner */}
        <div className="relative w-full overflow-hidden" style={{ height: "50vh", minHeight: "320px" }}>
          <Image
            src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=1600&auto=format&fit=crop"
            alt="Our story — fine linen fabric"
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to right, rgba(56,56,51,0.55) 0%, rgba(56,56,51,0.1) 100%)" }} />
          <div className="absolute inset-0 flex items-end px-8 md:px-12 pb-12">
            <div>
              <span className="label-caps mb-3 block" style={{ color: "rgba(255,255,255,0.75)" }}>Lyall & Lotus</span>
              <h1
                className="font-headline text-white"
                style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(2rem, 5vw, 4rem)", fontStyle: "italic" }}
              >
                Our Story
              </h1>
            </div>
          </div>
        </div>

        {/* Sections */}
        <div className="max-w-[1440px] mx-auto px-8 md:px-12 py-20 md:py-28">
          <div className="space-y-0">
            {SECTIONS.map((s) => (
              <section key={s.num}>
                <div className="grid md:grid-cols-12 gap-8 md:gap-16 py-14 md:py-20">
                  <div className="md:col-span-4">
                    <span className="label-caps mb-4 block" style={{ color: "var(--tertiary)" }}>{s.num}</span>
                    <h2
                      className="font-headline"
                      style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(1.5rem, 3vw, 2.2rem)" }}
                    >
                      {s.title}
                    </h2>
                  </div>
                  <div className="md:col-span-8 space-y-5">
                    {s.body.map((para, i) => (
                      <p key={i} className="font-body leading-relaxed" style={{ color: "var(--on-surface-variant)", fontSize: "15px" }}>
                        {para}
                      </p>
                    ))}
                  </div>
                </div>
                <div className="h-px" style={{ backgroundColor: "var(--outline-variant)", opacity: 0.5 }} />
              </section>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-20 text-center">
            <h3
              className="font-headline text-3xl italic mb-8"
              style={{ fontFamily: "var(--font-serif)", fontStyle: "italic" }}
            >
              Ready to discover the collection?
            </h3>
            <Link href="/collections/hoodies" className="btn-primary">
              Shop the Collection
            </Link>
          </div>
        </div>
      </main>

      <Footer />
      <MobileNav />
    </div>
  );
}
