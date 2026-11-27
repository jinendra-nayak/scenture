"use client";

import { usePathname } from "next/navigation";
import { WhatsAppIcon } from "@/components/ui/icons";
import { enquiryUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

/** Always-reachable WhatsApp button. On product pages the mobile sticky order bar already carries a WhatsApp button, so this is desktop-only there. */
export function FloatingWhatsApp() {
  const path = usePathname();
  const onProduct = path.startsWith("/products/");
  if (path.startsWith("/checkout")) return null; // keeps the form and order buttons clear
  return (
    <a
      href={enquiryUrl()} target="_blank" rel="noopener noreferrer" aria-label="Chat with Scenture on WhatsApp"
      className={cn(
        "fixed right-[max(1rem,env(safe-area-inset-right))] z-50 flex size-14 items-center justify-center rounded-full bg-[#1fa855] text-white shadow-[0_10px_30px_-8px_rgb(0_0_0/0.45)] transition-transform duration-300 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:right-[max(1.5rem,env(safe-area-inset-right))]",
        onProduct ? "hidden lg:flex lg:bottom-6" : "bottom-[max(1.25rem,env(safe-area-inset-bottom))] sm:bottom-6",
      )}
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}
