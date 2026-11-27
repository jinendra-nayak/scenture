import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";
import { collections } from "@/data/collections";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/icons";
import { site, telHref } from "@/lib/site";
import { enquiryUrl } from "@/lib/whatsapp";
import { CopyrightYear } from "./copyright-year";

export function Footer() {
  const col = "inline-flex min-h-11 items-center text-sm text-ivory/85 transition-colors hover:text-ivory";
  const head = "text-xs font-medium uppercase tracking-[0.24em] text-leaf";
  const icon = "flex size-12 items-center justify-center rounded-full border border-ivory/25 text-ivory/90 transition-colors duration-300 hover:border-ivory hover:bg-ivory hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ivory";
  return (
    <footer className="on-dark bg-accent text-ivory">
      <div className="mx-auto max-w-[88rem] px-5 pb-8 pt-12 sm:px-8 sm:pb-10 sm:pt-24">
        <div className="grid grid-cols-2 gap-x-4 gap-y-9 lg:grid-cols-12 lg:gap-12">
          <div className="col-span-2 lg:col-span-4">
            <Image src="/brand/logo-cream.png" alt="Scenture" width={620} height={698} className="h-20 w-auto sm:h-24" />
            <p className="mt-6 max-w-xs font-display text-2xl leading-snug text-ivory/90">{site.tagline}</p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-ivory/85">{site.description}</p>
          </div>

          <nav aria-label="Shop" className="lg:col-span-2 lg:col-start-6">
            <h2 className={head}>Shop</h2>
            <ul className="mt-3">
              <li><Link className={col} href="/shop">All candles</Link></li>
              {collections.map((c) => (
                <li key={c.slug}><Link className={col} href={`/shop?collection=${c.slug}`}>{c.name}</Link></li>
              ))}
              <li><Link className={col} href="/cart">Your bag</Link></li>
            </ul>
          </nav>

          <nav aria-label="Company" className="lg:col-span-2">
            <h2 className={head}>Scenture</h2>
            <ul className="mt-3">
              <li><Link className={col} href="/about">Our story</Link></li>
              <li><Link className={col} href="/collections">Collections</Link></li>
              <li><Link className={col} href="/contact">Contact</Link></li>
              <li><Link className={col} href="/policies">Returns &amp; refunds</Link></li>
            </ul>
          </nav>

          <div className="col-span-2 lg:col-span-3">
            <h2 className={head}>Order &amp; contact</h2>
            <ul className="mt-5 flex gap-3">
              <li><a className={icon} href={enquiryUrl()} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" title="WhatsApp"><WhatsAppIcon className="size-[1.3rem]" /></a></li>
              <li><a className={icon} href={telHref} aria-label={`Call ${site.phone}`} title="Call us"><Phone className="size-[1.2rem]" strokeWidth={1.4} /></a></li>
              <li><a className={icon} href={site.instagram} target="_blank" rel="noopener noreferrer" aria-label={`Scenture on Instagram, ${site.instagramHandle}`} title="Instagram"><InstagramIcon className="size-[1.3rem]" /></a></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col sm:mt-16 justify-between gap-3 border-t border-ivory/15 pt-6 text-xs text-ivory/80 sm:flex-row sm:pr-20">
          <p>© <Suspense fallback={null}><CopyrightYear /></Suspense> Scenture. All rights reserved.</p>
          <p>Handcrafted candles. Orders confirmed on WhatsApp.</p>
        </div>
      </div>
    </footer>
  );
}
