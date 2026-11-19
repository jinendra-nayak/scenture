"use client";

import { useMemo } from "react";
import { productBySlug } from "@/data/products";
import { cartCount, grandTotal, resolveLines, toOrderItems } from "@/lib/cart";
import { useCartLines } from "@/lib/cart-store";
import { orderUrl } from "@/lib/whatsapp";

/** Persisted lines joined with the catalogue, plus count, grand total and the WhatsApp order link. */
export function useCart() {
  const lines = useCartLines();
  return useMemo(() => {
    const resolved = resolveLines(lines, productBySlug);
    const total = grandTotal(resolved);
    return {
      resolved,
      count: cartCount(resolved.map((r) => r.line)),
      total,
      whatsappHref: resolved.length ? orderUrl(toOrderItems(resolved)) : null,
    };
  }, [lines]);
}
