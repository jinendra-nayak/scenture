export function formatPrice(n: number | null | undefined) {
  if (n == null) return null;
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);
}

export const rupees = (n: number) => formatPrice(n) ?? "";
