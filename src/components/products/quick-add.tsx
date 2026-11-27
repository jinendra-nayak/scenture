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
  // narrow phone cards use sentence case so the labels always fit
  const btn = buttonClass("solid", "min-h-11 gap-1.5 px-2 text-sm normal-case tracking-normal sm:text-xs sm:uppercase sm:tracking-[0.14em]");

  if (needsChoice) {
    return <Link href={`/products/${product.slug}`} className={`${btn} w-full`}>Choose options</Link>;
  }
  const v = product.variants[0];
  return (
    <div className="flex flex-col gap-2 sm:flex-row">
      <button type="button" className={`${btn} min-w-0 sm:flex-1`} onClick={() => { cartActions.add({ slug: product.slug, variantId: v.id, fragrance: null, qty: 1 }); openCart(); }}>
        <Plus className="hidden size-4 shrink-0 sm:block" strokeWidth={1.6} /> Add to bag
      </button>
      <button type="button" aria-label={`Buy ${product.name} now`} title="Buy now" className={buttonClass("outline", "min-h-11 shrink-0 px-2 text-sm normal-case tracking-normal sm:size-11 sm:px-0")}
        onClick={() => { cartActions.buyNow({ slug: product.slug, variantId: v.id, fragrance: null, qty: 1 }); router.push("/checkout"); }}>
        <span className="sm:hidden">Buy now</span>
        <ArrowRight className="hidden size-[1.15rem] sm:block" strokeWidth={1.6} />
      </button>
    </div>
  );
}
