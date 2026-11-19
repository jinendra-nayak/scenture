import Image from "next/image";
import Link from "next/link";
import { productBySlug } from "@/data/products";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";

/** [product slug, image index, grid placement]. Every tile links to the product it shows. */
const tiles: [string, number, string][] = [
  ["lavender-dream", 4, "col-span-3 row-span-2 md:col-span-4 md:row-span-3"],
  ["bubble-candle", 3, "col-span-3 row-span-1 md:col-span-4 md:row-span-2"],
  ["coconut-candle", 0, "col-span-3 row-span-2 md:col-span-4 md:row-span-3"],
  ["modak-candle", 0, "col-span-3 row-span-1 md:col-span-4 md:row-span-2"],
  ["drift-cloud", 0, "col-span-2 row-span-2 md:col-span-3 md:row-span-3"],
  ["yin-yang-candle", 0, "col-span-2 row-span-2 md:col-span-3 md:row-span-3"],
  ["pillar-candle", 0, "col-span-2 row-span-2 md:col-span-3 md:row-span-3"],
];

export function LifestyleGallery() {
  return (
    <section aria-labelledby="gallery-title" className="mx-auto max-w-[88rem] px-5 py-20 sm:px-8 sm:py-28">
      <SectionHeading eyebrow="In the glow" title={<span id="gallery-title">Candles, as we see them.</span>} text="A closer look at the shapes, colours and quiet corners our candles live in." />
      <ul className="mt-12 grid auto-rows-[9.5rem] grid-cols-6 gap-2.5 sm:auto-rows-[12rem] sm:gap-4 md:grid-cols-12 md:auto-rows-[7.5rem] lg:auto-rows-[9rem]">
        {tiles.map(([slug, idx, place], i) => {
          const p = productBySlug(slug);
          const im = p?.images[idx];
          if (!p || !im) return null;
          return (
            <li key={slug} className={cn("relative", place)}>
              <Reveal delay={(i % 3) * 0.07} className="size-full">
                <Link href={`/products/${slug}`} className="group relative block size-full overflow-hidden bg-sand">
                  <Image src={im.src} alt={im.alt} fill sizes="(min-width:768px) 33vw, 50vw" className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.05]" />
                  <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100" />
                  <span className="h-card absolute bottom-3 left-4 text-xl text-ivory opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">{p.name}</span>
                </Link>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
