/**
 * Brand + contact configuration. Phone, WhatsApp and Instagram come from the brand owner (see README).
 * No email address or postal address exists, so none is shown. Env vars can override for staging.
 */
const digits = (s: string) => s.replace(/\D/g, "");

export const site = {
  name: "Scenture",
  tagline: "Make every moment glow.",
  description:
    "Scenture makes handcrafted, hand-poured scented candles that bring warmth, elegance and character to everyday spaces.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  currency: "INR",
  /** Flat delivery charge in ₹. `null` = not decided yet, so the site says it is confirmed on WhatsApp. `0` = free delivery. */
  shippingFee: null as number | null,
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE ?? "+91 9998426581",
  whatsapp: digits(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "919998426581"),
  instagram:
    process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? "https://www.instagram.com/scenture._?bqrl=MWx3eWxjeGdnaW42NA==",
  instagramHandle: "@scenture._",
  founder: "Riya Nayak",
} as const;

export const nav = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Collections", href: "/collections" },
  { label: "Our Story", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const telHref = `tel:${site.phone.replace(/[^\d+]/g, "")}`;
