"use client";

import { useMemo, useState } from "react";
import type { Product } from "@/data/types";
import { NOTE_MAX } from "@/lib/cart";
import { cartActions } from "@/lib/cart-store";
import { rupees } from "@/lib/format";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { QtyStepper } from "@/components/cart/qty-stepper";
import { useCartUI } from "@/components/cart/cart-provider";
import { WhatsAppOrderLink } from "@/components/whatsapp/order-link";
import { WishlistButton } from "./wishlist-button";

const QUICK = [1, 2, 3, 5];

/** Variant + fragrance + quantity + note. Live subtotal. Adds to the bag or orders straight on WhatsApp. */
export function AddToCart({ product, sticky = false }: { product: Product; sticky?: boolean }) {
  const { openCart } = useCartUI();
  const multi = product.variants.length > 1;
  const [variantId, setVariantId] = useState(product.variants[0].id);
  const [fragrance, setFragrance] = useState<string | null>(null);
  const [qty, setQty] = useState(1);
  const [note, setNote] = useState("");

  const variant = product.variants.find((v) => v.id === variantId) ?? product.variants[0];
  const needsFragrance = !!product.fragranceOptions && fragrance === null;
  const subtotal = variant.price * qty;
  const unit = /pack/i.test(variant.label) ? "pack" : "candle";

  const item = useMemo(
    () => ({
      name: product.name,
      option: multi ? variant.label : null,
      fragrance: fragrance ?? product.fragrance ?? null,
      unitPrice: variant.price, qty, note,
    }),
    [product, multi, variant, fragrance, qty, note],
  );

  const add = () => {
    cartActions.add({ slug: product.slug, variantId, fragrance, qty, note });
    openCart();
  };

  const chips = "cursor-pointer border px-4 py-2.5 text-sm transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-sage-deep";

  return (
    <div>
      <p className="font-display text-4xl text-ink">
        {rupees(variant.price)} <span className="font-sans text-sm text-mute">per {unit}</span>
      </p>

      {multi && (
        <fieldset className="mt-6">
          <legend className="text-[0.75rem] uppercase tracking-[0.22em] text-mute">Option</legend>
          <div className="mt-3 flex flex-wrap gap-2.5">
            {product.variants.map((v) => (
              <label key={v.id} className={cn(chips, v.id === variantId ? "border-ink bg-ink text-ivory" : "border-ink/25 hover:border-ink")}>
                <input type="radio" name={`variant-${product.slug}`} checked={v.id === variantId} onChange={() => setVariantId(v.id)} className="sr-only" />
                {v.label} <span className="opacity-70">· {rupees(v.price)}</span>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      {product.fragranceOptions ? (
        <fieldset className="mt-6">
          <legend className="text-[0.75rem] uppercase tracking-[0.22em] text-mute">Fragrance {fragrance && <span className="text-ink">: {fragrance}</span>}</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {product.fragranceOptions.map((f) => (
              <label key={f} className={cn(chips, "py-2", f === fragrance ? "border-sage-deep bg-sage-deep text-ivory" : "border-ink/25 hover:border-ink")}>
                <input type="radio" name={`fragrance-${product.slug}`} checked={f === fragrance} onChange={() => setFragrance(f)} className="sr-only" />
                {f}
              </label>
            ))}
          </div>
        </fieldset>
      ) : product.fragrance ? (
        <p className="mt-6 text-sm text-mute">Fragrance: <span className="text-ink">{product.fragrance}</span></p>
      ) : null}

      <div className="mt-6">
        <p className="text-[0.75rem] uppercase tracking-[0.22em] text-mute">Quantity</p>
        <div className="mt-3 flex flex-wrap items-start gap-3">
          <div role="group" aria-label="Quick quantity" className="flex gap-2">
            {QUICK.map((n) => (
              <button key={n} type="button" aria-pressed={qty === n} onClick={() => setQty(n)}
                className={cn("size-11 border text-sm transition-colors", qty === n ? "border-ink bg-ink text-ivory" : "border-ink/25 hover:border-ink")}>{n}</button>
            ))}
          </div>
          <QtyStepper value={qty} onChange={setQty} />
        </div>
        <p className="mt-2 text-xs text-mute">Need more? Type any quantity in the box.</p>
      </div>

      <div className="mt-6 flex items-baseline justify-between border-y border-ink/15 py-4" aria-live="polite">
        <span className="text-sm text-mute">{rupees(variant.price)} × {qty}</span>
        <span className="text-sm text-mute">Subtotal <span className="h-card ml-2 text-3xl text-ink">{rupees(subtotal)}</span></span>
      </div>

      <label className="mt-6 block">
        <span className="text-[0.75rem] uppercase tracking-[0.22em] text-mute">Special instructions <span className="normal-case tracking-normal">(optional)</span></span>
        <textarea
          rows={3} maxLength={NOTE_MAX} value={note} onChange={(e) => setNote(e.target.value)}
          placeholder={product.customizable ? `You can customize ${product.customizable.join(" and ")}. Tell us what you would like.` : "Gift message, colour, anything we should know"}
          className="mt-2 w-full resize-none border border-ink/25 bg-transparent p-3 text-sm outline-none placeholder:text-mute/60 focus:border-ink"
        />
      </label>

      {needsFragrance && <p role="status" className="mt-4 text-sm text-clay">Please choose a fragrance to continue.</p>}

      <div className="mt-5 flex gap-3">
        <Button variant="outline" className="flex-1" disabled={needsFragrance} onClick={add}>Add to bag</Button>
        <WishlistButton slug={product.slug} name={product.name} className="size-12 shrink-0 border border-ink/25 bg-transparent" />
      </div>
      {needsFragrance ? (
        <Button variant="sage" className="mt-3 w-full" disabled>Order on WhatsApp</Button>
      ) : (
        <WhatsAppOrderLink items={[item]} className="mt-3 w-full">Order on WhatsApp</WhatsAppOrderLink>
      )}

      {sticky && (
        <div className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-4 border-t border-ink/15 bg-ivory/95 px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur lg:hidden">
          <div className="min-w-0 leading-tight">
            <p className="text-[0.75rem] uppercase tracking-[0.16em] text-mute">{qty} × {rupees(variant.price)}</p>
            <p className="h-card text-2xl text-ink">{rupees(subtotal)}</p>
          </div>
          {needsFragrance ? (
            <Button variant="sage" className="ml-auto flex-1" disabled>Choose fragrance</Button>
          ) : (
            <WhatsAppOrderLink items={[item]} className="ml-auto flex-1 px-4">Order on WhatsApp</WhatsAppOrderLink>
          )}
        </div>
      )}
    </div>
  );
}
