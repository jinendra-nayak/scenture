import { site } from "./site";
import { formatPrice } from "./format";

/** One ordered line, already resolved from the catalogue. */
export type OrderItem = {
  name: string;
  /** Variant label, omitted for single-price products. */
  option?: string | null;
  fragrance?: string | null;
  unitPrice: number;
  qty: number;
  note?: string;
};

const unitWord = (o?: string | null) => (o && /pack/i.test(o) ? "pack" : "candle");
const money = (n: number) => formatPrice(n) ?? `₹${n}`;

export const lineTotal = (i: OrderItem) => i.unitPrice * i.qty;
export const orderTotal = (items: OrderItem[]) => items.reduce((s, i) => s + lineTotal(i), 0);

function itemBlock(i: OrderItem, label = "Product") {
  const rows = [`${label}: ${i.name}`];
  if (i.option) rows.push(`Option: ${i.option}`);
  if (i.fragrance) rows.push(`Fragrance: ${i.fragrance}`);
  rows.push(`Price per ${unitWord(i.option)}: ${money(i.unitPrice)}`, `Quantity: ${i.qty}`, `Subtotal: ${money(lineTotal(i))}`);
  if (i.note?.trim()) rows.push(`Note: ${i.note.trim()}`);
  return rows.join("\n");
}

export function buildOrderMessage(items: OrderItem[]): string {
  const head = "Hello Scenture! I would like to place an order.";
  const tail = "Please share the ordering and delivery details.";
  if (items.length === 1) return `${head}\n\n${itemBlock(items[0])}\n\n${tail}`;
  const blocks = items.map((i, n) => itemBlock(i, `Product ${n + 1}`)).join("\n\n");
  return `${head}\n\n${blocks}\n\nGrand total: ${money(orderTotal(items))}\n\n${tail}`;
}

export const whatsappUrl = (message?: string) =>
  `https://wa.me/${site.whatsapp}${message ? `?text=${encodeURIComponent(message)}` : ""}`;

export const orderUrl = (items: OrderItem[]) => whatsappUrl(buildOrderMessage(items));

/** Generic enquiry, used by the floating button and contact page. */
export const enquiryUrl = () => whatsappUrl("Hello Scenture! I would like to know more about your candles.");
