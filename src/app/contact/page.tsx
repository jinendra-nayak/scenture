import type { Metadata } from "next";
import { Phone } from "lucide-react";
import { buttonClass } from "@/components/ui/button";
import { InstagramIcon } from "@/components/ui/icons";
import { WhatsAppChatLink } from "@/components/whatsapp/order-link";
import { site, telHref } from "@/lib/site";

export const metadata: Metadata = { title: "Contact", description: "Ask about Scenture candles on WhatsApp, by phone or on Instagram." };

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-[88rem] px-5 pb-24 pt-10 sm:px-8 sm:pt-16">
      <p className="eyebrow">Contact</p>
      <h1 className="h-section mt-4 text-ink">Let&apos;s talk candles.</h1>
      <p className="mt-6 max-w-xl text-base leading-relaxed sm:text-lg text-mute">
        Add candles to your bag and check out here; your order is confirmed on WhatsApp. For customization requests, bulk orders or hamper enquiries, message us there too.
      </p>
      <ul className="mt-12 grid gap-4 lg:grid-cols-3">
        <li className="flex flex-col rounded-card border border-ink/15 bg-cream/50 p-7 sm:p-8">
          <h2 className="h-card text-2xl text-ink">WhatsApp</h2>
          <p className="mt-2 flex-1 text-mute">The fastest way to ask a question.</p>
          <WhatsAppChatLink className="mt-6">Chat on WhatsApp</WhatsAppChatLink>
        </li>
        <li className="flex flex-col rounded-card border border-ink/15 bg-cream/50 p-7 sm:p-8">
          <h2 className="h-card text-2xl text-ink">Call</h2>
          <p className="mt-2 flex-1 text-mute">{site.phone}</p>
          <a href={telHref} className={buttonClass("outline", "mt-6")}><Phone className="size-[1.1rem]" strokeWidth={1.5} /> Call us</a>
        </li>
        <li className="flex flex-col rounded-card border border-ink/15 bg-cream/50 p-7 sm:p-8">
          <h2 className="h-card text-2xl text-ink">Instagram</h2>
          <p className="mt-2 flex-1 text-mute">{site.instagramHandle}</p>
          <a href={site.instagram} target="_blank" rel="noopener noreferrer" className={buttonClass("outline", "mt-6")}><InstagramIcon className="size-[1.1rem]" /> Follow us</a>
        </li>
      </ul>

      <section className="mt-20 max-w-3xl" aria-labelledby="custom-title">
        <h2 id="custom-title" className="h-section text-ink">Customization, gifting &amp; hampers</h2>
        <p className="mt-5 text-base leading-relaxed sm:text-lg text-mute">
          At Scenture, we believe every candle should feel personal and meaningful. That&apos;s why we offer customization options in fragrance, colour and design, so you can create something that truly reflects your style, occasion or emotion. Our curated hamper options combine aesthetic candles and elegant packaging for celebrations, wedding return gifts, corporate gifting and thoughtful gestures.
        </p>
      </section>
    </div>
  );
}
