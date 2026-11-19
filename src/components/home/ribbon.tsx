import { products } from "@/data/products";
import { Marquee } from "@/components/ui/marquee";

/** A quiet ribbon of the real product names between sections. */
export function Ribbon() {
  return (
    <div className="border-y border-ink/15 bg-cream py-5" aria-label="Our candles">
      <Marquee
        speed={70}
        items={products.map((p) => <span key={p.slug} className="font-display text-2xl italic text-bark sm:text-3xl">{p.name}</span>)}
      />
    </div>
  );
}
