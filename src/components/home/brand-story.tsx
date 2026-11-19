import Image from "next/image";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { site } from "@/lib/site";

/** Wording follows "About Us" and "Founder's Message" in SCENTURE.docx. */
export function BrandStory() {
  return (
    <section aria-labelledby="story-title" className="mx-auto max-w-[88rem] px-5 py-20 sm:px-8 sm:py-32">
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-20">
        <Reveal className="relative lg:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden bg-sand">
            <Image src="/products/coconut-candle/01.jpg" alt="A Coconut Shell Candle lit, its orange-slice design glowing warmly" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
          </div>
          <div className="absolute -bottom-8 -right-3 hidden aspect-[4/5] w-[42%] overflow-hidden border-[6px] border-ivory bg-sand shadow-[0_30px_60px_-30px_rgb(38_35_31/0.45)] sm:block lg:-right-10">
            <Image src="/products/pillar-candle/01.jpg" alt="A tall ribbed Pillar Candle" fill sizes="18vw" className="object-cover" />
          </div>
        </Reveal>

        <div className="lg:col-span-7 lg:pl-6">
          <SectionHeading
            eyebrow="Our story"
            title={<span id="story-title">A journey of fragrance, warmth and serenity.</span>}
            text="The name Scenture is inspired by “Scent”, symbolizing beautiful fragrances, and “Venture”, representing a meaningful journey. Every candle is handcrafted with care using natural wax and thoughtfully selected fragrances."
          />
          <Reveal delay={0.1}>
            <blockquote className="mt-10 border-l-2 border-gold pl-6">
              <p className="font-display text-2xl italic leading-snug text-bark sm:text-[1.7rem]">
                “I hope whenever you light a Scenture candle, it brings a sense of calmness and makes your space feel a little more like home.”
              </p>
              <footer className="mt-4 text-[0.75rem] uppercase tracking-[0.22em] text-mute">{site.founder}, Founder</footer>
            </blockquote>
          </Reveal>
          <Reveal className="mt-10"><ButtonLink href="/about" variant="outline">Read our story</ButtonLink></Reveal>
        </div>
      </div>
    </section>
  );
}
