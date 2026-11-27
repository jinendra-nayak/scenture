import Link from "next/link";
import { Gift, HandHeart, MessageCircle, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";

/* Only promises found in SCENTURE.docx or the ordering flow. No shipping offer exists, so none is claimed. */
const benefits = [
  { icon: HandHeart, title: "Handcrafted with care", text: "Hand-poured, one candle at a time." },
  { icon: Gift, title: "Gifting & hampers", text: "Curated hampers with elegant packaging.", href: "/contact", link: "Ask us" },
  { icon: MessageCircle, title: "Personal ordering", text: "Check out here and confirm with us on WhatsApp." },
  { icon: ShieldCheck, title: "Damaged on arrival?", text: "Report within 24 hours with an unboxing video.", href: "/policies", link: "Read the policy" },
];

export function Benefits() {
  return (
    <section aria-label="Why Scenture" className="section-y bg-cream/60">
      <ul className="shell grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-10 lg:grid-cols-4">
        {benefits.map(({ icon: Icon, title, text, href, link }, i) => (
          <li key={title}>
            <Reveal delay={i * 0.08} className="flex flex-col items-center text-center">
              <span className="flex size-12 items-center sm:size-14 justify-center rounded-full bg-accent/10 text-accent"><Icon aria-hidden className="size-6" strokeWidth={1.4} /></span>
              <h3 className="h-card mt-3 text-lg sm:mt-4 sm:text-xl text-ink">{title}</h3>
              <p className="mt-2 max-w-60 text-sm leading-relaxed text-mute">{text}</p>
              {href && <Link href={href} className="mt-1 inline-flex min-h-11 min-w-11 items-center justify-center text-sm text-accent underline underline-offset-4 hover:text-accent-hover">{link}</Link>}
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
