import type { Metadata } from "next";
import { CartView } from "@/components/cart/cart-view";
import { CheckoutShell } from "@/components/checkout/checkout-shell";

export const metadata: Metadata = { title: "Your Bag", robots: { index: false } };

export default function CartPage() {
  return (
    <CheckoutShell step={0} eyebrow="Shopping bag" title="Your bag">
      <CartView />
    </CheckoutShell>
  );
}
