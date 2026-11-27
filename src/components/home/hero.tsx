import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { WhatsAppChatLink } from "@/components/whatsapp/order-link";

/** Swap for any warm, lit photograph. */
const PHOTO = { src: "/products/coconut-candle/01.jpg", alt: "A lit Coconut Shell Candle, its flame casting a warm amber glow" };

/**
 * Full-width hero that runs up behind the clear header. The only lit photograph is upright, so on wide screens it
 * fills the right side and melts into the dark; on phones it sits above the text.
 * The entrance is CSS (works before JavaScript loads) and is switched off by "reduce motion".
 */
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="on-dark relative -mt-[calc(4.25rem+1px)] flex min-h-[calc(100svh-2rem)] sm:min-h-[calc(100svh-2.25rem)] items-end overflow-hidden bg-night text-ivory sm:-mt-[calc(5.5rem+1px)] lg:items-center">
      <div className="absolute inset-x-0 bottom-[44%] top-0 overflow-hidden lg:bottom-0 lg:left-[38%]">
        <Image src={PHOTO.src} alt={PHOTO.alt} fill priority quality={82} sizes="(min-width:1024px) 62vw, 100vw" className="settle object-cover object-[50%_70%] lg:object-[50%_45%]" />
        {/* scrims keep the text and header readable */}
        <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-night via-night/40 to-night/10 lg:bg-gradient-to-r lg:from-night lg:via-night/15 lg:to-transparent" />
        <span aria-hidden className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-night/70 to-transparent" />
        <span aria-hidden className="breathe absolute inset-0 bg-[radial-gradient(closest-side_at_50%_45%,rgb(255_170_80/0.28),transparent)] mix-blend-screen" />
      </div>

      <div className="shell relative w-full pb-10 pt-36 lg:pb-16">
        <div className="max-w-2xl">
          <p className="rise text-[0.6875rem] font-medium uppercase tracking-[0.16em] sm:text-xs sm:tracking-[0.26em] text-ivory [text-shadow:0_1px_8px_rgb(34_40_25/0.9)] [animation-delay:0.1s] lg:text-leaf">Handcrafted candles · Scenture</p>
          <h1 id="hero-title" className="h-hero rise mt-5 text-ivory [animation-delay:0.2s]">
            Make every moment <em className="font-medium text-leaf">glow.</em>
          </h1>
          <p className="rise mt-4 max-w-md text-pretty text-base sm:mt-6 sm:text-lg leading-relaxed text-ivory/85 [animation-delay:0.38s]">
            Beautifully crafted candles designed to bring warmth, elegance and character into your everyday spaces.
          </p>
          <div className="rise mt-7 flex sm:mt-9 flex-col gap-3 [animation-delay:0.52s] sm:flex-row">
            <ButtonLink href="/shop" className="group">
              Shop the collection <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </ButtonLink>
            <WhatsAppChatLink variant="ghost-light">Chat on WhatsApp</WhatsAppChatLink>
          </div>
          <p className="rise mt-7 border-t border-ivory/20 pt-4 text-[0.6875rem] uppercase tracking-[0.12em] sm:mt-10 sm:pt-5 sm:text-xs sm:tracking-[0.22em] text-ivory/70 [animation-delay:0.66s]">
            Hand-poured · Natural wax · Customizable
          </p>
        </div>
      </div>
    </section>
  );
}
