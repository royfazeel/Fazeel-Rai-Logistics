"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { Phone } from "lucide-react";
import { useRef } from "react";
import { contact, processSteps } from "@/lib/home-content";
import { ApproveDemo } from "./ApproveDemo";
import { EASE, Reveal, SplitText, useSeen } from "./motion";
import { Btn, Eyebrow, SectionHead } from "./ui";

type Step = (typeof processSteps)[number];

/** One step of the timeline. It "switches on" as it scrolls past the middle of the screen. */
function TimelineStep({ step, index }: { step: Step; index: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 74%", "start 54%"] });
  const on = useSpring(scrollYProgress, { stiffness: 160, damping: 26, mass: 0.5 });
  const background = useTransform(on, [0, 1], ["#111318", "#c8202a"]);
  const borderColor = useTransform(on, [0, 1], ["rgba(255,255,255,0.15)", "rgba(200,32,42,1)"]);
  const color = useTransform(on, [0, 1], ["#f4545e", "#ffffff"]);
  const glow = useTransform(
    on,
    [0, 1],
    ["0 0 0 0 rgba(200,32,42,0)", "0 0 0 7px rgba(200,32,42,0.18)"],
  );
  const textOpacity = useTransform(on, [0, 1], [0.5, 1]);
  const seen = useSeen(ref);

  return (
    <motion.li
      ref={ref}
      initial={false}
      animate={seen ? { opacity: 1, x: 0 } : { opacity: 0, x: -18 }}
      transition={seen ? { duration: 0.8, ease: EASE } : { duration: 0 }}
      className="relative flex gap-6 pb-12 last:pb-0 sm:gap-8"
    >
      <motion.span
        style={{ background, borderColor, color, boxShadow: glow }}
        className="relative z-10 inline-flex size-12 shrink-0 items-center justify-center rounded-full border font-data text-sm"
      >
        0{index + 1}
      </motion.span>
      <motion.div style={{ opacity: textOpacity }} className="pt-1.5">
        <h3 className="font-display text-[1.875rem] font-bold uppercase leading-none sm:text-4xl sm:leading-none">
          {step.title}
        </h3>
        <p className="mt-3 max-w-xl text-[1.0625rem] leading-relaxed text-white/70">
          {step.description}
        </p>
      </motion.div>
    </motion.li>
  );
}

export function Process() {
  const timeline = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: timeline,
    offset: ["start 75%", "end 55%"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.5 });
  const head = useTransform(progress, (value) => `${value * 100}%`);
  const headOpacity = useTransform(progress, [0, 0.04, 0.97, 1], [0, 1, 1, 0]);

  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="rh-grain rh-sheet relative isolate overflow-clip bg-ink-2 py-20 text-white sm:py-28"
    >
      <div
        aria-hidden
        className="rh-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_65%)]"
      />

      <div className="rh-wrap">
        <SectionHead
          id="process-title"
          index="05"
          eyebrow="How it works"
          title={["From your first call to", { accent: "a load you approve." }]}
        />

        <div className="mt-14 grid grid-cols-1 gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,27rem)] lg:gap-16 xl:gap-24">
          {/* Timeline */}
          <div>
            <ol ref={timeline} className="relative">
              {/* Track, with a fill that follows your scroll and a small lit tip */}
              <span aria-hidden className="absolute bottom-6 left-6 top-6 w-px bg-white/[0.12]">
                <motion.span
                  className="absolute inset-0 origin-top bg-gradient-to-b from-brand to-brand-bright"
                  style={{ scaleY: progress }}
                />
                <motion.span
                  className="absolute left-1/2 size-2 rounded-full [translate:-50%_-50%] bg-brand-bright shadow-[0_0_14px_3px_rgba(244,84,94,0.5)]"
                  style={{ top: head, opacity: headOpacity }}
                />
              </span>

              {processSteps.map((step, i) => (
                <TimelineStep key={step.title} step={step} index={i} />
              ))}
            </ol>

            <Reveal className="mt-12 sm:pl-20">
              <Btn href={contact.phoneHref} size="lg" location="home_how_it_works">
                <Phone aria-hidden />
                Call to start: {contact.phoneDisplay}
              </Btn>
            </Reveal>
          </div>

          {/* Try the decision yourself */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Eyebrow>No forced dispatch · try it</Eyebrow>
            <p className="mt-4 font-display text-3xl font-bold uppercase leading-none">
              <SplitText text="You approve every load." />
            </p>
            <Reveal delay={0.15} y={16}>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-white/70">
                We present the rate, pickup and delivery details, equipment requirements, and
                route considerations so you can decide before booking.
              </p>
            </Reveal>
            <Reveal delay={0.2} y={36} className="mt-6">
              <ApproveDemo />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
