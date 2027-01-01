"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronRight, RotateCcw, X } from "lucide-react";
import { useState } from "react";
import { equipment, sampleLoads, usd } from "@/lib/home-content";
import { cn } from "./cn";
import { CountUp, EASE } from "./motion";

type Decision = "pending" | "approved" | "passed";

/**
 * A hands-on version of "you approve every load". The offers are sample data
 * and are labelled as illustrations inside the card.
 */
export function ApproveDemo({ className }: { className?: string }) {
  const [index, setIndex] = useState(0);
  const [decision, setDecision] = useState<Decision>("pending");

  const load = sampleLoads[index];
  const truck = equipment.find((e) => e.slug === load.equipmentSlug) ?? equipment[0];
  const fee = Math.round((load.rate * truck.fee) / 100);

  function next() {
    setIndex((i) => (i + 1) % sampleLoads.length);
    setDecision("pending");
  }

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[1.75rem] border border-white/[0.12] bg-ink-3 shadow-[0_40px_90px_-40px_rgba(0,0,0,0.9)]",
        className,
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-4 border-b border-white/10 px-6 py-4">
        <div className="flex items-center gap-3">
          <span className="inline-flex size-9 items-center justify-center rounded-full bg-brand font-display text-sm font-bold">
            RD
          </span>
          <div>
            <p className="text-sm font-semibold leading-tight">Your dispatcher</p>
            <p className="text-xs text-white/60">Sent you a load to review</p>
          </div>
        </div>
        <span className="rh-eyebrow shrink-0 whitespace-nowrap rounded-full border border-white/15 px-2.5 py-1 text-[0.625rem] text-white/70">
          Sample {index + 1} / {sampleLoads.length}
        </span>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={load.id}
          initial={{ opacity: 0, x: 28 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -28 }}
          transition={{ duration: 0.4, ease: EASE }}
          className="relative px-6 pb-6 pt-5"
        >
          {/* The offer is marked approved, like a stamp on the paperwork */}
          <AnimatePresence>
            {decision === "approved" ? (
              <motion.p
                aria-hidden
                key="stamp"
                initial={{ opacity: 0, scale: 1.35, rotate: -8, x: "-50%" }}
                animate={{ opacity: 1, scale: 1, rotate: -8, x: "-50%" }}
                exit={{ opacity: 0, transition: { duration: 0.15 } }}
                transition={{ duration: 0.45, ease: EASE }}
                className="pointer-events-none absolute left-1/2 top-8 z-10 rounded-[0.6rem] border-2 border-go/80 bg-ink-3/90 px-2.5 py-0.5 font-display text-lg font-bold uppercase tracking-[0.16em] text-go sm:text-xl"
              >
                Approved
              </motion.p>
            ) : null}
          </AnimatePresence>
          {/* Route */}
          <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-3">
            <div>
              <p className="rh-eyebrow text-white/55">Pickup</p>
              <p className="mt-1.5 font-display text-2xl font-bold uppercase leading-none">
                {load.origin}
              </p>
              <p className="mt-1.5 font-data text-xs text-white/60">{load.pickup}</p>
            </div>
            {/* From here to there */}
            <div aria-hidden className="flex w-16 items-center pb-8 text-white/45 sm:w-24">
              <span className="size-1.5 shrink-0 rounded-full bg-brand-bright" />
              <span className="h-px flex-1 bg-gradient-to-r from-brand-bright/70 to-white/30" />
              <ChevronRight className="-ml-1.5 size-4 shrink-0" strokeWidth={1.75} />
            </div>
            <div className="text-right">
              <p className="rh-eyebrow text-white/55">Delivery</p>
              <p className="mt-1.5 font-display text-2xl font-bold uppercase leading-none">
                {load.destination}
              </p>
              <p className="mt-1.5 font-data text-xs text-white/60">{load.delivery}</p>
            </div>
          </div>

          {/* Details */}
          <dl className="mt-5 grid grid-cols-3 gap-px overflow-hidden rounded-[1.05rem] bg-white/10 text-center">
            {[
              ["Equipment", truck.short],
              ["Loaded miles", load.miles.toLocaleString("en-US")],
              ["Dispatch fee", `${truck.fee}%`],
            ].map(([label, value]) => (
              <div key={label} className="bg-ink-3 px-2 py-3">
                <dt className="rh-eyebrow text-[0.625rem] text-white/55">{label}</dt>
                <dd className="mt-1 text-sm font-semibold">{value}</dd>
              </div>
            ))}
          </dl>

          <ul className="mt-4 flex flex-wrap gap-2">
            {load.notes.map((note) => (
              <li
                key={note}
                className="rounded-full bg-white/[0.07] px-3 py-1.5 text-xs text-white/75"
              >
                {note}
              </li>
            ))}
          </ul>

          {/* Money */}
          <div className="mt-5 flex items-end justify-between gap-4 border-t border-dashed border-white/15 pt-5">
            <div>
              <p className="rh-eyebrow text-white/55">Rate offered</p>
              <p className="mt-1 font-display text-5xl font-bold leading-none tabular-nums">
                <CountUp to={load.rate} format={usd} duration={1.1} />
              </p>
            </div>
            <p className="text-right text-xs leading-relaxed text-white/60">
              Dispatch fee at {truck.fee}%
              <br />
              <span className="font-data text-sm text-white">{usd(fee)}</span>
            </p>
          </div>

          {/* Decision */}
          <div className="mt-6 min-h-[6.5rem]" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              {decision === "pending" ? (
                <motion.div
                  key="actions"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="grid grid-cols-[1fr_1.4fr] gap-3">
                    <button
                      type="button"
                      onClick={() => setDecision("passed")}
                      className="inline-flex h-14 items-center justify-center gap-2 rounded-full border border-white/20 font-semibold text-white transition-colors duration-200 rh-hover:bg-white/10"
                    >
                      <X aria-hidden className="size-4" />
                      Pass
                    </button>
                    <button
                      type="button"
                      onClick={() => setDecision("approved")}
                      className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-brand font-semibold text-white shadow-[0_14px_34px_-14px_rgba(200,32,42,0.9)] transition-colors duration-200 rh-hover:bg-brand-deep"
                    >
                      <Check aria-hidden className="size-4" strokeWidth={2.5} />
                      Approve load
                    </button>
                  </div>
                  <p className="mt-3 text-center text-xs text-white/55">
                    Nothing is booked until you say yes.
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key={decision}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className={cn(
                    "flex items-center gap-4 rounded-[1.35rem] border p-4",
                    decision === "approved"
                      ? "border-go/40 bg-go/10"
                      : "border-white/15 bg-white/[0.05]",
                  )}
                >
                  <motion.span
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.4, ease: EASE, delay: 0.05 }}
                    className={cn(
                      "inline-flex size-11 shrink-0 items-center justify-center rounded-full",
                      decision === "approved" ? "bg-go text-ink" : "bg-white/15 text-white",
                    )}
                  >
                    {decision === "approved" ? (
                      <Check aria-hidden className="size-5" strokeWidth={3} />
                    ) : (
                      <X aria-hidden className="size-5" strokeWidth={2.5} />
                    )}
                  </motion.span>
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-xl font-bold uppercase leading-none">
                      {decision === "approved" ? "Approved by you" : "Passed. Your call."}
                    </p>
                    <p className="mt-1.5 text-sm leading-snug text-white/70">
                      {decision === "approved"
                        ? "Your dispatcher books it and handles the rate confirmation."
                        : "Nothing is booked. Your dispatcher keeps searching."}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Show the next sample offer"
                    className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-white/20 text-white transition-colors duration-200 rh-hover:bg-white/10"
                  >
                    <RotateCcw aria-hidden className="size-4" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </AnimatePresence>

      <p className="border-t border-white/10 bg-ink-2 px-6 py-3 text-center text-[0.6875rem] leading-relaxed text-white/55">
        Sample offer for illustration only. Not a real load, and not a rate or income guarantee.
      </p>
    </div>
  );
}
