"use client";

import { useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useMotionValueEvent, useScroll } from "motion/react";
import { enquiryUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

/** Always-reachable WhatsApp button. On product pages the mobile sticky order bar already carries a WhatsApp button, so this is desktop-only there. */
export function FloatingWhatsApp() {
  const path = usePathname();
  const { scrollY, scrollYProgress } = useScroll();
  const [tucked, setTucked] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  // phones only: hide while scrolling down and at the page end, return on scrolling up
  useMotionValueEvent(scrollY, "change", (y) => {
    setPastHero(y > window.innerHeight * 0.6);
    const delta = y - (scrollY.getPrevious() ?? 0);
    if (scrollYProgress.get() > 0.97) setTucked(true);
    else if (Math.abs(delta) > 2) setTucked(delta > 0 && y > 200);
  });
  const onProduct = path.startsWith("/products/");
  if (path.startsWith("/checkout") || path === "/cart") return null; // keeps the form and order buttons clear
  return (
    <a
      href={enquiryUrl()} target="_blank" rel="noopener noreferrer" aria-label="Chat with Scenture on WhatsApp"
      className={cn(
        "fab fixed right-[max(1rem,env(safe-area-inset-right))] z-50 flex size-12 sm:size-14 items-center justify-center rounded-full bg-white shadow-card ring-1 ring-ink/10 transition duration-300 motion-safe:hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:right-[max(1.5rem,env(safe-area-inset-right))]",
        onProduct ? "hidden lg:flex lg:bottom-6" : "bottom-[max(1rem,env(safe-area-inset-bottom))] sm:bottom-6",
        (tucked || (path === "/" && !pastHero)) && "max-sm:pointer-events-none max-sm:translate-y-24 max-sm:opacity-0 max-sm:focus-visible:translate-y-0 max-sm:focus-visible:opacity-100",
      )}
    >
      <Image src="/brand/whatsapp.png" alt="" width={36} height={36} className="size-8 sm:size-9" />
    </a>
  );
}
