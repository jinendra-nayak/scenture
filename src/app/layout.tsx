import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";
import { MotionProvider } from "@/components/ui/reveal";
import { SmoothScroll } from "@/components/ui/smooth-scroll";
import { CartProvider } from "@/components/cart/cart-provider";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { FloatingWhatsApp } from "@/components/whatsapp/floating-button";

const display = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600", "700"], style: ["normal", "italic"], variable: "--font-display", display: "swap" });
const body = Jost({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Scenture | Handcrafted Scented Candles", template: "%s | Scenture" },
  description: site.description,
  applicationName: site.name,
  keywords: ["handcrafted candles", "scented candles", "soy wax candles", "bubble candle", "Scenture", "candle gifting", "home décor candles"],
  openGraph: {
    type: "website",
    siteName: site.name,
    title: "Scenture | Make Every Moment Glow",
    description: site.description,
    images: [{ url: "/products/bubble-candle/01.jpg", width: 1350, height: 1800, alt: "Scenture Bubble Candle on a wooden slice" }],
  },
  twitter: { card: "summary_large_image", title: "Scenture | Make Every Moment Glow", description: site.description, images: ["/products/bubble-candle/01.jpg"] },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#586448", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: site.url,
    logo: `${site.url}/brand/logo-tile.jpg`,
    slogan: site.tagline,
    description: site.description,
    telephone: site.phone,
    sameAs: [site.instagram],
    founder: { "@type": "Person", name: site.founder },
  };
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body suppressHydrationWarning className="flex min-h-screen flex-col bg-ivory font-sans text-ink antialiased">
        <a href="#main" className="sr-only z-[80] bg-ink px-4 py-2 text-ivory focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to content</a>
        <MotionProvider>
          <SmoothScroll />
          <CartProvider>
            <AnnouncementBar />
            <Header />
            <main id="main" className="flex-1">{children}</main>
            <Footer />
            <FloatingWhatsApp />
          </CartProvider>
        </MotionProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
