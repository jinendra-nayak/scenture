"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";

/**
 * Inertia ("buttery") page scrolling with Lenis + a slim reading-progress line at the top.
 * Touch devices keep their native momentum scrolling; people who ask for reduced motion get plain scrolling.
 * Overlays opt out with `data-lenis-prevent` so their own content scrolls normally.
 */
export function SmoothScroll() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.4 });

  useEffect(() => {
    if (reduce) return;
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, anchors: true, easing: (t) => 1 - Math.pow(1 - t, 3.2) });
    let raf = 0;
    const loop = (time: number) => { lenis.raf(time); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); lenis.destroy(); };
  }, [reduce]);

  return (
    <motion.div aria-hidden style={{ scaleX }} className="pointer-events-none fixed inset-x-0 top-0 z-[90] h-[3px] origin-left bg-sage" />
  );
}
