import type { Metadata } from "next";
import { CheckoutShell } from "@/components/checkout/checkout-shell";
import { DetailsForm } from "@/components/checkout/details-form";

export const metadata: Metadata = { title: "Checkout", robots: { index: false } };

export default function CheckoutPage() {
  return (
    <CheckoutShell step={1} eyebrow="Checkout" title="Where should it glow?">
      <DetailsForm />
    </CheckoutShell>
  );
}
