import type { Metadata } from "next";
import { CheckoutShell } from "@/components/checkout/checkout-shell";
import { ReviewView } from "@/components/checkout/review-view";

export const metadata: Metadata = { title: "Review Order", robots: { index: false } };

export default function ReviewPage() {
  return (
    <CheckoutShell step={2} eyebrow="Almost there" title="Review your order">
      <ReviewView />
    </CheckoutShell>
  );
}
