import Image from "next/image";
import { ButtonLink } from "@/components/ui/button";
import { ImageReveal } from "@/components/ui/reveal";
import { Parallax } from "@/components/ui/parallax";
import { productBySlug } from "@/data/products";
import { WhatsAppChatLink } from "@/components/whatsapp/order-link";

/** Swap this slug to change the small framed photo in the hero (it was the Bubble Candle). */
const FRAME_SLUG = "winter-reindeer-light-candle";

/** Editorial hero: an arched main photograph with two overlapping frames, all from the real product shoots. */
export function Hero() {
  const frame = productBySlug(FRAME_SLUG)?.images[0];
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-[88rem] items-center gap-10 px-5 pb-16 pt-8 sm:px-8 lg:min-h-[calc(100svh-7.5rem)] lg:grid-cols-12 lg:gap-6 lg:pb-12 lg:pt-6">
        <div className="lg:col-span-6 lg:pr-8">
          <p className="eyebrow animate-[fadeUp_1s_0.1s_both]">Handcrafted candles · Scenture</p>
          <h1 id="hero-title" className="h-hero mt-6 text-balance text-ink animate-[fadeUp_1.1s_0.2s_both]">
            Make Every Moment <em className="font-medium text-sage-deep">Glow.</em>
          </h1>
          <p className="mt-7 max-w-md text-pretty text-lg leading-relaxed text-mute animate-[fadeUp_1.1s_0.4s_both]">
            Beautifully crafted candles designed to bring warmth, elegance and character into your everyday spaces.
          </p>
          <div className="mt-10 flex flex-col gap-3 animate-[fadeUp_1.1s_0.55s_both] sm:flex-row">
            <ButtonLink href="/shop">Shop collection</ButtonLink>
            <WhatsAppChatLink variant="outline">Order on WhatsApp</WhatsAppChatLink>
          </div>
          <p className="mt-10 border-t border-ink/15 pt-6 text-[0.75rem] uppercase tracking-[0.22em] text-mute animate-[fadeUp_1.1s_0.7s_both]">
            Hand-poured · Natural wax · Customizable
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-xl lg:col-span-6 lg:max-w-none">
          <div className="relative ml-auto aspect-[4/5] w-[72%] sm:w-[66%]">
            <Parallax speed={0.05} className="absolute inset-0">
              <ImageReveal delay={0.15} className="absolute inset-0 overflow-hidden rounded-t-[999px] bg-sand">
                <Image src="/products/lavender-dream/03.jpg" alt="Lavender Dream candle seen from above, its white daisy in full bloom" fill priority sizes="(min-width:1024px) 34vw, 70vw" className="object-cover" />
              </ImageReveal>
            </Parallax>
          </div>
          {frame && (
            <Parallax speed={-0.06} className="absolute -bottom-6 left-0 aspect-[4/5] w-[44%] sm:w-[40%]">
              <ImageReveal delay={0.45} className="absolute inset-0 overflow-hidden border-[6px] border-ivory bg-sand shadow-[0_30px_60px_-30px_rgb(38_35_31/0.45)]">
                <Image src={frame.src} alt={frame.alt} fill priority sizes="(min-width:1024px) 20vw, 40vw" className="object-cover" />
              </ImageReveal>
            </Parallax>
          )}
          <Parallax speed={-0.11} className="absolute left-[6%] top-[4%] aspect-square w-[26%]">
            <ImageReveal delay={0.7} className="absolute inset-0 overflow-hidden rounded-full border-[5px] border-ivory bg-sand shadow-[0_24px_50px_-28px_rgb(38_35_31/0.5)]">
              <Image src="/products/drift-cloud/03.jpg" alt="Drift Cloud candle from above, a cream cloud on blue wax" fill sizes="(min-width:1024px) 12vw, 24vw" className="object-cover" />
            </ImageReveal>
          </Parallax>
        </div>
      </div>
    </section>
  );
}
