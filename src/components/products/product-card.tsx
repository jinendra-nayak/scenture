import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/types";
import { collectionBySlug } from "@/data/collections";
import { hasChoice, minPrice } from "@/data/products";
import { rupees } from "@/lib/format";
import { cn } from "@/lib/utils";
import { CardActions } from "./quick-add";
import { WishlistButton } from "./wishlist-button";

export function ProductCard({ product, priority = false, className }: { product: Product; priority?: boolean; className?: string }) {
  const [a, b] = product.images;
  return (
    <article className={cn("group flex h-full flex-col", className)}>
      <div className="relative">
        <Link href={`/products/${product.slug}`} className="relative block aspect-[4/5] overflow-hidden bg-sand" aria-label={`View ${product.name}`}>
          {a && (
            <Image
              src={a.src} alt={a.alt} fill priority={priority}
              sizes="(min-width:1280px) 22vw, (min-width:768px) 30vw, 50vw"
              className={cn("object-cover transition-[transform,opacity] duration-[1100ms] ease-out", b ? "group-hover:scale-[1.04] group-hover:opacity-0" : "group-hover:scale-[1.04]")}
            />
          )}
          {b && (
            <Image
              src={b.src} alt="" fill sizes="(min-width:1280px) 22vw, (min-width:768px) 30vw, 50vw"
              className="scale-[1.04] object-cover opacity-0 transition-[transform,opacity] duration-[1100ms] ease-out group-hover:scale-100 group-hover:opacity-100"
            />
          )}
        </Link>
        <WishlistButton slug={product.slug} name={product.name} className="absolute right-2.5 top-2.5" />
      </div>
      <div className="mt-4 flex flex-1 flex-col">
        <p className="text-[0.75rem] uppercase tracking-[0.2em] text-mute">{collectionBySlug(product.collection)?.name}</p>
        <h3 className="h-card mt-1.5 text-[1.3rem] leading-tight text-ink sm:text-2xl">
          <Link href={`/products/${product.slug}`} className="hover:text-sage-deep">{product.name}</Link>
        </h3>
        <p className="mt-1.5 text-[0.95rem] text-ink">
          {hasChoice(product) && <span className="text-mute">From </span>}{rupees(minPrice(product))}
        </p>
        <div className="mt-4 flex-1 content-end">
          <CardActions product={product} />
        </div>
      </div>
    </article>
  );
}
