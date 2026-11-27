"use client";

import { useEffect } from "react";
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { rupees } from "@/lib/format";
import { cn } from "@/lib/utils";

/** An amount that counts up or down to its new value. */
export function AnimatedPrice({ value, className }: { value: number; className?: string }) {
  const reduce = useReducedMotion();
  const amount = useMotionValue(value);
  const text = useTransform(amount, (v) => rupees(Math.round(v)));
  useEffect(() => {
    if (reduce) return amount.jump(value);
    const run = animate(amount, value, { duration: 0.55, ease: "easeOut" });
    return () => run.stop();
  }, [value, reduce, amount]);
  return <motion.span className={cn("tabular-nums", className)}>{text}</motion.span>;
}
