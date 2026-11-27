import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { collections } from "@/data/collections";
import { productBySlug, productsInCollection } from "@/data/products";

export const metadata: Metadata = {
  title: "Collections",
  description: "Scenture candle collections: the Noor Collection, the Christmas Collection and Signature Candles.",
};

export default function CollectionsPage() {
  return (
    <div className="mx-auto max-w-[88rem] px-5 pb-24 pt-10 sm:px-8 sm:pt-16">
      <p className="eyebrow">Collections</p>
      <h1 className="h-section mt-4 text-ink">Find your kind of glow.</h1>
      <ul className="mt-8 space-y-14 sm:mt-14 sm:space-y-28">
        {collections.map((c, i) => {
          const cover = productBySlug(c.cover)?.images[0];
          const items = productsInCollection(c.slug);
          return (
            <li key={c.slug} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-16">
              <Link href={`/shop?collection=${c.slug}`} className={`group relative block aspect-square overflow-hidden sm:aspect-[4/5] rounded-card bg-sand lg:col-span-5 ${i % 2 ? "lg:order-2" : ""}`}>
                {cover && <Image src={cover.src} alt={cover.alt} fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04]" />}
              </Link>
              <div className="lg:col-span-7">
                <p className="eyebrow">{items.length} candle{items.length === 1 ? "" : "s"}</p>
                <h2 className="h-section mt-3 text-ink">{c.name}</h2>
                <p className="mt-4 max-w-md text-base leading-relaxed sm:text-lg text-mute">{c.blurb}</p>
                <ul className="mt-6 grid grid-cols-2 gap-2 sm:mt-8 sm:flex sm:flex-wrap sm:gap-3">
                  {items.map((p) => (
                    <li key={p.slug}>
                      <Link href={`/products/${p.slug}`} className="group flex h-full items-center gap-2 rounded-full sm:gap-3 border border-ink/15 bg-white/70 py-2 pl-2 pr-3 sm:pr-5 transition hover:border-accent hover:shadow-card">
                        <span className="relative size-10 shrink-0 overflow-hidden sm:size-12 rounded-full bg-sand">{p.images[0] && <Image src={p.images[0].src} alt="" fill sizes="48px" className="object-cover" />}</span>
                        <span className="h-card min-w-0 text-[0.9375rem] leading-tight text-ink sm:text-lg">{p.name}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link href={`/shop?collection=${c.slug}`} className="mt-6 inline-flex min-h-11 items-center text-sm uppercase tracking-[0.18em] text-ink underline underline-offset-8 hover:text-accent">Shop {c.name}</Link>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
