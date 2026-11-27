"use client";

import { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Search } from "lucide-react";
import { collections } from "@/data/collections";
import { allFragrances, minPrice, products } from "@/data/products";
import type { Product } from "@/data/types";
import { cn } from "@/lib/utils";
import { ProductCard } from "./product-card";

type Sort = "featured" | "az" | "za" | "price-asc" | "price-desc";
const hasFragrance = (p: Product, f: string) => p.fragrance === f || !!p.fragranceOptions?.includes(f);
const ease = [0.22, 1, 0.36, 1] as const;

/** Animated product grid: cards rise in as they scroll into view and glide to their new place when filters change. */
function Grid({ items, eager = false }: { items: Product[]; eager?: boolean }) {
  return (
    <ul className="grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-6 md:grid-cols-3 xl:grid-cols-4">
      <AnimatePresence mode="popLayout" initial={false}>
        {items.map((p, i) => (
          <motion.li
            key={p.slug}
            layout="position"
            initial={{ opacity: 0, y: 36, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "0px 0px -8% 0px" }}
            exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.2 } }}
            transition={{ duration: 0.7, ease, delay: Math.min((i % 4) * 0.07, 0.28) }}
          >
            <ProductCard product={p} priority={eager && i < 4} />
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  );
}

export function ShopBrowser() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const active = params.get("collection") ?? "all";
  const fragrance = params.get("fragrance") ?? "all";
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<Sort>("featured");

  const setParam = (key: "collection" | "fragrance", value: string) => {
    const next = new URLSearchParams(params.toString());
    if (value === "all") next.delete(key); else next.set(key, value);
    router.replace(next.size ? `${pathname}?${next}` : pathname, { scroll: false });
  };
  const setCollection = (slug: string) => setParam("collection", slug);

  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    const out = products.filter((p) => (active === "all" || p.collection === active) && (fragrance === "all" || hasFragrance(p, fragrance)) && (!t || `${p.name} ${p.tagline} ${p.description}`.toLowerCase().includes(t)));
    const by: Record<Sort, (a: Product, b: Product) => number> = {
      featured: (a, b) => Number(!!b.featured) - Number(!!a.featured),
      az: (a, b) => a.name.localeCompare(b.name),
      za: (a, b) => b.name.localeCompare(a.name),
      "price-asc": (a, b) => minPrice(a) - minPrice(b),
      "price-desc": (a, b) => minPrice(b) - minPrice(a),
    };
    return [...out].sort(by[sort]);
  }, [q, active, fragrance, sort]);

  /** "All candles" with no search/fragrance/sort in play is shown as three sections, in collection order. */
  const grouped = active === "all" && fragrance === "all" && !q.trim() && sort === "featured";
  const chip = "relative min-h-11 shrink-0 rounded-full border px-5 text-label uppercase tracking-[0.16em] transition-colors duration-300";

  return (
    <div>
      <div className="flex flex-col gap-5 border-b border-ink/15 pb-6 2xl:flex-row 2xl:items-center 2xl:justify-between">
        <div role="group" aria-label="Filter by collection" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0">
          {[{ slug: "all", name: "All candles" }, ...collections].map((c) => {
            const on = active === c.slug;
            return (
              <button key={c.slug} type="button" aria-pressed={on} onClick={() => setCollection(c.slug)}
                className={cn(chip, on ? "border-accent text-white" : "border-ink/25 text-ink hover:border-ink")}>
                {on && <motion.span layoutId="shop-chip" aria-hidden className="absolute inset-0 rounded-full bg-accent" transition={{ type: "spring", stiffness: 420, damping: 36 }} />}
                <span className="relative">{c.name}</span>
              </button>
            );
          })}
        </div>
        <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
          <label className="relative col-span-2 block">
            <span className="sr-only">Search candles</span>
            <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-mute" strokeWidth={1.5} />
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search candles"
              className="min-h-11 w-full rounded-field border border-ink/25 bg-transparent pl-10 pr-4 text-sm outline-none transition-colors placeholder:text-mute/60 focus:border-ink sm:w-60" />
          </label>
          <label className="block">
            <span className="sr-only">Filter by fragrance</span>
            <select value={fragrance} onChange={(e) => setParam("fragrance", e.target.value)} className="min-h-11 w-full rounded-field border border-ink/25 bg-transparent px-3 text-sm outline-none focus:border-ink sm:w-48">
              <option value="all">Any fragrance</option>
              {allFragrances.map((f) => <option key={f} value={f}>{f}</option>)}
            </select>
          </label>
          <label className="block">
            <span className="sr-only">Sort by</span>
            <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="min-h-11 w-full rounded-field border border-ink/25 bg-transparent px-3 text-sm outline-none focus:border-ink sm:w-52">
              <option value="featured">Featured first</option>
              <option value="az">Name: A to Z</option>
              <option value="za">Name: Z to A</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
            </select>
          </label>
        </div>
      </div>

      <p className="mt-6 text-sm text-mute" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span key={list.length} className="inline-block" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.2 }}>
            {list.length} candle{list.length === 1 ? "" : "s"}
          </motion.span>
        </AnimatePresence>
      </p>

      {list.length === 0 ? (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="py-24 text-center">
          <p className="h-card text-3xl text-ink">Nothing matches that search</p>
          <button type="button" className="mt-4 min-h-11 text-sm uppercase tracking-[0.18em] underline underline-offset-8" onClick={() => { setQ(""); router.replace(pathname, { scroll: false }); }}>Clear filters</button>
        </motion.div>
      ) : grouped ? (
        <div className="mt-8 space-y-20 sm:space-y-28">
          {collections.map((c, n) => {
            const items = list.filter((p) => p.collection === c.slug);
            if (!items.length) return null;
            return (
              <section key={c.slug} aria-labelledby={`sec-${c.slug}`}>
                <motion.div
                  initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.8, ease }}
                  className="mb-10 flex flex-col justify-between gap-4 border-b border-ink/15 pb-6 sm:flex-row sm:items-end"
                >
                  <div>
                    <p className="eyebrow">{String(n + 1).padStart(2, "0")} · {items.length} candle{items.length === 1 ? "" : "s"}</p>
                    <h2 id={`sec-${c.slug}`} className="h-section mt-3 text-ink">{c.name}</h2>
                  </div>
                  <p className="max-w-md text-[0.98rem] leading-relaxed text-mute">{c.blurb}</p>
                </motion.div>
                <Grid items={items} eager={n === 0} />
              </section>
            );
          })}
        </div>
      ) : (
        <div className="mt-6"><Grid items={list} eager /></div>
      )}
    </div>
  );
}
