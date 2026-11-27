"use client";

import { addLine, isCart, lineId, removeLine, setLineNote, setLineQty, type CartLine, type LineKey } from "./cart";
import { createLocalStore } from "./local-store";

const EMPTY: CartLine[] = [];
const store = createLocalStore<CartLine[]>("scenture-cart-v2", EMPTY, isCart);

export const useCartLines = store.useStore;

export const cartActions = {
  add: (item: LineKey & { qty: number; note?: string }) => store.write(addLine(store.read(), item)),
  /** "Buy now": the line ends up with exactly this quantity, so pressing it twice never doubles an order. */
  buyNow: (item: LineKey & { qty: number; note?: string }) => {
    const added = addLine(store.read(), item);
    store.write(setLineQty(added, item, item.qty));
  },
  /** Take ordered quantities out of the bag, keeping anything added afterwards. */
  subtract: (ordered: CartLine[]) =>
    store.write(
      ordered.reduce((lines, o) => {
        const cur = lines.find((l) => lineId(l) === lineId(o));
        return cur ? setLineQty(lines, o, cur.qty - o.qty) : lines;
      }, store.read()),
    ),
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
