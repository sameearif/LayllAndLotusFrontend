import Link from "next/link";

export function Footer() {
  return (
    <footer style={{ backgroundColor: "#f6f3ee", color: "var(--on-surface)" }}>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10 px-8 md:px-12 py-20 max-w-[1440px] mx-auto">

        {/* Col 1 — Brand */}
        <div className="flex flex-col gap-5">
          <Link href="/">
            <span
              className="text-xl"
              style={{
                fontFamily: "var(--font-serif), 'Noto Serif', Georgia, serif",
                color: "var(--primary)",
              }}
            >
              Lyall &amp; Lotus
            </span>
          </Link>
          <p
            className="text-sm font-light leading-relaxed"
            style={{ fontFamily: "var(--font-sans)", color: "var(--secondary)" }}
          >
            © 2026 Lyall &amp; Lotus.<br />Built on the heritage of the loom.
          </p>
        </div>

        {/* Col 2 — Collections */}
        <div className="flex flex-col gap-4">
          <h4
            className="italic"
            style={{ fontFamily: "var(--font-serif)", color: "var(--primary)" }}
          >
            Collections
          </h4>
          {[
            { label: "The Archive", href: "/collections/signature" },
            { label: "Summer 26", href: "/collections/resort" },
            { label: "Linen Edit", href: "/collections/linen" },
            { label: "Men's", href: "/collections/mens" },
            { label: "Women's", href: "/collections/womens" },
          ].map(({ label, href }) => (
            <Link key={label} href={href} className="footer-link text-sm font-light" style={{ color: "var(--secondary)" }}>
              {label}
            </Link>
          ))}
        </div>

        {/* Col 3 — About */}
        <div className="flex flex-col gap-4">
          <h4
            className="italic"
            style={{ fontFamily: "var(--font-serif)", color: "var(--primary)" }}
          >
            About
          </h4>
          {[
            { label: "Our Story", href: "/technical-specs" },
            { label: "Sustainability", href: "#" },
            { label: "The Heritage", href: "/technical-specs" },
            { label: "Care Guide", href: "#" },
          ].map(({ label, href }) => (
            <Link key={label} href={href} className="footer-link text-sm font-light" style={{ color: "var(--secondary)" }}>
              {label}
            </Link>
          ))}
        </div>

        {/* Col 4 — Customer Care */}
        <div className="flex flex-col gap-4">
          <h4
            className="italic"
            style={{ fontFamily: "var(--font-serif)", color: "var(--primary)" }}
          >
            Customer Care
          </h4>
          {[
            { label: "Shipping", href: "#" },
            { label: "Returns", href: "#" },
            { label: "Size Guide", href: "#" },
            { label: "Contact", href: "#" },
          ].map(({ label, href }) => (
            <Link key={label} href={href} className="footer-link text-sm font-light" style={{ color: "var(--secondary)" }}>
              {label}
            </Link>
          ))}

          {/* Social icons (SVG inline) */}
          <div className="flex gap-4 mt-4">
            <a href="#" aria-label="Instagram" className="transition-opacity opacity-60 hover:opacity-100" style={{ color: "var(--secondary)" }}>
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a href="#" aria-label="Email" className="transition-opacity opacity-60 hover:opacity-100" style={{ color: "var(--secondary)" }}>
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <polyline points="2,4 12,14 22,4" />
              </svg>
            </a>
          </div>
        </div>

      </div>

      {/* Bottom strip */}
      <div
        className="px-8 md:px-12 pb-8 pt-5 flex flex-col sm:flex-row justify-between items-center gap-4 max-w-[1440px] mx-auto"
        style={{ borderTop: "1px solid var(--outline-variant)", opacity: 0.65 }}
      >
        <p
          className="text-xs"
          style={{ fontFamily: "var(--font-sans)", letterSpacing: "0.1em" }}
        >
          © 2026 Lyall &amp; Lotus. All rights reserved.
        </p>
        <div className="flex gap-7">
          {["Privacy", "Terms", "Instagram"].map((item) => (
            <Link
              key={item}
              href="#"
              className="footer-link text-xs"
              style={{ fontFamily: "var(--font-sans)", letterSpacing: "0.1em" }}
            >
              {item}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
