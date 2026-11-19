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
      <ul className="mt-14 space-y-20 sm:space-y-28">
        {collections.map((c, i) => {
          const cover = productBySlug(c.cover)?.images[0];
          const items = productsInCollection(c.slug);
          return (
            <li key={c.slug} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-16">
              <Link href={`/shop?collection=${c.slug}`} className={`group relative block aspect-[4/5] overflow-hidden bg-sand lg:col-span-5 ${i % 2 ? "lg:order-2" : ""}`}>
                {cover && <Image src={cover.src} alt={cover.alt} fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04]" />}
              </Link>
              <div className="lg:col-span-7">
                <p className="eyebrow">{items.length} candle{items.length === 1 ? "" : "s"}</p>
                <h2 className="h-section mt-3 text-ink">{c.name}</h2>
                <p className="mt-4 max-w-md text-lg leading-relaxed text-mute">{c.blurb}</p>
                <ul className="mt-8 flex flex-wrap gap-3">
                  {items.map((p) => (
                    <li key={p.slug}>
                      <Link href={`/products/${p.slug}`} className="group flex items-center gap-3 border border-ink/20 py-2 pl-2 pr-4 transition-colors hover:border-ink">
                        <span className="relative size-12 overflow-hidden bg-sand">{p.images[0] && <Image src={p.images[0].src} alt="" fill sizes="48px" className="object-cover" />}</span>
                        <span className="h-card text-lg text-ink">{p.name}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link href={`/shop?collection=${c.slug}`} className="mt-6 inline-flex min-h-11 items-center text-sm uppercase tracking-[0.18em] text-ink underline underline-offset-8 hover:text-sage-deep">Shop {c.name}</Link>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
