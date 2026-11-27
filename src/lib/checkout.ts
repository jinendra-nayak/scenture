/** Pure checkout logic: customer details, validation, totals and the order record. No React, no storage. */
import type { CartLine } from "./cart";
import type { OrderItem } from "./whatsapp";

export type Customer = {
  name: string;
  mobile: string;
  email: string;
  house: string;
  street: string;
  landmark: string;
  city: string;
  state: string;
  pin: string;
  instructions: string;
  notes: string;
};
export type Field = keyof Customer;

export const EMPTY_CUSTOMER: Customer = {
  name: "", mobile: "", email: "", house: "", street: "", landmark: "", city: "", state: "", pin: "", instructions: "", notes: "",
};

export const MAX_LENGTH: Record<Field, number> = {
  name: 60, mobile: 17, email: 100, house: 60, street: 120, landmark: 80, city: 50, state: 50, pin: 6, instructions: 250, notes: 300,
};

/** States and union territories, each with the first digit(s) its PIN codes can start with (India Post zones). */
const PIN_ZONES: Record<string, string> = {
  "Andaman and Nicobar Islands": "7", "Andhra Pradesh": "5", "Arunachal Pradesh": "7", Assam: "7", Bihar: "8",
  Chandigarh: "1", Chhattisgarh: "4", "Dadra and Nagar Haveli and Daman and Diu": "3", Delhi: "1", Goa: "4",
  Gujarat: "3", Haryana: "1", "Himachal Pradesh": "1", "Jammu and Kashmir": "1", Jharkhand: "8", Karnataka: "5",
  Kerala: "6", Ladakh: "1", Lakshadweep: "6", "Madhya Pradesh": "4", Maharashtra: "4", Manipur: "7",
  Meghalaya: "7", Mizoram: "7", Nagaland: "7", Odisha: "7", Puducherry: "56", Punjab: "1", Rajasthan: "3",
  Sikkim: "7", "Tamil Nadu": "6", Telangana: "5", Tripura: "7", "Uttar Pradesh": "2", Uttarakhand: "2",
  "West Bengal": "7",
};
export const STATES = Object.keys(PIN_ZONES).sort((a, b) => a.localeCompare(b));

/** "+91 98765-43210", "09876543210" and "9876543210" all become "9876543210"; anything else is null. */
export function normalizeMobile(input: string): string | null {
  const raw = input.trim();
  if (!/^\+?[\d\s()-]+$/.test(raw)) return null;
  let d = raw.replace(/\D/g, "");
  if (raw.startsWith("+")) {
    if (!d.startsWith("91")) return null;
    d = d.slice(2);
  } else if (d.length === 12 && d.startsWith("91")) d = d.slice(2);
  else if (d.length === 11 && d.startsWith("0")) d = d.slice(1);
  return /^[6-9]\d{9}$/.test(d) && !/^(\d)\1{9}$/.test(d) ? d : null;
}

const WORDS = /^\p{L}[\p{L}\p{M} .'()-]*$/u;
const HAS_TEXT = /[\p{L}\p{N}]/u;

/** One message per field that needs attention. Optional fields only complain when filled in wrongly. */
export function fieldError(field: Field, c: Customer): string | null {
  const v = c[field].trim();
  if (v.length > MAX_LENGTH[field]) return `Please keep this under ${MAX_LENGTH[field]} characters.`;
  switch (field) {
    case "name":
      if (!v) return "Please enter your full name.";
      return v.length >= 2 && WORDS.test(v) ? null : "Use letters only, at least 2 characters.";
    case "mobile":
      if (!v) return "Please enter your mobile number.";
      return normalizeMobile(v) ? null : "Enter a valid 10-digit Indian mobile number (starts with 6–9).";
    case "email":
      return !v || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? null : "This email looks incomplete. Fix it or leave it blank.";
    case "house":
      if (!v) return "Please enter your house or flat number.";
      return HAS_TEXT.test(v) ? null : "Please enter a house or flat number.";
    case "street":
      if (!v) return "Please enter your street or area.";
      return v.length >= 3 && HAS_TEXT.test(v) ? null : "Please add a little more detail (at least 3 characters).";
    case "city":
      if (!v) return "Please enter your city.";
      return v.length >= 2 && WORDS.test(v) ? null : "Enter a valid city name.";
    case "state":
      return Object.hasOwn(PIN_ZONES, v) ? null : "Please choose your state.";
    case "pin":
      if (!v) return "Please enter your PIN code.";
      if (!/^[1-9]\d{5}$/.test(v)) return "PIN code must be 6 digits and cannot start with 0.";
      if (Object.hasOwn(PIN_ZONES, c.state) && !PIN_ZONES[c.state].includes(v[0])) return `This PIN code does not belong to ${c.state}.`;
      return null;
    default:
      return null;
  }
}

export const FIELDS = Object.keys(EMPTY_CUSTOMER) as Field[];
export const invalidFields = (c: Customer) => FIELDS.filter((f) => fieldError(f, c));
export const isComplete = (c: Customer) => invalidFields(c).length === 0;

/** Trimmed values with the mobile number reduced to its 10 digits. */
export function cleanCustomer(c: Customer): Customer {
  const out = Object.fromEntries(FIELDS.map((f) => [f, c[f].trim()])) as Customer;
  out.mobile = normalizeMobile(out.mobile) ?? out.mobile;
  return out;
}

export const addressLines = (c: Customer) =>
  [`${c.house}, ${c.street}`, c.landmark && `Landmark: ${c.landmark}`, `${c.city}, ${c.state} - ${c.pin}`].filter(Boolean) as string[];

export type Totals = { subtotal: number; shipping: number | null; total: number };
export const totalsFor = (subtotal: number, shipping: number | null): Totals => ({ subtotal, shipping, total: subtotal + (shipping ?? 0) });

/** A snapshot of what was sent, so the confirmation page does not change if the catalogue or bag does. */
export type Order = Totals & {
  id: string;
  createdAt: number;
  /** "pending": WhatsApp was opened. "sent": the shopper told us they pressed send. */
  status: "pending" | "sent";
  customer: Customer;
  items: OrderItem[];
  lines: CartLine[];
};

/** Short, readable reference such as SC-261127-7KQ4 (no look-alike characters). */
export function newOrderId(now = new Date()) {
  const abc = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const tail = Array.from(crypto.getRandomValues(new Uint8Array(4)), (n) => abc[n % abc.length]).join("");
  const p = (n: number) => String(n).padStart(2, "0");
  return `SC-${p(now.getFullYear() % 100)}${p(now.getMonth() + 1)}${p(now.getDate())}-${tail}`;
}
