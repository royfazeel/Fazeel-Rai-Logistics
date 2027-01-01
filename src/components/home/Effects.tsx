"use client";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import { EASE } from "./motion";

/**
 * One listener for every `[data-spot]` element on the page: it tells the
 * hovered one where the mouse is, and the stylesheet paints the glow there.
 */
export function PointerGlow() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let frame = 0;
    let last: PointerEvent | null = null;

    const apply = () => {
      frame = 0;
      const target = last?.target;
      if (!last || !(target instanceof Element)) return;
      const spot = target.closest<HTMLElement>("[data-spot]");
      if (!spot) return;
      const rect = spot.getBoundingClientRect();
      spot.style.setProperty("--mx", `${last.clientX - rect.left}px`);
      spot.style.setProperty("--my", `${last.clientY - rect.top}px`);
    };

    const onMove = (event: PointerEvent) => {
      last = event;
      if (!frame) frame = requestAnimationFrame(apply);
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      document.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}

/** Desktop "back to top" button; the ring around it fills as you read down the page. */
export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const reduce = useReducedMotion();
  const { scrollY, scrollYProgress } = useScroll();
  const ring = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.4 });

  useMotionValueEvent(scrollY, "change", (y) => setVisible(y > 900));

  return (
    <AnimatePresence>
      {visible ? (
        <motion.button
          type="button"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.6 }}
          transition={{ duration: 0.4, ease: EASE }}
          className="group fixed bottom-6 right-6 z-40 hidden size-14 items-center justify-center rounded-full bg-ink/80 text-white shadow-[0_18px_40px_-14px_rgba(0,0,0,0.85)] backdrop-blur-xl transition-colors duration-300 rh-hover:bg-brand lg:inline-flex"
        >
          <svg aria-hidden viewBox="0 0 56 56" className="absolute inset-0 -rotate-90">
            <circle cx="28" cy="28" r="26.5" fill="none" stroke="rgb(255 255 255 / 0.16)" strokeWidth="2" />
            <motion.circle
              cx="28"
              cy="28"
              r="26.5"
              fill="none"
              stroke="var(--color-brand-bright)"
              strokeWidth="2"
              strokeLinecap="round"
              style={{ pathLength: ring }}
            />
          </svg>
          <ArrowUp
            aria-hidden
            className="relative size-5 transition-transform duration-300 rh-group-hover:-translate-y-0.5"
          />
        </motion.button>
      ) : null}
    </AnimatePresence>
  );
}
