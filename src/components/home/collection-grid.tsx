import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { collections } from "@/data/collections";
import { productBySlug, productsInCollection } from "@/data/products";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";

export function CollectionGrid() {
  return (
    <section aria-labelledby="collections-title" className="mx-auto max-w-[88rem] px-5 py-20 sm:px-8 sm:py-28">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <SectionHeading eyebrow="Shop by collection" title={<span id="collections-title">Find your kind of glow.</span>} />
        <Reveal><Link href="/collections" className="text-sm uppercase tracking-[0.18em] text-ink underline underline-offset-8 hover:text-sage-deep">All collections</Link></Reveal>
      </div>

      <ul className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5">
        {collections.map((c, i) => {
          const cover = productBySlug(c.cover)?.images[0];
          const count = productsInCollection(c.slug).length;
          return (
            <li key={c.slug} className={cn(i === 1 && "sm:mt-12")}>
              <Reveal delay={i * 0.08}>
                <Link href={`/shop?collection=${c.slug}`} className="group block">
                  <span className="relative block aspect-[4/5] sm:aspect-[3/4] overflow-hidden bg-sand">
                    {cover && <Image src={cover.src} alt={cover.alt} fill sizes="(min-width:640px) 33vw, 100vw" className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.05]" />}
                    <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
                    <span className="absolute inset-x-0 bottom-0 p-4 text-ivory sm:p-6">
                      <span className="block text-[0.75rem] uppercase tracking-[0.22em] text-ivory/80">{count} candle{count === 1 ? "" : "s"}</span>
                      <span className="h-card mt-1 flex items-center justify-between gap-2 text-2xl sm:text-[1.9rem]">
                        {c.name}
                        <ArrowUpRight className="size-5 shrink-0 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.4} />
                      </span>
                    </span>
                  </span>
                </Link>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
