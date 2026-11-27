"use client";

import { motion } from "motion/react";
import { CheckoutSteps } from "./checkout-steps";

/** Common frame for the checkout pages: progress, heading and a soft entrance. */
export function CheckoutShell({
  step, eyebrow, title, children,
}: { step: 0 | 1 | 2 | 3 | 4; eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-[88rem] px-5 pb-16 pt-7 sm:px-8 sm:pb-24 sm:pt-14">
      <CheckoutSteps current={step} />
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
        <p className="eyebrow mt-8 sm:mt-12">{eyebrow}</p>
        <h1 className="h-section mt-3 text-ink">{title}</h1>
        <div className="mt-8 sm:mt-10">{children}</div>
      </motion.div>
    </div>
  );
}

export function CheckoutSkeleton() {
  return <div className="h-96 animate-pulse bg-cream/60" role="status" aria-label="Loading checkout" />;
}
