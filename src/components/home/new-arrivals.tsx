"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { latestProducts, hasChoice, minPrice } from "@/data/products";
import { rupees } from "@/lib/format";
import { cn } from "@/lib/utils";
import { CardActions } from "@/components/products/quick-add";

const INTERVAL = 5500;

/**
 * Latest launches in a swipeable, auto-advancing slider (native scroll-snap, so touch swipe just works).
 * Autoplay stops on hover, focus, touch, and entirely under "reduce motion".
 */
export function NewArrivals() {
  const items = latestProducts();
  const track = useRef<HTMLUListElement>(null);
  const [i, setI] = useState(0);
  const [hold, setHold] = useState(false);
  const reduce = useReducedMotion();

  const go = useCallback((n: number) => {
    const el = track.current;
    if (!el) return;
    const next = (n + items.length) % items.length;
    el.scrollTo({ left: next * el.clientWidth, behavior: reduce ? "auto" : "smooth" });
  }, [items.length, reduce]);

  useEffect(() => {
    if (reduce || hold || items.length < 2) return;
    const id = setInterval(() => go(i + 1), INTERVAL);
    return () => clearInterval(id);
  }, [i, hold, reduce, go, items.length]);

  if (items.length === 0) return null;

  return (
    <section aria-roledescription="carousel" aria-label="New arrivals" className="section-y">
      <div className="shell">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="eyebrow">New arrivals</p>
            <h2 className="h-section mt-4 text-ink">Just poured.</h2>
          </div>
          <div className="hidden gap-2 sm:flex">
            <button type="button" aria-label="Previous candle" onClick={() => go(i - 1)} className="flex size-12 items-center justify-center rounded-full border border-ink/30 text-ink transition-colors hover:bg-accent hover:text-white"><ChevronLeft className="size-5" strokeWidth={1.4} /></button>
            <button type="button" aria-label="Next candle" onClick={() => go(i + 1)} className="flex size-12 items-center justify-center rounded-full border border-ink/30 text-ink transition-colors hover:bg-accent hover:text-white"><ChevronRight className="size-5" strokeWidth={1.4} /></button>
          </div>
        </div>

        <div
          className="mt-10"
          onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}
          onFocusCapture={() => setHold(true)} onBlurCapture={() => setHold(false)}
          onTouchStart={() => setHold(true)} onTouchEnd={() => setTimeout(() => setHold(false), 4000)}
        >
          <ul
            ref={track}
            onScroll={(e) => { const el = e.currentTarget; setI(Math.round(el.scrollLeft / el.clientWidth)); }}
            className="no-scrollbar relative flex snap-x snap-mandatory overflow-x-auto scroll-smooth motion-reduce:scroll-auto"
          >
            {items.map((p, n) => (
              <li key={p.slug} role="group" aria-roledescription="slide" aria-label={`${n + 1} of ${items.length}`} className="grid w-full shrink-0 snap-center gap-6 px-px md:grid-cols-2 md:items-center md:gap-14">
                <Link href={`/products/${p.slug}`} className="group relative block aspect-square overflow-hidden rounded-card bg-sand md:aspect-[5/6]" aria-label={`View ${p.name}`}>
                  <Image src={p.images[0].src} alt={p.images[0].alt} fill priority={n === 0} sizes="(min-width:768px) 44vw, 100vw" className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.03]" />
                  <span className="absolute left-4 top-4 rounded-full bg-ivory px-3 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-ink">New</span>
                </Link>
                <div className="md:pr-8">
                  <h3 className="h-section text-ink"><Link href={`/products/${p.slug}`} className="hover:text-accent">{p.name}</Link></h3>
                  <p className="mt-2 font-display text-xl italic text-bark sm:text-2xl">{p.tagline}</p>
                  <p className="mt-4 line-clamp-3 sm:mt-5 sm:line-clamp-4 text-base leading-relaxed text-mute">{p.description}</p>
                  <p className="mt-6 font-display text-3xl text-ink">{hasChoice(p) && <span className="font-sans text-sm text-mute">From </span>}{rupees(minPrice(p))}</p>
                  <div className="mt-6 grid max-w-sm gap-3">
                    <CardActions product={p} />
                    <Link href={`/products/${p.slug}`} className="inline-flex min-h-11 items-center text-sm uppercase tracking-[0.18em] text-ink underline underline-offset-8 hover:text-accent">View details</Link>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <div role="group" aria-label="Choose slide" className="mt-8 flex justify-center gap-1">
            {items.map((p, n) => (
              <button key={p.slug} type="button" aria-label={`Show ${p.name}`} aria-current={n === i} onClick={() => go(n)} className="flex size-11 items-center justify-center">
                <span className={cn("h-0.5 transition-all duration-500", n === i ? "w-8 bg-ink" : "w-4 bg-ink/30")} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
