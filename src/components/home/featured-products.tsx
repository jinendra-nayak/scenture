import { featuredProducts } from "@/data/products";
import { ButtonLink } from "@/components/ui/button";
import { ProductCard } from "@/components/products/product-card";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

/** Driven by `featured: true` in data/products.ts. (No sales data exists, so this is "explore", not "best sellers".) */
export function FeaturedProducts() {
  const items = featuredProducts().slice(0, 6);
  return (
    <section id="featured" aria-labelledby="featured-title" className="shell section-y">
      <SectionHeading align="center" eyebrow="Explore the collection" title={<span id="featured-title">Hand-poured, one by one.</span>} text="A few of our favourites. Choose a candle, choose your quantity, and check out in a few steps." />
      <ul className="mt-8 sm:mt-12 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
        {items.map((p, i) => (
          <li key={p.slug}><Reveal delay={(i % 3) * 0.08} className="h-full"><ProductCard product={p} /></Reveal></li>
        ))}
      </ul>
      <Reveal className="mt-8 sm:mt-12 text-center"><ButtonLink href="/shop" variant="outline">Shop all candles</ButtonLink></Reveal>
    </section>
  );
}
