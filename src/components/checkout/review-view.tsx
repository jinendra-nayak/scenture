"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { MapPin, UserRound } from "lucide-react";
import { buttonClass, ButtonLink } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/icons";
import { useCart } from "@/components/cart/use-cart";
import { lineId, toOrderItems } from "@/lib/cart";
import { addressLines, cleanCustomer, isComplete, newOrderId, totalsFor, type Order } from "@/lib/checkout";
import { checkoutActions, useCustomer, useHydrated } from "@/lib/checkout-store";
import { rupees } from "@/lib/format";
import { site } from "@/lib/site";
import { orderUrl } from "@/lib/whatsapp";
import { CheckoutSkeleton } from "./checkout-shell";
import { EmptyCheckout } from "./empty-checkout";
import { TotalsBlock } from "./totals";

const rise = (i: number) => ({ initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { delay: 0.12 * i, duration: 0.55, ease: [0.22, 1, 0.36, 1] as const } });
type Content = Omit<Order, "id" | "createdAt" | "status">;

/** The same pending order pressed twice keeps its reference; any change gets a new one. */
function stamp(content: Content, prev: Order | null): Order {
  const key = (o: Content) => JSON.stringify([o.customer, o.items, o.total]);
  const id = prev?.status === "pending" && key(prev) === key(content) ? prev.id : newOrderId();
  return { ...content, id, createdAt: Date.now(), status: "pending" };
}

const edit = "inline-flex min-h-11 shrink-0 items-center whitespace-nowrap text-sm underline underline-offset-4 hover:text-accent";

export function ReviewView() {
  const router = useRouter();
  const hydrated = useHydrated();
  const raw = useCustomer();
  const { resolved, total } = useCart();

  if (!hydrated) return <CheckoutSkeleton />;
  if (resolved.length === 0) return <EmptyCheckout />;
  if (!isComplete(raw))
    return (
      <div className="flex flex-col items-center py-20 text-center">
        <MapPin className="size-10 text-accent" strokeWidth={1} />
        <p className="h-card mt-5 text-3xl text-ink">We need your delivery details</p>
        <p className="mt-2 text-mute">Add your name, mobile number and address to review the order.</p>
        <ButtonLink href="/checkout" className="mt-8">Add details</ButtonLink>
      </div>
    );

  const customer = cleanCustomer(raw);
  const totals = totalsFor(total, site.shippingFee);
  const content = { ...totals, customer, items: toOrderItems(resolved), lines: resolved.map((r) => r.line) };

  /* The href is filled in at press time, so the message and the saved order carry the same reference. */
  const place = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const order = stamp(content, checkoutActions.lastOrder());
    e.currentTarget.href = orderUrl(order);
    checkoutActions.saveOrder(order);
    router.push("/checkout/confirmation");
  };

  const card = "rounded-card border border-ink/15 bg-cream/50 p-5 sm:p-7";

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-16">
      <div className="min-w-0 space-y-6 lg:col-span-7">
        <motion.section {...rise(0)} className={card} aria-labelledby="review-items">
          <div className="flex items-center justify-between gap-4">
            <h2 id="review-items" className="h-card text-2xl text-ink">Your candles</h2>
            <Link href="/cart" className={edit}>Edit bag</Link>
          </div>
          <ul className="mt-4 divide-y divide-ink/10">
            {resolved.map((r) => {
              const img = r.product.images[0];
              const detail = [r.product.variants.length > 1 ? r.variant.label : null, r.line.fragrance ?? r.product.fragrance].filter(Boolean).join(" · ");
              return (
                <li key={lineId(r.line)} className="flex gap-4 py-4">
                  <span className="relative aspect-[4/5] w-20 shrink-0 self-start overflow-hidden rounded-card bg-sand">
                    {img && <Image src={img.src} alt={img.alt} fill sizes="80px" className="object-cover" />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="h-card text-lg text-ink">{r.product.name}</p>
                    {detail && <p className="text-sm text-mute">{detail}</p>}
                    <p className="text-sm text-mute">Quantity {r.line.qty} × {rupees(r.unitPrice)}</p>
                    {r.line.note && <p className="mt-1 wrap-anywhere text-sm italic text-bark">“{r.line.note}”</p>}
                  </div>
                  <p className="shrink-0 text-ink">{rupees(r.total)}</p>
                </li>
              );
            })}
          </ul>
        </motion.section>

        <motion.section {...rise(1)} className={card} aria-labelledby="review-delivery">
          <div className="flex items-center justify-between gap-4">
            <h2 id="review-delivery" className="h-card text-2xl text-ink">Delivery information</h2>
            <Link href="/checkout" className={edit}>Edit details</Link>
          </div>
          <div className="mt-4 grid gap-6 wrap-anywhere text-sm sm:grid-cols-2">
            <div className="flex gap-3">
              <UserRound aria-hidden className="mt-0.5 size-5 shrink-0 text-accent" strokeWidth={1.4} />
              <p className="min-w-0 text-mute"><span className="block text-ink">{customer.name}</span>+91 {customer.mobile}{customer.email && <span className="block">{customer.email}</span>}</p>
            </div>
            <div className="flex gap-3">
              <MapPin aria-hidden className="mt-0.5 size-5 shrink-0 text-accent" strokeWidth={1.4} />
              <address className="min-w-0 not-italic text-ink">{addressLines(customer).map((l) => <span key={l} className="block">{l}</span>)}</address>
            </div>
          </div>
          {(customer.instructions || customer.notes) && (
            <dl className="mt-5 space-y-2 wrap-anywhere border-t border-ink/10 pt-4 text-sm">
              {customer.instructions && <div><dt className="text-mute">Delivery instructions</dt><dd className="text-ink">{customer.instructions}</dd></div>}
              {customer.notes && <div><dt className="text-mute">Order notes</dt><dd className="text-ink">{customer.notes}</dd></div>}
            </dl>
          )}
        </motion.section>
      </div>

      <motion.aside {...rise(2)} className="h-fit min-w-0 rounded-card border border-ink/15 bg-ivory p-5 shadow-[0_30px_60px_-45px_rgb(39_42_33/0.5)] sm:p-7 lg:sticky lg:top-28 lg:col-span-5">
        <h2 className="h-card text-2xl text-ink">Amount</h2>
        <div className="mt-5"><TotalsBlock {...totals} /></div>
        {/* place() swaps in the real order link on press; middle-click is ignored so the bare chat link is not used */}
        <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" onClick={place} onAuxClick={(e) => e.preventDefault()}
          className={buttonClass("solid", "shine mt-6 w-full px-3 tracking-[0.12em] sm:tracking-[0.18em]")}>
          <WhatsAppIcon className="size-[1.15rem] shrink-0" /> Place order on WhatsApp
        </a>
        <p className="mt-3 text-xs leading-relaxed text-mute">
          WhatsApp opens with your order written out. Press <strong className="font-medium text-ink">Send</strong> there to place it. Payment is arranged in the chat; nothing is charged on this website.
        </p>
        <p className="mt-2 text-xs text-mute">By ordering you accept our <Link href="/policies" className="underline underline-offset-4 hover:text-ink">return, exchange &amp; refund policy</Link>.</p>
      </motion.aside>
    </div>
  );
}
