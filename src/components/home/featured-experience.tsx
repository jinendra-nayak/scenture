import Link from "next/link";
import { collectionBySlug } from "@/data/collections";
import { productBySlug } from "@/data/products";
import { AddToCart } from "@/components/products/add-to-cart";
import { ProductGallery } from "@/components/products/product-gallery";
import { Reveal } from "@/components/ui/reveal";

/** A single product given the full stage. Swap the slug to feature a different candle. */
const FEATURED_SLUG = "lavender-dream";

export function FeaturedExperience() {
  const p = productBySlug(FEATURED_SLUG);
  if (!p) return null;
  return (
    <section aria-labelledby="exp-title" className="bg-sage-deep py-20 text-ivory sm:py-28">
      <div className="mx-auto grid max-w-[88rem] items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-7">
          <ProductGallery images={p.images} name={p.name} />
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-5">
          <p className="text-[0.75rem] font-medium uppercase tracking-[0.26em] text-gold">Featured · {collectionBySlug(p.collection)?.name}</p>
          <h2 id="exp-title" className="h-section mt-4 text-ivory">{p.name}</h2>
          <p className="mt-2 font-display text-2xl italic text-ivory/80">{p.tagline}</p>
          <p className="mt-6 text-base leading-relaxed text-ivory/75">{p.description}</p>
          <div className="mt-8 bg-ivory p-6 text-ink sm:p-8"><AddToCart product={p} /></div>
          <Link href={`/products/${p.slug}`} className="mt-4 inline-flex min-h-11 items-center text-sm uppercase tracking-[0.18em] text-ivory underline underline-offset-8 hover:text-gold">Full details</Link>
        </Reveal>
      </div>
    </section>
  );
}
