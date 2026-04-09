import type { Metadata } from "next";
import { Noto_Serif, Manrope } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/cart-context";
import { AuthProvider } from "@/context/auth-context";
import { SearchProvider } from "@/components/search-provider";

const notoSerif = Noto_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lyall & Lotus | Summer Collection 2025",
  description:
    "Quiet luxury for the sun-drenched life. Lyall & Lotus — Local Roots, Global Reach.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${notoSerif.variable} ${manrope.variable} antialiased`}>
        <AuthProvider>
          <CartProvider>
            <SearchProvider>{children}</SearchProvider>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
