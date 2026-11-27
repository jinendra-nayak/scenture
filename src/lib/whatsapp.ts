import { site } from "./site";
import { formatPrice } from "./format";
import { addressLines, type Order } from "./checkout";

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

const money = (n: number) => formatPrice(n) ?? `₹${n}`;
export const lineTotal = (i: OrderItem) => i.unitPrice * i.qty;

function itemBlock(i: OrderItem, n: number) {
  const rows = [`${n}. ${i.name}`];
  if (i.option) rows.push(`   Option: ${i.option}`);
  if (i.fragrance) rows.push(`   Fragrance: ${i.fragrance}`);
  rows.push(`   ${i.qty} × ${money(i.unitPrice)} = ${money(lineTotal(i))}`);
  if (i.note?.trim()) rows.push(`   Note: ${i.note.trim()}`);
  return rows.join("\n");
}

/** The full order as one message: reference, products, amounts and where to deliver. */
export function buildOrderMessage(o: Order): string {
  const c = o.customer;
  const shipping = o.shipping === null ? "To be confirmed" : o.shipping === 0 ? "Free" : money(o.shipping);
  const contact = [`Name: ${c.name}`, `Mobile: +91 ${c.mobile}`, c.email && `Email: ${c.email}`];
  const extras = [c.instructions && `Delivery instructions: ${c.instructions}`, c.notes && `Order notes: ${c.notes}`];
  return [
    `Hello Scenture! I would like to place an order.\nOrder ref: ${o.id}`,
    `*Items*\n${o.items.map((i, n) => itemBlock(i, n + 1)).join("\n")}`,
    [`Subtotal: ${money(o.subtotal)}`, `Shipping: ${shipping}`, `*${o.shipping === null ? "Total (before shipping)" : "Total payable"}: ${money(o.total)}*`].join("\n"),
    `*Customer*\n${contact.filter(Boolean).join("\n")}`,
    `*Deliver to*\n${addressLines(c).join("\n")}`,
    extras.filter(Boolean).join("\n"),
    "Please confirm my order and share payment details.",
  ].filter(Boolean).join("\n\n");
}

export const whatsappUrl = (message?: string) =>
  `https://wa.me/${site.whatsapp}${message ? `?text=${encodeURIComponent(message)}` : ""}`;

export const orderUrl = (order: Order) => whatsappUrl(buildOrderMessage(order));

/** Generic enquiry, used by the floating button and contact page. */
export const enquiryUrl = () => whatsappUrl("Hello Scenture! I would like to know more about your candles.");
