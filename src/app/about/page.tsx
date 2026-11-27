import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/button";
import { collections } from "@/data/collections";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Story",
  description: "Scenture: a journey of fragrance, warmth and serenity. Handcrafted, hand-poured candles made with natural wax and thoughtfully selected fragrances.",
};

/* Copy follows "About Us" and "Founder's Message" in SCENTURE.docx. */
export default function AboutPage() {
  return (
    <div>
      <section className="mx-auto grid max-w-[88rem] items-center gap-12 px-5 pb-14 sm:pb-20 pt-10 sm:px-8 sm:pt-16 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-6">
          <p className="eyebrow">Our story</p>
          <h1 className="h-hero mt-5 text-balance text-ink">A journey of fragrance, <em className="text-accent">warmth and serenity.</em></h1>
          <p className="mt-8 max-w-lg text-base leading-relaxed sm:text-lg text-mute">
            The name Scenture is inspired by the perfect blend of “Scent”, symbolizing beautiful fragrances, and “Venture”, representing a meaningful journey. Together, they reflect our passion for creating candles that do more than simply light a room: they create feelings, memories, and moments of comfort.
          </p>
        </div>
        <div className="relative lg:col-span-6">
          <div className="relative ml-auto aspect-[4/5] w-[78%] overflow-hidden rounded-card bg-sand">
            <Image src="/products/bubble-candle/02.jpg" alt="Bubble Candle on a wooden slice" fill priority sizes="(min-width:1024px) 40vw, 80vw" className="object-cover" />
          </div>
          <div className="absolute -bottom-6 left-0 aspect-square w-[40%] overflow-hidden border-[6px] border-ivory rounded-card bg-sand">
            <Image src="/products/lavender-dream/03.jpg" alt="Lavender Dream candle from above" fill sizes="25vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl space-y-6 px-5 pb-14 sm:pb-20 text-base leading-relaxed sm:text-lg text-mute sm:px-8">
        <p>At Scenture, every candle is handcrafted with care using natural wax and thoughtfully selected fragrances. Each piece is hand-poured with love to ensure a clean, long-lasting burn that gently fills your space with warmth and soothing aromas.</p>
        <p>We believe a candle is more than just décor: it is an experience. It&apos;s the calming glow after a long day, the cozy ambiance shared with loved ones, and the comforting fragrance that turns everyday moments into something special. Our mission is to create candles that bring peace, elevate moods, and make every space feel a little more like home.</p>
        <p>Whether you are unwinding in solitude, celebrating meaningful moments, or searching for the perfect heartfelt gift, Scenture is designed to bring light, tranquility, and elegance into your life.</p>
      </section>

      <section className="on-dark bg-night py-14 text-ivory sm:py-28">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <p className="text-xs font-medium uppercase tracking-[0.26em] text-leaf">Founder&apos;s message</p>
          <div className="mt-6 space-y-5 text-base leading-relaxed sm:text-lg text-ivory/85">
            <p>I always wanted to create something of my own: something meaningful, warm, and personal. While exploring different ideas, I came across scented candles and realized how something as small as a candle can completely change the feeling of a space.</p>
            <p>A soft fragrance, a warm glow, and suddenly a room feels calmer, cozier, and more comforting. That simple feeling became the beginning of Scenture.</p>
            <p>Every candle is thoughtfully handcrafted with care to create not just a fragrance, but a feeling: one that brings comfort, peace, and warmth into your space. Scenture is all about celebrating the little moments that make life feel special.</p>
            <p>I invite you to explore Scenture candles, created to help you slow down, unwind, and forget the stress of everyday life, even if just for a little while.</p>
          </div>
          <p className="mt-8 font-display text-2xl italic">Warm regards,<br />{site.founder}, Founder, Scenture</p>
        </div>
      </section>

      <section className="py-14 sm:py-28">
        <div className="mx-auto max-w-[88rem] px-5 sm:px-8">
          <h2 className="h-section max-w-2xl text-ink">What we make</h2>
          <ul className="mt-12 grid gap-px bg-ink/15 sm:grid-cols-3">
            {collections.map((c) => (
              <li key={c.slug} className="bg-ivory p-8">
                <h3 className="h-card text-2xl text-ink">{c.name}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-mute">{c.blurb}</p>
              </li>
            ))}
          </ul>
          <ButtonLink href="/shop" className="mt-12">Shop the collection</ButtonLink>
        </div>
      </section>
    </div>
  );
}
