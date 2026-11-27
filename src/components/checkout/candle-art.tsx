"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { animate, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

/*
 * A real photograph of the unlit Lavender Dream jar; the flame is drawn over its wick.
 * Coordinates are pixels of public/brand/candle-lavender.jpg (960 x 1200, see scripts/prepare-assets.py).
 */
const X = 469; // wick
const BASE = 366; // bottom of the flame, part-way down the exposed wick
const HEIGHT = 244;
const HALF = 40;
const TIP = { x: 464, y: 301 };
/* outline of the photographed wick (about 25 px wide), so the charring covers it exactly */
const WICK = "M 460 410 C 457 385 453 360 452 338 C 451 324 452 314 455 308 C 458 301 463 303 466 303 C 470 303 473 297 476 299 C 479 303 475 312 475 330 C 475 352 479 375 483 410 Z";

/** Teardrop with a round bottom at `base` and a pointed tip that leans by `sway`. */
function drop(h: number, w: number, sway: number, base = BASE) {
  const p = (dx: number, up: number, lean = 0) => `${(X + dx + sway * lean).toFixed(1)} ${(base - h * up).toFixed(1)}`;
  return [
    `M ${p(0, 0)}`,
    `C ${p(w * 0.95, 0)} ${p(w * 1.16, 0.3, 0.1)} ${p(w * 0.58, 0.55, 0.3)}`,
    `C ${p(w * 0.24, 0.73, 0.6)} ${p(w * 0.05, 0.87, 0.9)} ${p(0, 1, 1)}`,
    `C ${p(-w * 0.05, 0.87, 0.9)} ${p(-w * 0.24, 0.73, 0.6)} ${p(-w * 0.58, 0.55, 0.3)}`,
    `C ${p(-w * 1.16, 0.3, 0.1)} ${p(-w * 0.95, 0)} ${p(0, 0)} Z`,
  ].join(" ");
}

/** The faint blue base where the wax vapour first meets air and burns completely. */
function cup(h: number, w: number) {
  const y = (up: number) => (BASE - h * up).toFixed(1);
  return `M ${X - w * 0.8} ${y(0.22)} C ${X - w * 0.95} ${y(0.04)} ${X - w * 0.5} ${y(-0.02)} ${X} ${y(-0.02)} C ${X + w * 0.5} ${y(-0.02)} ${X + w * 0.95} ${y(0.04)} ${X + w * 0.8} ${y(0.22)} C ${X + w * 0.45} ${y(0.1)} ${X - w * 0.45} ${y(0.1)} ${X - w * 0.8} ${y(0.22)} Z`;
}

const ease = (t: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 3);

/** Flame size from the moment of lighting: a small blue bead, a quick flare, then it settles. */
function growth(t: number) {
  if (t < 0.25) return 0;
  if (t < 0.9) return 0.12 + 0.2 * ease((t - 0.25) / 0.65);
  if (t < 1.6) return 0.32 + 0.82 * ease((t - 0.9) / 0.7);
  return 1 + 0.14 * Math.max(0, 1 - ease((t - 1.6) / 0.9));
}

/**
 * The confirmation moment. Unlit while the order is pending; once the shopper confirms, the wick catches and the
 * flame burns with its three visible regions: dark unburnt-vapour core around the wick, bright yellow-white body
 * (glowing soot), and a blue base, inside a faint hot outer veil. "Reduce motion" shows a still lit candle.
 */
export function CandleArt({ lit }: { lit: boolean }) {
  const reduce = useReducedMotion();
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || !lit) return;
    const all = (part: string) => el.querySelectorAll<SVGElement>(`[data-part="${part}"]`);
    const set = (part: string, name: string, value: string) => all(part).forEach((n) => n.setAttribute(name, value));

    const draw = (t: number, moving: boolean) => {
      const g = growth(t);
      // layered, unrelated frequencies read as natural flicker rather than a loop
      const n = (a: number, b: number, c: number) => (moving ? Math.sin(t * a) * 0.55 + Math.sin(t * b + 1.7) * 0.3 + Math.sin(t * c + 4.1) * 0.15 : 0);
      const h = HEIGHT * g * (1 + 0.05 * n(7.3, 12.1, 23.7));
      const w = HALF * Math.min(1, 0.45 + 0.55 * g) * (1 - 0.04 * n(9.1, 15.8, 21.3));
      const sway = 9 * g * n(2.1, 4.7, 11.3);
      set("veil", "d", drop(h * 1.14, w * 1.28, sway * 1.2, BASE + 5));
      set("body", "d", drop(h, w, sway));
      set("heart", "d", drop(h * 0.66, w * 0.56, sway * 0.5, BASE - h * 0.2));
      set("vapour", "d", drop(h * 0.55, w * 0.78, sway * 0.2, BASE - h * 0.03));
      set("cup", "d", cup(h, w));
      const light = Math.min(1, g) * (1 + 0.07 * n(6.2, 10.4, 17.9));
      all("light").forEach((e) => (e.style.opacity = String(Math.min(1, light))));
      all("flame").forEach((e) => (e.style.opacity = g > 0 ? "1" : "0"));
      all("spark").forEach((e) => (e.style.opacity = String(t < 0.55 ? Math.max(0, Math.sin((t / 0.55) * Math.PI)) : 0)));
      all("ember").forEach((e) => (e.style.opacity = String(ease((t - 0.6) / 0.8))));
    };

    // the room dims to evening so the flame can be seen
    const dusk = animate(0, 1, {
      duration: reduce ? 0 : 2.2,
      onUpdate: (v) => el.style.setProperty("--dusk", String(v)),
    });

    let frame = 0;
    if (reduce) draw(4, false);
    else {
      const start = performance.now();
      const loop = (now: number) => {
        draw((now - start) / 1000, true);
        frame = requestAnimationFrame(loop);
      };
      frame = requestAnimationFrame(loop);
    }
    return () => {
      cancelAnimationFrame(frame);
      dusk.stop();
    };
  }, [lit, reduce]);

  return (
    <div ref={root} className="relative mx-auto aspect-[4/5] w-full max-w-[min(15rem,calc((100svh_-_6rem)*0.8))] overflow-hidden rounded-card bg-night shadow-card sm:max-w-[min(18rem,calc((100svh_-_6rem)*0.8))]">
      <Image
        src="/brand/candle-lavender.jpg" fill priority sizes="(min-width:640px) 288px, 240px"
        alt={lit ? "A lit Lavender Dream candle glowing in its jar" : "A Lavender Dream candle in its jar, ready to be lit"}
        className="object-cover [filter:brightness(calc(1-var(--dusk,0)*0.56))_saturate(calc(1-var(--dusk,0)*0.12))]"
      />
      <svg aria-hidden viewBox="0 0 960 1200" className={cn("absolute inset-0 size-full", !lit && "hidden")}>
        <defs>
          <radialGradient id="c-halo"><stop offset="0" stopColor="#ffc46b" stopOpacity="0.55" /><stop offset="0.35" stopColor="#ff9a3c" stopOpacity="0.2" /><stop offset="1" stopColor="#ff7a1a" stopOpacity="0" /></radialGradient>
          <radialGradient id="c-spill"><stop offset="0" stopColor="#ffb257" stopOpacity="0.8" /><stop offset="0.55" stopColor="#f08a30" stopOpacity="0.3" /><stop offset="1" stopColor="#d96a1a" stopOpacity="0" /></radialGradient>
          <linearGradient id="c-body" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#ff9a40" stopOpacity="0" /><stop offset="0.14" stopColor="#ff8a2a" stopOpacity="0.22" />
            <stop offset="0.34" stopColor="#ffbd4c" stopOpacity="0.82" /><stop offset="0.56" stopColor="#fff0b8" />
            <stop offset="0.76" stopColor="#ffd566" stopOpacity="0.96" /><stop offset="1" stopColor="#ff8218" stopOpacity="0.1" />
          </linearGradient>
          {/* dark zone: densest low around the wick and melting into the bright flame, with no hard edge */}
          <radialGradient id="c-vapour" cx="0.5" cy="0.68" r="0.56">
            <stop offset="0" stopColor="#4a1c05" stopOpacity="0.74" /><stop offset="0.5" stopColor="#6e2c08" stopOpacity="0.62" />
            <stop offset="0.78" stopColor="#a04a10" stopOpacity="0.28" /><stop offset="1" stopColor="#c06418" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="c-blue" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#3f63e8" stopOpacity="0.6" /><stop offset="0.45" stopColor="#5a7dff" stopOpacity="0.38" />
            <stop offset="1" stopColor="#7d98ff" stopOpacity="0" />
          </linearGradient>
          {/* charred towards the top, fading into the unburnt cotton below */}
          <linearGradient id="c-char" gradientUnits="userSpaceOnUse" x1="0" y1="410" x2="0" y2="296">
            <stop offset="0" stopColor="#4a2c18" stopOpacity="0" /><stop offset="0.28" stopColor="#3a2010" stopOpacity="0.55" />
            <stop offset="0.55" stopColor="#1c0e07" stopOpacity="0.94" /><stop offset="1" stopColor="#2a0f05" />
          </linearGradient>
          <filter id="c-soft" x="-60%" y="-40%" width="220%" height="180%"><feGaussianBlur stdDeviation="2.4" /></filter>
          <filter id="c-blur" x="-80%" y="-60%" width="260%" height="220%"><feGaussianBlur stdDeviation="7" /></filter>
          <filter id="c-edge" x="-40%" y="-20%" width="180%" height="140%"><feGaussianBlur stdDeviation="1.4" /></filter>
        </defs>

        {/* light thrown onto the wax flower, glass and air */}
        <g data-part="light" style={{ mixBlendMode: "screen", opacity: 0 }}>
          <circle cx={X} cy={BASE - 110} r="430" fill="url(#c-halo)" />
          <ellipse cx={X} cy={BASE + 90} rx="330" ry="190" fill="url(#c-spill)" opacity="0.55" />
        </g>

        <g data-part="flame" style={{ opacity: 0 }}>
          <path data-part="veil" fill="#ff8c2e" opacity="0.26" filter="url(#c-blur)" />
          <path data-part="body" fill="url(#c-body)" filter="url(#c-soft)" />
          <path data-part="heart" fill="#fffdf2" opacity="0.85" filter="url(#c-blur)" />
          <path data-part="cup" fill="url(#c-blue)" filter="url(#c-soft)" />
        </g>

        {/* the wick chars as it burns; only its curled tip glows */}
        <g data-part="ember" style={{ opacity: 0 }}>
          <path d={WICK} fill="url(#c-char)" filter="url(#c-edge)" />
          <path d="M 454 310 C 457 303 462 304 466 304 C 470 304 473 299 477 300" fill="none" stroke="#ff7a24" strokeWidth="5.5" strokeLinecap="round" opacity="1" filter="url(#c-edge)" />
          <circle cx="476" cy="300" r="9" fill="#ff8a2a" opacity="0.7" filter="url(#c-soft)" />
          <ellipse cx="476" cy="300" rx="4" ry="3" fill="#ffe0a0" filter="url(#c-edge)" />
        </g>

        {/* dark zone: wax vapour that has not burnt yet */}
        <g data-part="flame" style={{ opacity: 0 }}>
          <path data-part="vapour" fill="url(#c-vapour)" filter="url(#c-soft)" />
        </g>
        <circle data-part="spark" cx={TIP.x} cy={TIP.y} r="22" fill="#fff4d0" filter="url(#c-blur)" style={{ opacity: 0 }} />
      </svg>
    </div>
  );
}
