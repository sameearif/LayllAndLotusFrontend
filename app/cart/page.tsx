import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { MobileNav } from "@/components/mobile-nav";
import { CartContent } from "@/components/cart-content";

export const metadata = {
  title: "Your Bag | Lyall & Lotus",
  description: "Review your selected pieces before checkout.",
};

export default function CartPage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: "var(--surface)", color: "var(--on-surface)", paddingBottom: "96px" }}>
      <Nav />
      <main className="max-w-4xl mx-auto px-8 md:px-12 py-16 md:py-20">
        <span className="label-caps mb-4 block">Shopping Bag</span>
        <h1
          className="font-headline mb-12"
          style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(2rem, 4vw, 3rem)" }}
        >
          Your Selection
        </h1>
        <CartContent />
      </main>
      <Footer />
      <MobileNav />
    </div>
  );
}
