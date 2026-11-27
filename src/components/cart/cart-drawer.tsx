"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ShoppingBag, X } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { CartLineItem } from "./cart-line-item";
import { lineId } from "@/lib/cart";
import { AnimatedPrice } from "@/components/ui/animated-price";
import { useCart } from "./use-cart";
import { useCartUI } from "./cart-provider";

export function CartDrawer() {
  const { open, closeCart } = useCartUI();
  const { resolved, count, total } = useCart();
  const panel = useRef<HTMLDivElement>(null);

  // a11y: lock scroll, Escape closes, Tab stays inside, focus returns to the element that opened it
  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement as HTMLElement | null;
    const focusables = () =>
      Array.from(panel.current?.querySelectorAll<HTMLElement>("a[href],button:not([disabled])") ?? []);
    focusables()[0]?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return closeCart();
      if (e.key !== "Tab") return;
      const f = focusables();
      if (!f.length) return;
      const [first, last] = [f[0], f[f.length - 1]];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      opener?.focus?.();
    };
  }, [open, closeCart]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.button
            type="button" data-lenis-prevent tabIndex={-1} aria-label="Close bag" onClick={closeCart}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-ink/45"
          />
          <motion.aside
            ref={panel} data-lenis-prevent role="dialog" aria-modal="true" aria-label="Shopping bag"
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-y-0 right-0 z-[61] flex w-[min(26rem,100vw)] flex-col bg-ivory shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-ink/10 px-6 py-5">
              <h2 className="h-card text-2xl text-ink">Your bag <span className="text-base font-normal text-mute">({count})</span></h2>
              <button type="button" onClick={closeCart} aria-label="Close bag" className="-m-2 p-2 text-ink hover:text-sage-deep">
                <X className="size-5" strokeWidth={1.5} />
              </button>
            </div>

            {resolved.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-5 px-8 text-center">
                <ShoppingBag className="size-9 text-sage" strokeWidth={1.1} />
                <p className="h-card text-2xl text-ink">Your bag is empty</p>
                <p className="text-sm text-mute">Find a candle you love and it will wait for you here.</p>
                <ButtonLink href="/shop" variant="outline" onClick={closeCart}>Browse candles</ButtonLink>
              </div>
            ) : (
              <>
                <ul className="flex-1 overflow-y-auto px-6 py-6">
                  <AnimatePresence initial={false}>
                    {resolved.map((r) => (
                      <CartLineItem key={lineId(r.line)} r={r} onNavigate={closeCart} />
                    ))}
                  </AnimatePresence>
                </ul>
                <div className="border-t border-ink/10 px-6 py-5">
                  <div className="flex items-baseline justify-between">
                    <span className="text-sm uppercase tracking-[0.16em] text-mute">Subtotal</span>
                    <AnimatedPrice value={total} className="h-card text-xl text-ink" />
                  </div>
                  <p className="mt-1 text-xs text-mute">Shipping and final total are shown at checkout.</p>
                  <div className="mt-5 grid gap-3">
                    <ButtonLink href="/checkout" variant="sage" className="shine" onClick={closeCart}>Checkout</ButtonLink>
                    <Link href="/cart" onClick={closeCart} className="flex min-h-11 items-center justify-center text-sm text-ink underline underline-offset-4 hover:text-sage-deep">View full bag</Link>
                  </div>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
