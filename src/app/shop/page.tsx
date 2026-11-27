import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopBrowser } from "@/components/products/shop-browser";

export const metadata: Metadata = {
  title: "Shop Candles",
  description: "Shop every Scenture candle: Noor Collection, Christmas Collection and Signature candles. Choose your fragrance and quantity, then check out and confirm your order on WhatsApp.",
};

export default function ShopPage() {
  return (
    <div className="mx-auto max-w-[88rem] px-5 pb-24 pt-10 sm:px-8 sm:pt-16">
      <p className="eyebrow">The collection</p>
      <h1 className="h-section mt-4 text-ink">Shop all candles</h1>
      <div className="mt-10">
        <Suspense fallback={<div className="h-96 animate-pulse bg-cream/60" aria-label="Loading candles" />}>
          <ShopBrowser />
        </Suspense>
      </div>
    </div>
  );
}
