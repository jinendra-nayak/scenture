import { ShoppingBag } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";

export function EmptyCheckout({ title = "Your bag is empty", text = "Add a candle you love, then come back to check out." }: { title?: string; text?: string }) {
  return (
    <div className="flex flex-col items-center py-20 text-center">
      <ShoppingBag className="size-10 text-accent" strokeWidth={1} />
      <p className="h-card mt-5 text-3xl text-ink">{title}</p>
      <p className="mt-2 text-mute">{text}</p>
      <ButtonLink href="/shop" className="mt-8">Shop candles</ButtonLink>
    </div>
  );
}
