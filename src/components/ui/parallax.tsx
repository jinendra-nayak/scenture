"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

/** Drifts its content as the page scrolls. speed > 0 lags behind the page, speed < 0 moves ahead. No-op under reduced motion. */
export function Parallax({ children, speed = 0.06, className }: { children: React.ReactNode; speed?: number; className?: string }) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 900], [0, reduce ? 0 : 900 * speed]);
  return <motion.div style={{ y }} className={className}>{children}</motion.div>;
}
