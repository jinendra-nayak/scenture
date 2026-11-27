"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useCart } from "@/components/cart/use-cart";
import { lineId } from "@/lib/cart";
import { totalsFor } from "@/lib/checkout";
import { rupees } from "@/lib/format";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { TotalsBlock } from "./totals";

/** Always-visible summary beside the details form; folds into a tap-to-open bar on phones. */
export function OrderSummary() {
  const { resolved, total, count } = useCart();
  const [open, setOpen] = useState(false);
  const totals = totalsFor(total, site.shippingFee);
  return (
    <div className="rounded-card border border-ink/15 bg-cream/50 p-5 sm:p-7">
      <button type="button" aria-expanded={open} aria-controls="summary-body" onClick={() => setOpen((o) => !o)} className="flex min-h-11 w-full items-center justify-between gap-4 lg:hidden">
        <span className="flex items-center gap-2 text-sm text-ink">
          Order summary ({count}) <ChevronDown className={cn("size-4 transition-transform duration-300", open && "rotate-180")} />
        </span>
        <span className="h-card text-xl text-ink">{rupees(totals.total)}</span>
      </button>
      <h2 className="h-card hidden text-2xl text-ink lg:block">Order summary</h2>
      <div id="summary-body" className={cn("grid transition-[grid-template-rows,visibility] duration-500 ease-out lg:visible lg:grid-rows-[1fr]", open ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]")}>
        <div className="overflow-hidden">
          <ul className="space-y-4 py-5">
            {resolved.map((r) => {
              const img = r.product.images[0];
              const detail = [r.product.variants.length > 1 ? r.variant.label : null, r.line.fragrance ?? r.product.fragrance].filter(Boolean).join(" · ");
              return (
                <li key={lineId(r.line)} className="flex gap-3">
                  <span className="relative aspect-[4/5] w-14 shrink-0 overflow-hidden rounded-card bg-sand">
                    {img && <Image src={img.src} alt="" fill sizes="56px" className="object-cover" />}
                  </span>
                  <span className="min-w-0 flex-1 text-sm">
                    <span className="block text-ink">{r.product.name}</span>
                    {detail && <span className="block text-mute">{detail}</span>}
                    <span className="block text-mute">{r.line.qty} × {rupees(r.unitPrice)}</span>
                  </span>
                  <span className="shrink-0 text-sm text-ink">{rupees(r.total)}</span>
                </li>
              );
            })}
          </ul>
          <div className="border-t border-ink/15 pt-4"><TotalsBlock {...totals} /></div>
          <Link href="/cart" className="mt-2 inline-flex min-h-11 items-center text-sm underline underline-offset-4 hover:text-accent">Edit bag</Link>
        </div>
      </div>
    </div>
  );
}
