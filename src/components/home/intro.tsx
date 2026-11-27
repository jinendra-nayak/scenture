import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";

/** Short brand statement, worded from "About Us" in SCENTURE.docx. */
export function Intro() {
  return (
    <section aria-labelledby="intro-title" className="shell section-y text-center">
      <Reveal y={10}><p className="eyebrow">Scent + Venture</p></Reveal>
      <Reveal delay={0.05}>
        <h2 id="intro-title" className="h-section mx-auto mt-4 max-w-3xl text-ink">Candles that create feelings, memories and moments of comfort.</h2>
      </Reveal>
      <Reveal delay={0.12}>
        <p className="mx-auto mt-4 max-w-xl text-pretty text-base sm:mt-6 sm:text-lg leading-relaxed text-mute">
          Every Scenture candle is handcrafted with natural wax and thoughtfully selected fragrances, then hand-poured to fill your space with warmth.
        </p>
        <Link href="/about" className="mt-5 inline-flex min-h-11 items-center text-label uppercase tracking-[0.18em] text-accent underline underline-offset-8 hover:text-accent-hover">Our story</Link>
      </Reveal>
    </section>
  );
}
