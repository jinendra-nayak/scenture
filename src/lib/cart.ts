import type { Product, Variant } from "@/data/types";
import type { OrderItem } from "./whatsapp";

/** What is persisted: ids, quantity and the shopper's note. Names and prices are always read from the catalogue. */
export type CartLine = { slug: string; variantId: string; fragrance: string | null; qty: number; note: string };

export const MAX_QTY = 999;
export const NOTE_MAX = 300;

export const isCart = (v: unknown): v is CartLine[] =>
  Array.isArray(v) &&
  v.every(
    (l) =>
      l && typeof l.slug === "string" && typeof l.variantId === "string" &&
      (l.fragrance === null || typeof l.fragrance === "string") && typeof l.note === "string" &&
      Number.isInteger(l.qty) && l.qty > 0,
  );

/** A positive whole number (digits only), or null. Used for the custom quantity field. */
export function parseQty(input: string): number | null {
  if (!/^\d+$/.test(input.trim())) return null;
  const n = Number(input);
  return n >= 1 && n <= MAX_QTY ? n : null;
}

export type LineKey = Pick<CartLine, "slug" | "variantId" | "fragrance">;
const same = (a: CartLine, k: LineKey) => a.slug === k.slug && a.variantId === k.variantId && a.fragrance === k.fragrance;
const clamp = (n: number) => Math.max(0, Math.min(MAX_QTY, Math.floor(n)));

export function addLine(lines: CartLine[], add: LineKey & { qty: number; note?: string }): CartLine[] {
  const qty = clamp(add.qty);
  if (qty === 0) return lines;
  const note = (add.note ?? "").slice(0, NOTE_MAX);
  const i = lines.findIndex((l) => same(l, add));
  if (i === -1) return [...lines, { slug: add.slug, variantId: add.variantId, fragrance: add.fragrance, qty, note }];
  return lines.map((l, j) => (j === i ? { ...l, qty: clamp(l.qty + qty), note: note || l.note } : l));
}

export function setLineQty(lines: CartLine[], key: LineKey, qty: number): CartLine[] {
  const q = clamp(qty);
  if (q === 0) return lines.filter((l) => !same(l, key));
  return lines.map((l) => (same(l, key) ? { ...l, qty: q } : l));
}

export const setLineNote = (lines: CartLine[], key: LineKey, note: string): CartLine[] =>
  lines.map((l) => (same(l, key) ? { ...l, note: note.slice(0, NOTE_MAX) } : l));

export const removeLine = (lines: CartLine[], key: LineKey) => setLineQty(lines, key, 0);
export const cartCount = (lines: CartLine[]) => lines.reduce((n, l) => n + l.qty, 0);
export const lineId = (k: LineKey) => `${k.slug}:${k.variantId}:${k.fragrance ?? ""}`;

export type ResolvedLine = { line: CartLine; product: Product; variant: Variant; unitPrice: number; total: number };

/** Join persisted lines with the catalogue; lines whose product or variant no longer exists are dropped. */
export function resolveLines(lines: CartLine[], find: (slug: string) => Product | undefined): ResolvedLine[] {
  const out: ResolvedLine[] = [];
  for (const line of lines) {
    const product = find(line.slug);
    const variant = product?.variants.find((v) => v.id === line.variantId);
    if (!product || !variant) continue;
    out.push({ line, product, variant, unitPrice: variant.price, total: variant.price * line.qty });
  }
  return out;
}

export const grandTotal = (r: ResolvedLine[]) => r.reduce((s, x) => s + x.total, 0);

export const toOrderItems = (r: ResolvedLine[]): OrderItem[] =>
  r.map(({ line, product, variant, unitPrice }) => ({
    name: product.name,
    option: product.variants.length > 1 ? variant.label : null,
    fragrance: line.fragrance ?? product.fragrance ?? null,
    unitPrice,
    qty: line.qty,
    note: line.note,
  }));
