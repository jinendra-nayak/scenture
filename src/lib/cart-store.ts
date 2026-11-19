"use client";

import { addLine, isCart, removeLine, setLineNote, setLineQty, type CartLine, type LineKey } from "./cart";
import { createLocalStore } from "./local-store";

const EMPTY: CartLine[] = [];
const store = createLocalStore<CartLine[]>("scenture-cart-v2", EMPTY, isCart);

export const useCartLines = store.useStore;

export const cartActions = {
  add: (item: LineKey & { qty: number; note?: string }) => store.write(addLine(store.read(), item)),
  setQty: (key: LineKey, qty: number) => store.write(setLineQty(store.read(), key, qty)),
  setNote: (key: LineKey, note: string) => store.write(setLineNote(store.read(), key, note)),
  remove: (key: LineKey) => store.write(removeLine(store.read(), key)),
  clear: () => store.write(EMPTY),
};

/* wishlist: just a list of product slugs */
const EMPTY_WISH: string[] = [];
const isWish = (v: unknown): v is string[] => Array.isArray(v) && v.every((s) => typeof s === "string");
const wish = createLocalStore<string[]>("scenture-wishlist-v1", EMPTY_WISH, isWish);

export const useWishlist = wish.useStore;
export const toggleWish = (slug: string) => {
  const cur = wish.read();
  wish.write(cur.includes(slug) ? cur.filter((s) => s !== slug) : [...cur, slug]);
};
