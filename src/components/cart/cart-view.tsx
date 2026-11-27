"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { TotalsBlock } from "@/components/checkout/totals";
import { CheckoutSkeleton } from "@/components/checkout/checkout-shell";
import { lineId } from "@/lib/cart";
import { totalsFor } from "@/lib/checkout";
import { useHydrated } from "@/lib/checkout-store";
import { rupees } from "@/lib/format";
import { site } from "@/lib/site";
import { AnimatePresence } from "motion/react";
import { ArrowRight } from "lucide-react";
import { CartLineItem } from "./cart-line-item";
import { useCart } from "./use-cart";

export function CartView() {
  const { resolved, total, count } = useCart();
  const hydrated = useHydrated();

  if (!hydrated) return <CheckoutSkeleton />;

  if (resolved.length === 0) {
    return (
      <div className="flex flex-col items-center py-24 text-center">
        <ShoppingBag className="size-10 text-sage" strokeWidth={1} />
        <p className="h-card mt-5 text-3xl text-ink">Your bag is empty</p>
        <p className="mt-2 text-mute">Browse the collection and add a candle you love.</p>
        <ButtonLink href="/shop" className="mt-8">Shop candles</ButtonLink>
      </div>
    );
  }

  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
      <ul className="lg:col-span-7">
        <AnimatePresence initial={false}>{resolved.map((r) => <CartLineItem key={lineId(r.line)} r={r} size="lg" />)}</AnimatePresence>
      </ul>
      <aside className="h-fit border border-ink/15 bg-cream/50 p-6 sm:p-8 lg:sticky lg:top-28 lg:col-span-5">
        <h2 className="h-card text-2xl text-ink">Order summary</h2>
        <ul className="mt-6 space-y-2 text-sm">
          {resolved.map((r) => (
            <li key={lineId(r.line)} className="flex justify-between gap-4">
              <span className="text-mute">{r.product.name} × {r.line.qty}</span>
              <span className="shrink-0 text-ink">{rupees(r.total)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-5 border-t border-ink/15 pt-5"><TotalsBlock {...totalsFor(total, site.shippingFee)} /></div>
        <p className="mt-3 text-xs leading-relaxed text-mute">
          {count} item{count === 1 ? "" : "s"} in your bag. Next, add your delivery details and review the order before sending it on WhatsApp.
        </p>
        <ButtonLink href="/checkout" variant="sage" className="group shine mt-6 w-full px-3">
          Proceed to checkout <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
        </ButtonLink>
        <Link href="/shop" className="mt-2 flex min-h-11 items-center justify-center text-sm underline underline-offset-4 hover:text-sage-deep">Continue shopping</Link>
      </aside>
    </div>
  );
}
