"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Button, buttonClass, ButtonLink } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/icons";
import { cartActions } from "@/lib/cart-store";
import { addressLines } from "@/lib/checkout";
import { checkoutActions, useHydrated, useLastOrder } from "@/lib/checkout-store";
import { rupees } from "@/lib/format";
import { site, telHref } from "@/lib/site";
import { lineTotal, orderUrl } from "@/lib/whatsapp";
import { CandleArt } from "./candle-art";
import { CheckoutSkeleton, CheckoutShell } from "./checkout-shell";
import { EmptyCheckout } from "./empty-checkout";
import { TotalsBlock } from "./totals";

/**
 * Step 4 (send on WhatsApp) and step 5 (confirmation). The website cannot see whether the WhatsApp message was sent,
 * so the shopper says so; only then is the bag emptied.
 */
export function ConfirmationView() {
  const hydrated = useHydrated();
  const order = useLastOrder();
  const heading = useRef<HTMLHeadingElement>(null);
  const sent = order?.status === "sent";
  const candle = useRef<HTMLDivElement>(null);
  const [ignite, setIgnite] = useState(false);
  const reduce = useReducedMotion();

  /* Bring the candle into the middle of the screen first, and light it once it has arrived, so nobody misses it. */
  useEffect(() => {
    if (!sent) return;
    heading.current?.focus({ preventScroll: true });
    const frame = requestAnimationFrame(() => {
      const el = candle.current;
      if (!el) return;
      const { top, height } = el.getBoundingClientRect();
      const header = document.querySelector("header")?.offsetHeight ?? 0;
      const gap = Math.max(0, (window.innerHeight - header - height) / 2);
      window.scrollTo({ top: window.scrollY + top - header - gap, behavior: reduce ? "auto" : "smooth" });
    });
    const light = setTimeout(() => setIgnite(true), reduce ? 0 : 700);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(light);
      setIgnite(false);
    };
  }, [sent, reduce]);

  if (!hydrated || !order)
    return (
      <CheckoutShell step={3} eyebrow="Your order" title="Order status">
        {hydrated ? <EmptyCheckout title="No recent order" text="Orders you place from this browser appear here." /> : <CheckoutSkeleton />}
      </CheckoutShell>
    );

  const confirm = () => {
    cartActions.subtract(order.lines);
    checkoutActions.markSent();
  };
  const first = order.customer.name.split(" ")[0];

  return (
    <CheckoutShell step={sent ? 4 : 3} eyebrow={`Order ${order.id}`} title={sent ? `Thank you, ${first}.` : "One last step."}>
      <div className="mx-auto max-w-2xl">
        <div className="rounded-card border border-ink/15 bg-cream/50 px-5 py-7 text-center sm:px-10 sm:py-10">
          <div ref={candle}>
            <CandleArt lit={ignite} />
          </div>
          <motion.div key={order.status} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.5 }}>
            <h2 ref={heading} tabIndex={-1} className="h-card mt-6 text-3xl text-ink outline-none">
              {sent ? "Your order is on its way to us" : "Press Send in WhatsApp"}
            </h2>
            <p className="mx-auto mt-3 max-w-md text-mute">
              {sent
                ? `We will confirm availability, shipping and payment on WhatsApp at +91 ${order.customer.mobile}. Your order is confirmed once we reply.`
                : "Your order is written out in the chat. It reaches us only after you send it. Come back, confirm below, and light your candle."}
            </p>
            <p className="mt-5 inline-block border border-dashed border-ink/30 px-4 py-2 text-sm text-mute">
              Order ref <strong className="ml-1 font-medium tracking-wider text-ink">{order.id}</strong>
            </p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              {sent ? (
                <>
                  <ButtonLink href="/shop">Continue shopping</ButtonLink>
                  <a href={orderUrl(order)} target="_blank" rel="noopener noreferrer" className={buttonClass("outline")}>Resend order</a>
                </>
              ) : (
                <>
                  <Button onClick={confirm}>I have sent it</Button>
                  <a href={orderUrl(order)} target="_blank" rel="noopener noreferrer" className={buttonClass("outline")}>
                    <WhatsAppIcon className="size-[1.15rem] shrink-0" /> Open WhatsApp again
                  </a>
                </>
              )}
            </div>
            <p className="mt-5 text-xs text-mute">
              {!sent && "WhatsApp not opening? "}Call us on <a href={telHref} className="underline underline-offset-4 hover:text-ink">{site.phone}</a>.
            </p>
          </motion.div>
        </div>

        <section className="mt-8 rounded-card border border-ink/15 p-5 sm:p-8" aria-labelledby="confirm-summary">
          <h2 id="confirm-summary" className="h-card text-2xl text-ink">Order summary</h2>
          <ul className="my-5 space-y-3 text-sm">
            {order.items.map((i, n) => (
              <li key={n} className="flex justify-between gap-4">
                <span className="text-ink">{i.name} × {i.qty}<span className="block text-mute">{[i.option, i.fragrance, `${rupees(i.unitPrice)} each`].filter(Boolean).join(" · ")}</span></span>
                <span className="shrink-0 text-ink">{rupees(lineTotal(i))}</span>
              </li>
            ))}
          </ul>
          <div className="border-t border-ink/15 pt-4"><TotalsBlock subtotal={order.subtotal} shipping={order.shipping} total={order.total} /></div>
          <div className="mt-6 wrap-anywhere border-t border-ink/15 pt-5 text-sm">
            <h3 className="text-xs uppercase tracking-[0.18em] text-mute">Deliver to</h3>
            <p className="mt-2 text-ink">{order.customer.name} · +91 {order.customer.mobile}</p>
            {addressLines(order.customer).map((l) => <p key={l} className="text-ink">{l}</p>)}
          </div>
        </section>
      </div>
    </CheckoutShell>
  );
}
