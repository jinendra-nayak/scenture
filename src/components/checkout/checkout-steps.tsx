"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const STEPS: { label: string; href?: string }[] = [
  { label: "Bag", href: "/cart" },
  { label: "Details", href: "/checkout" },
  { label: "Review", href: "/checkout/review" },
  { label: "WhatsApp" },
  { label: "Done" },
];
const ease = [0.22, 1, 0.36, 1] as const;

/** Progress as a burning wick: the line fills towards the current step and a small flame sits on it. */
export function CheckoutSteps({ current }: { current: 0 | 1 | 2 | 3 | 4 }) {
  const pct = (n: number) => `${(Math.max(0, n) / (STEPS.length - 1)) * 100}%`;
  const done = current === STEPS.length - 1;
  return (
    <nav aria-label="Checkout progress" className="mx-auto w-full max-w-2xl">
      <div className="relative">
        <div aria-hidden className="absolute inset-x-[10%] top-4 h-px bg-ink/15">
          <motion.div className="h-full bg-sage" initial={{ width: pct(current - 1) }} animate={{ width: pct(current) }} transition={{ duration: 0.9, ease }} />
        </div>
        <ol className="relative grid grid-cols-5">
          {STEPS.map((s, i) => {
            const past = i < current || done;
            const active = i === current && !done;
            const dot = (
              <>
                <span className="relative flex size-8 items-center justify-center">
                  {active && <span aria-hidden className="flame absolute -top-4 left-1/2 h-4 w-2.5 -translate-x-1/2" />}
                  <motion.span
                    initial={false} animate={{ scale: active ? 1.1 : 1 }}
                    className={cn(
                      "flex size-8 items-center justify-center rounded-full border text-xs transition-colors duration-500",
                      past ? "border-accent bg-accent text-ivory" : active ? "border-night bg-night text-leaf" : "border-ink/25 bg-ivory text-mute",
                    )}
                  >
                    {past ? <Check className="size-4" strokeWidth={2} /> : i + 1}
                  </motion.span>
                </span>
                <span className={cn("mt-2 block text-[0.6875rem] uppercase tracking-[0.02em] sm:text-xs sm:tracking-[0.16em]", active || past ? "text-ink" : "text-mute")}>{s.label}</span>
              </>
            );
            const cls = "flex flex-col items-center";
            // only earlier steps are clickable, and nothing is once the order is on its way
            return (
              <li key={s.label} aria-current={i === current ? "step" : undefined} className="text-center">
                {s.href && i < current && current < 3 ? <Link href={s.href} className={cn(cls, "hover:opacity-75")}>{dot}</Link> : <span className={cls}>{dot}</span>}
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
