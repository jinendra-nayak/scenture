import Image from "next/image";
import { InstagramIcon } from "@/components/ui/icons";
import { buttonClass } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { productBySlug } from "@/data/products";
import { site } from "@/lib/site";
import { WhatsAppChatLink } from "@/components/whatsapp/order-link";

const picks: [string, number][] = [["drift-cloud", 2], ["eternal-rose", 0], ["golden-glow", 0], ["treelyn-candle", 0]];

/** Links out to the real profile. Photos are our own product shots, not scraped feed posts. */
export function InstagramSection() {
  return (
    <section aria-labelledby="ig-title" className="section-y">
      <div className="shell text-center">
        <Reveal><p className="eyebrow">{site.instagramHandle}</p></Reveal>
        <Reveal delay={0.05}><h2 id="ig-title" className="h-section mx-auto mt-4 max-w-2xl text-balance text-ink">Discover Scenture on Instagram</h2></Reveal>
        <ul className="mt-8 sm:mt-12 grid grid-cols-2 gap-2.5 sm:gap-4 md:grid-cols-4">
          {picks.map(([slug, idx]) => {
            const p = productBySlug(slug);
            const im = p?.images[idx];
            if (!p || !im) return null;
            return (
              <li key={slug}>
                <a href={site.instagram} target="_blank" rel="noopener noreferrer" aria-label={`${p.name}, open Scenture on Instagram`} className="group relative block aspect-square overflow-hidden rounded-card bg-sand">
                  <Image src={im.src} alt="" fill sizes="(min-width:768px) 22vw, 50vw" className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]" />
                  <span aria-hidden className="absolute inset-0 flex items-center justify-center bg-ink/0 text-ivory opacity-0 transition-all duration-500 group-hover:bg-ink/35 group-hover:opacity-100">
                    <InstagramIcon className="size-8" />
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <a href={site.instagram} target="_blank" rel="noopener noreferrer" className={buttonClass("solid")}>
            <InstagramIcon className="size-5" /> Follow on Instagram
          </a>
          <WhatsAppChatLink variant="outline">Chat on WhatsApp</WhatsAppChatLink>
        </div>
      </div>
    </section>
  );
}
