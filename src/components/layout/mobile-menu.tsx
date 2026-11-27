"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Phone } from "lucide-react";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/icons";
import { productBySlug } from "@/data/products";
import { nav, site, telHref } from "@/lib/site";
import { enquiryUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

/** Photo shown beside each link on wider (tablet) screens; real product shots only. */
const preview: Record<string, [string, number]> = {
  "/": ["lavender-dream", 2],
  "/shop": ["bubble-candle", 0],
  "/collections": ["modak-candle", 0],
  "/about": ["coconut-candle", 0],
  "/contact": ["drift-cloud", 2],
};

/** Animated three-bar icon that morphs into a cross. */
export function MenuIcon({ open }: { open: boolean }) {
  const bar = "absolute left-0 block h-[1.5px] w-6 origin-center bg-current";
  const t = { duration: 0.45, ease };
  return (
    <span aria-hidden className="relative block size-6">
      <motion.span className={bar} style={{ top: 5 }} animate={open ? { y: 6.5, rotate: 45 } : { y: 0, rotate: 0 }} transition={t} />
      <motion.span className={bar} style={{ top: 11.5 }} animate={{ opacity: open ? 0 : 1, scaleX: open ? 0.2 : 1 }} transition={{ duration: 0.25 }} />
      <motion.span className={bar} style={{ top: 18 }} animate={open ? { y: -6.5, rotate: -45 } : { y: 0, rotate: 0 }} transition={t} />
    </span>
  );
}

/**
 * Full-screen menu: grows out of the hamburger as a circle, links rise in one by one,
 * hover/tap shows an arrow + underline sweep, tablets get a photo that follows the hovered link.
 */
export function MobileMenu({ open, onClose, headerBottom, origin: o, toggle }: { open: boolean; onClose: () => void; headerBottom: number; origin: { x: number; y: number }; toggle: React.RefObject<HTMLButtonElement | null> }) {
  const root = useRef<HTMLDivElement>(null);
  const path = usePathname();
  const [hover, setHover] = useState<string | null>(null);

  // a11y: lock scroll, Escape closes, Tab loops (toggle + menu), focus returns to the toggle
  useEffect(() => {
    if (!open) return;
    const btn = toggle.current;
    const focusables = () => [btn, ...Array.from(root.current?.querySelectorAll<HTMLElement>("a[href],button:not([disabled])") ?? [])].filter(Boolean) as HTMLElement[];
    root.current?.querySelector<HTMLElement>("a[href]")?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.body.dataset.menu = "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose();
      if (e.key !== "Tab") return;
      const f = focusables();
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = prev; delete document.body.dataset.menu; btn?.focus(); };
  }, [open, onClose, toggle]);

  const shown = hover ?? path;
  const [slug, idx] = preview[shown] ?? preview["/"];
  const img = productBySlug(slug)?.images[idx];
  const origin = `${o.x}px ${o.y}px`;
  const circle = (r: string) => `circle(${r} at ${origin})`;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={root} data-lenis-prevent id="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu"
          initial={{ clipPath: circle("0px") }} animate={{ clipPath: circle("160vmax") }} exit={{ clipPath: circle("0px"), transition: { duration: 0.5, ease: [0.65, 0, 0.35, 1] } }}
          transition={{ duration: 0.85, ease: [0.65, 0, 0.35, 1] }}
          style={{ paddingTop: headerBottom + 16 }}
          className="no-scrollbar fixed inset-0 on-dark z-30 overflow-y-auto bg-accent px-6 pb-10 lg:px-12"
        >
          <div style={{ minHeight: `calc(100svh - ${headerBottom + 16}px - 2.5rem)` }} className="mx-auto grid max-w-5xl content-between gap-10 md:content-center md:grid-cols-[1.1fr_0.9fr] md:items-center md:gap-16">
            <div className="flex h-full flex-col justify-center">
              <nav aria-label="Mobile" onMouseLeave={() => setHover(null)}>
                <ul>
                  {nav.map((n, i) => {
                    const here = path === n.href;
                    return (
                      <li key={n.href} className="relative overflow-hidden border-b border-ivory/20">
                        <Link
                          href={n.href} onClick={onClose} onMouseEnter={() => setHover(n.href)} onFocus={() => setHover(n.href)} aria-current={here ? "page" : undefined}
                          className="group relative flex min-h-[4.25rem] items-center gap-4 py-2 text-ivory sm:min-h-24 lg:min-h-[clamp(3.75rem,9.5svh,7.25rem)] lg:gap-8"
                        >
                          <motion.span
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 + i * 0.07 }}
                            className={cn("w-7 shrink-0 text-xs tabular-nums lg:w-10 lg:text-sm tracking-[0.18em] transition-colors duration-300 group-hover:text-leaf group-active:text-leaf", here ? "text-leaf" : "text-ivory/75")}
                          >
                            {String(i + 1).padStart(2, "0")}
                          </motion.span>
                          <span className="block overflow-hidden py-1 pr-4 transition-transform duration-500 ease-out group-hover:translate-x-3 group-active:translate-x-3">
                            <motion.span
                              initial={{ y: "110%" }} animate={{ y: 0 }} exit={{ y: "110%", transition: { duration: 0.25, delay: 0 } }} transition={{ duration: 0.8, ease, delay: 0.4 + i * 0.07 }}
                              className="h-card block text-[2.3rem] leading-none sm:text-[3rem] lg:text-[clamp(2.4rem,6.4svh,5rem)]"
                            >
                              {n.label}
                            </motion.span>
                          </span>
                          {here && <span aria-hidden className="size-1.5 rounded-full bg-leaf" />}
                          <ArrowUpRight aria-hidden strokeWidth={1.3} className="ml-auto size-6 lg:size-9 -translate-x-3 text-leaf opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100 group-active:translate-x-0 group-active:opacity-100" />
                          {/* underline sweep */}
                          <span aria-hidden className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-leaf transition-transform duration-700 ease-out group-hover:scale-x-100 group-active:scale-x-100" />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, transition: { duration: 0.15, delay: 0 } }} transition={{ delay: 0.85, duration: 0.7, ease }} className="mt-8 lg:mt-[clamp(1rem,3.5svh,2.5rem)]">
                <p className="font-display text-xl italic text-leaf">Make every moment glow.</p>
                <ul className="mt-5 flex gap-3">
                  {[
                    { href: enquiryUrl(), label: "Chat on WhatsApp", icon: <WhatsAppIcon className="size-6" />, solid: true, ext: true },
                    { href: telHref, label: `Call ${site.phone}`, icon: <Phone className="size-6" strokeWidth={1.4} />, ext: false },
                    { href: site.instagram, label: `Scenture on Instagram, ${site.instagramHandle}`, icon: <InstagramIcon className="size-6" />, ext: true },
                  ].map((c, k) => (
                    <motion.li key={c.label} initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, transition: { duration: 0.15, delay: 0 } }} transition={{ delay: 0.95 + k * 0.08, type: "spring", stiffness: 380, damping: 22 }}>
                      <a
                        href={c.href} aria-label={c.label} {...(c.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className={cn("flex size-14 items-center justify-center rounded-full transition-all duration-300 hover:-translate-y-1 active:scale-95", c.solid ? "bg-ivory text-accent hover:bg-leaf" : "border border-ivory/40 text-ivory hover:bg-ivory hover:text-accent")}
                      >
                        {c.icon}
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </div>

            {/* photo follows the hovered link (tablet and up) */}
            <div aria-hidden className="relative hidden aspect-[4/5] w-full overflow-hidden rounded-card bg-sand md:block lg:max-h-[calc(100svh-14rem)] lg:justify-self-end">
              <AnimatePresence mode="popLayout">
                {img && (
                  <motion.div key={shown} initial={{ opacity: 0, scale: 1.12 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8, ease }} className="absolute inset-0">
                    <Image src={img.src} alt="" fill sizes="(min-width:1024px) 38vw, 40vw" className="object-cover" />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
