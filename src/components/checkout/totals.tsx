import { AnimatedPrice } from "@/components/ui/animated-price";
import type { Totals } from "@/lib/checkout";
import { rupees } from "@/lib/format";

/** Subtotal, shipping and final amount. Unknown shipping is said out loud, never counted as free. */
export function TotalsBlock({ subtotal, shipping, total }: Totals) {
  return (
    <div aria-live="polite">
      <dl className="space-y-2 text-sm">
        <div className="flex justify-between gap-4"><dt className="text-mute">Subtotal</dt><dd className="text-ink"><AnimatedPrice value={subtotal} /></dd></div>
        <div className="flex justify-between gap-4">
          <dt className="text-mute">Shipping</dt>
          <dd className="text-right text-ink">{shipping === null ? "Confirmed on WhatsApp" : shipping === 0 ? "Free" : rupees(shipping)}</dd>
        </div>
      </dl>
      <div className="mt-4 flex items-baseline justify-between gap-4 border-t border-ink/15 pt-4">
        <span className="text-sm text-mute">{shipping === null ? "Total before shipping" : "Total payable"}</span>
        <AnimatedPrice value={total} className="h-card text-3xl text-ink" />
      </div>
    </div>
  );
}
