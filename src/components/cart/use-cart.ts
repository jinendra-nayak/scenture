"use client";

import { useMemo } from "react";
import { productBySlug } from "@/data/products";
import { cartCount, grandTotal, resolveLines } from "@/lib/cart";
import { useCartLines } from "@/lib/cart-store";

/** Persisted lines joined with the catalogue, plus count and subtotal. */
export function useCart() {
  const lines = useCartLines();
  return useMemo(() => {
    const resolved = resolveLines(lines, productBySlug);
    const total = grandTotal(resolved);
    return {
      resolved,
      count: cartCount(resolved.map((r) => r.line)),
      total,
    };
  }, [lines]);
}
