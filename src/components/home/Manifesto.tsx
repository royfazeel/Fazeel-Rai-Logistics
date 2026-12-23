"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useRef } from "react";
import { Eyebrow } from "./ui";

/** The live site's own lines, set as one statement. The last sentence is the highlight. */
const PLAIN = "We manage the loads. You drive the miles. No forced dispatch. No setup fees.";
const ACCENT = "You approve every load.";

const WORDS = [
  ...PLAIN.split(" ").map((word) => ({ word, accent: false })),
  ...ACCENT.split(" ").map((word) => ({ word, accent: true })),
];

/**
 * How faint a word is before the scroll reaches it. These are the lowest
 * strengths that still give large text a 3:1 contrast against this section's
 * background (#111318): white reaches 3.3:1 at 0.36, the red 3.25:1 at 0.7.
 * Any fainter and the waiting words fail an accessibility contrast check.
 */
const FAINT = 0.36;
const FAINT_ACCENT = 0.7;

/** One word of the statement. It comes up to full strength when the scroll reaches its turn. */
function Word({
  children,
  progress,
  index,
  accent,
  still,
}: {
  children: string;
  progress: MotionValue<number>;
  index: number;
  accent: boolean;
  still: boolean;
}) {
  const start = index / (WORDS.length + 2);
  const end = (index + 3) / (WORDS.length + 2);
  const opacity = useTransform(progress, [start, end], [accent ? FAINT_ACCENT : FAINT, 1]);

  return (
    <motion.span
      className={accent ? "text-brand-bright" : undefined}
      style={still ? undefined : { opacity }}
    >
      {children}
    </motion.span>
  );
}

/**
 * The whole offer in one sentence, set large. Nothing here moves on its own:
 * the words come up to full strength as you read down, and the rule beneath
 * them fills at the same pace.
 */
export function Manifesto() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 86%", "end 58%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 130, damping: 28, mass: 0.5 });

  return (
    <section
      aria-label="How we work, in a few words"
      className="relative overflow-hidden bg-ink-2 py-20 text-white sm:py-28 lg:py-32"
    >
      <div ref={ref} className="rh-wrap">
        <Eyebrow>The short version</Eyebrow>

        <p className="rh-display mt-7 text-[clamp(2.4rem,7.3vw,6.25rem)] leading-[0.96]">
          {WORDS.map((item, i) => (
            <span key={i}>
              <Word progress={progress} index={i} accent={item.accent} still={reduce}>
                {item.word}
              </Word>
              {i < WORDS.length - 1 ? " " : null}
            </span>
          ))}
        </p>

        <div aria-hidden className="relative mt-12 h-px bg-white/[0.12] sm:mt-16">
          <motion.span
            className="absolute inset-x-0 -top-px h-[3px] origin-left bg-gradient-to-r from-brand-deep via-brand to-brand-bright"
            style={{ scaleX: reduce ? 1 : progress }}
          />
        </div>
      </div>
    </section>
  );
}
