"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { Trash2 } from "lucide-react";
import type { ResolvedLine } from "@/lib/cart";
import { NOTE_MAX } from "@/lib/cart";
import { cartActions } from "@/lib/cart-store";
import { rupees } from "@/lib/format";
import { AnimatedPrice } from "@/components/ui/animated-price";
import { QtyStepper } from "./qty-stepper";

export function CartLineItem({ r, onNavigate, size = "sm" }: { r: ResolvedLine; onNavigate?: () => void; size?: "sm" | "lg" }) {
  const { line, product, variant, unitPrice, total } = r;
  const key = { slug: line.slug, variantId: line.variantId, fragrance: line.fragrance };
  const img = product.images[0];
  const thumb = size === "lg" ? "w-20 sm:w-32" : "w-20";
  const detail = [product.variants.length > 1 ? variant.label : null, line.fragrance ?? product.fragrance].filter(Boolean).join(" · ");
  return (
    <motion.li
      layout="position"
      initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40, height: 0, paddingTop: 0, paddingBottom: 0, overflow: "hidden" }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="flex gap-4 border-b border-ink/10 py-5 first:pt-0 last:border-b-0"
    >
      <Link href={`/products/${product.slug}`} onClick={onNavigate} className={`relative aspect-[4/5] shrink-0 self-start overflow-hidden rounded-card bg-sand ${thumb}`}>
        {img && <Image src={img.src} alt={img.alt} fill sizes="128px" className="object-cover" />}
      </Link>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <Link href={`/products/${product.slug}`} onClick={onNavigate} className="h-card -my-3 block py-3 text-lg leading-snug text-ink hover:text-accent">{product.name}</Link>
            {detail && <p className="mt-0.5 text-sm text-mute">{detail}</p>}
            <p className="mt-0.5 text-sm text-mute">{rupees(unitPrice)} each</p>
          </div>
          <button type="button" aria-label={`Remove ${product.name} from bag`} onClick={() => cartActions.remove(key)} className="-m-3 flex size-11 shrink-0 items-center justify-center text-mute transition-colors hover:text-clay">
            <Trash2 className="size-4" strokeWidth={1.5} />
          </button>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <QtyStepper value={line.qty} onChange={(n) => cartActions.setQty(key, n)} min={0} label={`Quantity for ${product.name}`} />
          <AnimatedPrice value={total} className="text-base text-ink" />
        </div>

        <details className="group mt-1" open={!!line.note}>
          <summary className="inline-flex min-h-11 cursor-pointer list-none items-center text-[0.6875rem] uppercase tracking-[0.08em] text-mute hover:text-ink sm:text-xs sm:tracking-[0.16em] [&::-webkit-details-marker]:hidden">
            <span className="underline underline-offset-4">{line.note ? "Special instructions" : "Add special instructions"}</span>
          </summary>
          <label className="mt-2 block">
            <span className="sr-only">Special instructions for {product.name}</span>
            <textarea
              rows={2} maxLength={NOTE_MAX} defaultValue={line.note} placeholder="Colour, fragrance, gift message…"
              onBlur={(e) => cartActions.setNote(key, e.target.value)}
              className="w-full resize-none rounded-field border border-ink/25 bg-transparent p-2.5 text-sm outline-none placeholder:text-mute/60 focus:border-ink"
            />
          </label>
        </details>
      </div>
    </motion.li>
  );
}
