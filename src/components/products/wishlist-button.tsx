"use client";

import { Heart } from "lucide-react";
import { toggleWish, useWishlist } from "@/lib/cart-store";
import { cn } from "@/lib/utils";

export function WishlistButton({ slug, name, className }: { slug: string; name: string; className?: string }) {
  const on = useWishlist().includes(slug);
  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label={on ? `Remove ${name} from wishlist` : `Save ${name} to wishlist`}
      onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleWish(slug); }}
      className={cn("flex size-11 items-center justify-center rounded-full bg-ivory/90 text-ink backdrop-blur transition-colors hover:text-clay", className)}
    >
      <Heart className={cn("size-[1.1rem] transition-colors", on && "fill-clay text-clay")} strokeWidth={1.5} />
    </button>
  );
}
