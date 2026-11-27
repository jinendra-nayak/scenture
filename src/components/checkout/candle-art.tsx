"use client";

import { motion } from "motion/react";

const SPARKS = [[-46, -10, 0], [40, -22, 0.15], [-28, -44, 0.3], [30, -52, 0.05], [-52, -36, 0.45], [54, 4, 0.35], [0, -66, 0.25]] as const;

/** The confirmation moment: an unlit candle while the order is pending, a lit one (with sparks) once sent. */
export function CandleArt({ lit }: { lit: boolean }) {
  return (
    <div aria-hidden className="relative mx-auto h-44 w-40">
      <motion.span className="absolute left-1/2 top-2 size-32 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgb(240_180_80/0.55),transparent_68%)]"
        initial={false} animate={{ opacity: lit ? 1 : 0, scale: lit ? 1 : 0.4 }} transition={{ duration: 1.1 }} />
      {lit && SPARKS.map(([x, y, delay]) => (
        <motion.span key={`${x}${y}`} className="absolute left-1/2 top-14 size-1.5 rounded-full bg-gold"
          initial={{ x: 0, y: 0, opacity: 0 }} animate={{ x, y, opacity: [0, 1, 0] }} transition={{ duration: 1.4, delay: 0.25 + delay, ease: "easeOut" }} />
      ))}
      <motion.span className="absolute bottom-[6.6rem] left-1/2 -ml-2.5 block h-9 w-5" initial={false}
        animate={{ opacity: lit ? 1 : 0, scale: lit ? 1 : 0 }} style={{ originY: 1 }} transition={{ type: "spring", stiffness: 220, damping: 14 }}>
        <span className="flame block size-full" />
      </motion.span>
      <span className="absolute bottom-[5.7rem] left-1/2 -ml-px h-4 w-0.5 bg-ink" />
      <motion.span className="absolute bottom-0 left-1/2 -ml-10 block h-24 w-20 rounded-b-xl rounded-t-md bg-gradient-to-b from-cream to-sand shadow-[0_24px_40px_-24px_rgb(38_35_31/0.6)]"
        initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
        <span className="absolute inset-x-0 top-0 h-3 rounded-[50%] bg-ivory" />
      </motion.span>
    </div>
  );
}
