"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { WhatsAppOrderLink } from "@/components/whatsapp/order-link";
import { lineId, toOrderItems } from "@/lib/cart";
import { rupees } from "@/lib/format";
import { CartLineItem } from "./cart-line-item";
import { useCart } from "./use-cart";

export function CartView() {
  const { resolved, total, count } = useCart();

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
      <ul className="lg:col-span-7">{resolved.map((r) => <CartLineItem key={lineId(r.line)} r={r} size="lg" />)}</ul>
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
        <div className="mt-5 flex items-baseline justify-between border-t border-ink/15 pt-5">
          <span className="text-sm text-mute">Total · {count} candle{count === 1 ? "" : "s"}/pack{count === 1 ? "" : "s"}</span>
          <span className="h-card text-3xl text-ink">{rupees(total)}</span>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-mute">
          Orders are placed on WhatsApp. Your selection is sent as a message; delivery details and payment are shared there. Nothing is charged on this website.
        </p>
        <WhatsAppOrderLink items={toOrderItems(resolved)} variant="sage" className="mt-6 w-full">Order via WhatsApp</WhatsAppOrderLink>
        <Link href="/shop" className="mt-2 flex min-h-11 items-center justify-center text-sm underline underline-offset-4 hover:text-sage-deep">Continue shopping</Link>
      </aside>
    </div>
  );
}
