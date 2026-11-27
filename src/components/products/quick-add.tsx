"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Plus } from "lucide-react";
import type { Product } from "@/data/types";
import { cartActions } from "@/lib/cart-store";
import { hasChoice } from "@/data/products";
import { useCartUI } from "@/components/cart/cart-provider";
import { buttonClass } from "@/components/ui/button";

/**
 * Card actions. Products with one price and no required choices can be added in one tap or taken straight to
 * checkout; anything that needs a choice (pack size, fragrance) opens the product page.
 */
export function CardActions({ product }: { product: Product }) {
  const { openCart } = useCartUI();
  const router = useRouter();
  const needsChoice = hasChoice(product) || !!product.fragranceOptions;
  const btn = "flex min-h-11 items-center justify-center gap-1.5 border border-ink/80 whitespace-nowrap text-[0.75rem] font-medium uppercase tracking-[0.1em] sm:text-[0.75rem] sm:tracking-[0.14em] text-ink transition-colors hover:bg-ink hover:text-ivory";

  if (needsChoice) {
    return <Link href={`/products/${product.slug}`} className={`${btn} w-full`}>Choose options</Link>;
  }
  const v = product.variants[0];
  return (
    <div className="flex gap-2">
      <button type="button" className={`${btn} min-w-0 flex-1 px-1`} onClick={() => { cartActions.add({ slug: product.slug, variantId: v.id, fragrance: null, qty: 1 }); openCart(); }}>
        <Plus className="hidden size-4 shrink-0 sm:block" strokeWidth={1.6} /> Add to bag
      </button>
      <button type="button" aria-label={`Buy ${product.name} now`} title="Buy now" className={buttonClass("sage", "size-11 min-h-11 shrink-0 px-0")}
        onClick={() => { cartActions.buyNow({ slug: product.slug, variantId: v.id, fragrance: null, qty: 1 }); router.push("/checkout"); }}>
        <ArrowRight className="size-[1.15rem]" strokeWidth={1.6} />
      </button>
    </div>
  );
}
