import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { TrendingCarousel } from "@/components/trending-carousel";
import { LimitedEdition } from "@/components/limited-edition";
import { Craftsmanship } from "@/components/craftsmanship";
import { Footer } from "@/components/footer";
import { MobileNav } from "@/components/mobile-nav";

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-hidden" style={{ backgroundColor: "var(--surface)", color: "var(--on-surface)" }}>
      <Nav />
      <Hero />
      <TrendingCarousel />
      <LimitedEdition />
      <Craftsmanship />
      <Footer />
      <MobileNav />
    </div>
  );
}
