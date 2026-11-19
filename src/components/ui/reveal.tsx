"use client";

import { MotionConfig, motion, type HTMLMotionProps } from "motion/react";

/** Honours the OS "reduce motion" setting for every Motion animation. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

const ease = [0.22, 1, 0.36, 1] as const;

export function Reveal({
  children, delay = 0, y = 24, className, ...rest
}: { delay?: number; y?: number } & HTMLMotionProps<"div">) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, delay, ease }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/** Image/frame reveal: a soft clip-path wipe, used for hero and gallery frames. */
export function ImageReveal({
  children, delay = 0, className,
}: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, clipPath: "inset(12% 0% 0% 0%)" }}
      animate={{ opacity: 1, clipPath: "inset(-30% -30% -30% -30%)" }} /* final value overshoots so drop shadows are not clipped */
      transition={{ duration: 1.2, delay, ease }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
