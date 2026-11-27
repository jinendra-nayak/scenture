"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, ShoppingBag } from "lucide-react";
import { motion } from "motion/react";
import { InstagramIcon } from "@/components/ui/icons";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { useCart } from "@/components/cart/use-cart";
import { useCartUI } from "@/components/cart/cart-provider";
import { SearchOverlay } from "./search-overlay";
import { MenuIcon, MobileMenu } from "./mobile-menu";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const bar = useRef<HTMLElement>(null);
  const [headerBottom, setHeaderBottom] = useState(120);
  const [origin, setOrigin] = useState({ x: 36, y: 60 });
  const { count } = useCart();
  const { openCart } = useCartUI();

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  // measure the real bottom of the header (announcement bar + header) so the menu never sits under it
  const openMenu = () => {
    setHeaderBottom(Math.round(bar.current?.getBoundingClientRect().bottom ?? 120));
    const b = toggle.current?.getBoundingClientRect();
    if (b) setOrigin({ x: Math.round(b.left + 24), y: Math.round(b.top + b.height / 2) });
    setMenu(true);
  };
  const closeMenu = useCallback(() => setMenu(false), []);

  const overHero = usePathname() === "/" && !scrolled;
  const onDark = overHero || menu; // photo or green menu behind the bar
  const tone = onDark ? "text-ivory hover:text-leaf" : "text-ink hover:text-accent";
  const icon = cn("relative -m-1 flex size-11 items-center justify-center rounded-full transition-colors", tone);

  return (
    <>
      <header
        ref={bar}
        className={cn(
          "sticky top-0 z-40 transition-[background-color,box-shadow,border-color] duration-500",
          scrolled && !menu ? "border-b border-ink/10 bg-ivory/92 shadow-[0_10px_30px_-24px_rgb(48_58_32/0.5)] backdrop-blur-md" : "border-b border-transparent",
          onDark ? "on-dark bg-transparent" : !scrolled && "bg-ivory",
        )}
      >
        <div className={cn("mx-auto grid max-w-[88rem] grid-cols-[1fr_auto_1fr] items-center px-4 transition-[height] duration-500 sm:px-8", scrolled ? "h-[3.75rem] sm:h-[4.25rem]" : "h-[4.25rem] sm:h-[5.5rem]")}>
          <div className="flex items-center">
            <button
              ref={toggle} type="button" aria-expanded={menu} aria-controls="mobile-menu" aria-label={menu ? "Close menu" : "Open menu"}
              onClick={() => (menu ? closeMenu() : openMenu())}
              className={cn("group relative -m-1 flex min-h-11 items-center gap-3 rounded-full p-1 transition-colors lg:pr-3", tone)}
            >
              <span className="flex size-11 items-center justify-center"><MenuIcon open={menu} /></span>
              <span className="relative hidden h-5 w-12 overflow-hidden text-label uppercase tracking-[0.18em] lg:block" aria-hidden>
                <span className={cn("absolute inset-0 transition-transform duration-500 ease-out", menu ? "-translate-y-full" : "")}>Menu</span>
                <span className={cn("absolute inset-0 translate-y-full transition-transform duration-500 ease-out", menu ? "translate-y-0" : "")}>Close</span>
              </span>
            </button>
            <Link href="/shop" className={cn("group relative hidden py-3 pl-4 text-label uppercase tracking-[0.18em] transition-colors lg:block", tone)}>
              Shop
              <span className="absolute inset-x-0 -bottom-0.5 left-4 h-px origin-left scale-x-0 bg-current transition-transform duration-500 group-hover:scale-x-100" />
            </Link>
          </div>

          <Link href="/" aria-label="Scenture home" className="justify-self-center">
            <Image src={onDark ? "/brand/logo-cream.png" : "/brand/logo-sage.png"} alt="Scenture" width={620} height={698} priority className={cn("w-auto transition-[height] duration-500", scrolled ? "h-11 sm:h-12" : "h-[3.25rem] sm:h-16")} />
          </Link>

          <div className="flex items-center justify-end gap-0.5">
            <a href={site.instagram} target="_blank" rel="noopener noreferrer" className={cn(icon, "hidden sm:flex")} aria-label="Scenture on Instagram">
              <InstagramIcon className="size-[1.3rem]" />
            </a>
            <button type="button" className={icon} aria-label="Search" onClick={() => setSearch(true)}>
              <Search className="size-[1.3rem]" strokeWidth={1.4} />
            </button>
            <button type="button" className={icon} aria-label={`Open bag, ${count} item${count === 1 ? "" : "s"}`} onClick={openCart}>
              <ShoppingBag className="size-[1.3rem]" strokeWidth={1.4} />
              {count > 0 && (
                <motion.span key={count} initial={{ scale: 1.7 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 420, damping: 14 }}
                  className={cn(onDark ? "bg-ivory text-accent" : "bg-accent text-ivory", "absolute right-0.5 top-1 flex min-w-[1.15rem] items-center justify-center rounded-full px-1 text-xs font-medium leading-[1.15rem]")} aria-hidden>
                  {count}
                </motion.span>
              )}
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={menu} onClose={closeMenu} headerBottom={headerBottom} origin={origin} toggle={toggle} />

      {search && <SearchOverlay onClose={() => setSearch(false)} />}
    </>
  );
}
