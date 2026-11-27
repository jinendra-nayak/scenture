import Image from "next/image";
import Link from "next/link";
import { allFragrances, productBySlug, products } from "@/data/products";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

/** [product slug, image index] shown for each fragrance. A fragrance without an entry uses its first product. */
const COVERS: Record<string, [string, number]> = {
  Coffee: ["bubble-candle", 1],
  Jasmine: ["tealight-candle", 0],
  Lavender: ["lavender-dream", 2],
  Lily: ["bubble-candle", 3],
  "Ocean Breeze": ["drift-cloud", 2],
  "Rose Garden": ["eternal-rose", 2],
  Vanilla: ["modak-candle", 0],
};

/** One round card per fragrance in the catalogue, linking to the shop's fragrance filter. Counts come from the data. */
export function ShopByScent() {
  return (
    <section aria-labelledby="scents-title" className="section-y bg-cream/60">
      <div className="shell">
        <SectionHeading align="center" eyebrow="Shop by scent" title={<span id="scents-title">Find your fragrance.</span>} />
        <ul className="mt-8 flex flex-wrap justify-center gap-x-3 gap-y-6 sm:mt-12 sm:gap-x-8 sm:gap-y-8">
          {allFragrances.map((f, i) => {
            const matches = products.filter((p) => p.fragrance === f || p.fragranceOptions?.includes(f));
            const [slug, n] = COVERS[f] ?? [matches[0]?.slug, 0];
            const image = productBySlug(slug)?.images[n];
            return (
              <li key={f} className="w-[calc(25%-0.5625rem)] sm:w-40 lg:w-[9.5rem]">
                <Reveal delay={i * 0.05}>
                  <Link href={`/shop?fragrance=${encodeURIComponent(f)}`} className="group block rounded-card text-center">
                    <span className="relative mx-auto block aspect-square overflow-hidden rounded-full bg-sand ring-1 ring-accent/25 ring-offset-2 sm:ring-offset-4 ring-offset-ivory transition duration-500 group-hover:shadow-card group-hover:ring-2 group-hover:ring-accent motion-safe:group-hover:-translate-y-1.5">
                      {image && <Image src={image.src} alt={image.alt} fill sizes="(min-width:640px) 160px, 22vw" className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110" />}
                    </span>
                    <span className="h-card mt-2.5 block text-[0.9375rem] sm:mt-4 sm:text-xl text-ink group-hover:text-accent">{f}</span>
                    <span className="block text-[0.6875rem] text-mute sm:text-xs">{matches.length} candle{matches.length === 1 ? "" : "s"}</span>
                  </Link>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
