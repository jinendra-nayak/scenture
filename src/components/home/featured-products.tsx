import Link from "next/link";
import { featuredProducts } from "@/data/products";
import { Carousel } from "@/components/ui/carousel";
import { ProductCard } from "@/components/products/product-card";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

/** Driven by `featured: true` in data/products.ts. (No sales data exists, so this is "explore", not "best sellers".) */
export function FeaturedProducts() {
  const items = featuredProducts();
  return (
    <section id="featured" aria-labelledby="featured-title" className="bg-cream/60 py-20 sm:py-28">
      <div className="mx-auto max-w-[88rem] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading eyebrow="Explore the collection" title={<span id="featured-title">Hand-poured, one by one.</span>} text="A few of our favourites. Choose a candle, choose your quantity, and order directly on WhatsApp." />
          <Reveal><Link href="/shop" className="text-sm uppercase tracking-[0.18em] text-ink underline underline-offset-8 hover:text-sage-deep">Shop all</Link></Reveal>
        </div>
        <div className="mt-12">
          <Carousel label="Featured candles">
            {items.map((p) => <ProductCard key={p.slug} product={p} />)}
          </Carousel>
        </div>
      </div>
    </section>
  );
}
