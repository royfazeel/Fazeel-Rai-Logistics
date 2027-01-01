"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";

/**
 * The brand name set as large as the page allows, as the last thing you see.
 * It starts as an outline and fills with red as you reach the bottom.
 */
export function Wordmark() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 110, damping: 26, mass: 0.5 });
  const clipPath = useTransform(smooth, (value) => `inset(0% ${100 - value * 100}% 0% 0%)`);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none relative mt-14 select-none overflow-hidden whitespace-nowrap pb-[2.4vw] text-center [font-family:var(--font-display-heavy),var(--font-display),system-ui,sans-serif] text-[18.4vw] font-extrabold uppercase leading-[0.8] tracking-[-0.01em]"
    >
      <span className="rh-wordmark-outline block">Rai Dispatch</span>
      <motion.span
        className="absolute inset-x-0 top-0 block bg-gradient-to-r from-brand-deep via-brand to-brand-bright bg-clip-text text-transparent"
        style={{ clipPath: reduce ? "inset(0% 0% 0% 0%)" : clipPath }}
      >
        Rai Dispatch
      </motion.span>
    </div>
  );
}
