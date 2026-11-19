import type { Metadata } from "next";
import { CartView } from "@/components/cart/cart-view";

export const metadata: Metadata = { title: "Your Bag", robots: { index: false } };

export default function CartPage() {
  return (
    <div className="mx-auto max-w-[88rem] px-5 pb-24 pt-10 sm:px-8 sm:pt-16">
      <p className="eyebrow">Shopping bag</p>
      <h1 className="h-section mt-4 text-ink">Your bag</h1>
      <div className="mt-10"><CartView /></div>
    </div>
  );
}
