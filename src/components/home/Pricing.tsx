"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useId, useState } from "react";
import {
  equipment,
  feeLadder,
  FOCUS_SLUGS,
  pricingCopy,
  pricingIncludes,
  usd,
} from "@/lib/home-content";
import { cn } from "./cn";
import {
  CountUp,
  DrawCheck,
  EASE,
  GrowLine,
  Reveal,
  SpringNumber,
  Stagger,
  StaggerItem,
} from "./motion";
import { Arrow, Btn, QuoteBtn, SectionHead } from "./ui";

const maxFee = Math.max(...feeLadder.map((group) => group.fee));
const quickPicks = FOCUS_SLUGS.map((slug) => equipment.find((e) => e.slug === slug)!);

const MIN = 500;
const MAX = 12000;
const STEP = 50;
const START = 2500;

export function Pricing() {
  const [slug, setSlug] = useState<string>(FOCUS_SLUGS[0]);
  const [gross, setGross] = useState(START);
  const selectId = useId();
  const rangeId = useId();
  const truck = equipment.find((e) => e.slug === slug) ?? equipment[0];
  const fee = (gross * truck.fee) / 100;
  const fill = ((gross - MIN) / (MAX - MIN)) * 100;

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-title"
      className="rh-grain rh-sheet relative isolate overflow-hidden bg-ink py-20 text-white sm:py-28"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-10 -z-10 size-[42rem] rounded-full bg-brand/20 blur-[160px]"
      />

      <div className="rh-wrap">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)] lg:gap-16">
          <div>
            <SectionHead
              id="pricing-title"
              index="07"
              eyebrow="Transparent pricing"
              title={[pricingCopy.title, { accent: "Dispatcher included." }]}
              lead={`We charge a percentage of gross revenue on loads we book. Rates range from ${pricingCopy.range} by equipment. ${pricingCopy.effective}`}
            />

            <Reveal delay={0.05} className="mt-10">
              <h3 className="rh-eyebrow text-white/60">Support from load search to delivery</h3>
              <Stagger as="ul" className="mt-5 grid gap-x-8 gap-y-3.5 sm:grid-cols-2">
                {pricingIncludes.map((item, i) => (
                  <StaggerItem as="li" key={item} className="flex items-center gap-3 text-white/90">
                    <span className="inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-brand text-white">
                      <DrawCheck className="size-3.5" delay={0.3 + i * 0.08} />
                    </span>
                    {item}
                  </StaggerItem>
                ))}
              </Stagger>
            </Reveal>

            <Reveal delay={0.1} className="mt-10 flex flex-wrap gap-3">
              <QuoteBtn size="lg" location="home_pricing">
                Get your dispatch quote
                <Arrow />
              </QuoteBtn>
              <Btn href={"/pricing"} variant="glass" size="lg">
                View full pricing details
              </Btn>
            </Reveal>
          </div>

          {/* Fee calculator */}
          <Reveal delay={0.1} y={40}>
            <div className="relative rounded-[1.75rem] border border-white/[0.12] bg-ink-3 p-6 shadow-[0_40px_90px_-40px_rgba(0,0,0,0.9)] sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <h3 className="font-display text-2xl font-bold uppercase leading-none">
                  Dispatch fee calculator
                </h3>
                <span className="rh-eyebrow inline-flex items-center gap-2 rounded-full border border-white/15 px-2.5 py-1 text-[0.625rem] text-white/70">
                  <span aria-hidden className="size-1.5 rounded-full bg-brand-bright" />
                  Estimate
                </span>
              </div>

              {/* The two trucks most visitors are here for, one tap away */}
              <div role="group" aria-label="Quick pick" className="mt-7 grid grid-cols-2 gap-2.5">
                {quickPicks.map((item) => {
                  const picked = item.slug === slug;
                  return (
                    <button
                      key={item.slug}
                      type="button"
                      aria-pressed={picked}
                      onClick={() => setSlug(item.slug)}
                      className={cn(
                        "flex h-14 items-center justify-between gap-2 whitespace-nowrap rounded-[1.05rem] border px-3 text-left text-sm font-semibold leading-[calc(1.25/0.875)] transition-colors duration-200 sm:gap-3 sm:px-4 sm:text-[0.9375rem]",
                        picked
                          ? "border-brand bg-brand text-white"
                          : "border-white/15 bg-ink-2 text-white/80 rh-hover:border-white/30 rh-hover:text-white",
                      )}
                    >
                      {item.name}
                      <span
                        className={cn(
                          "font-display text-xl font-bold leading-none sm:text-2xl sm:leading-none",
                          picked ? "text-white" : "text-brand-bright",
                        )}
                      >
                        {item.fee}%
                      </span>
                    </button>
                  );
                })}
              </div>

              <label htmlFor={selectId} className="rh-eyebrow mt-5 block text-white/60">
                Or choose other equipment
              </label>
              <div className="relative mt-2.5">
                <select
                  id={selectId}
                  value={slug}
                  onChange={(event) => setSlug(event.target.value)}
                  className="h-14 w-full appearance-none rounded-[1.05rem] border border-white/15 bg-ink-2 pl-4 pr-12 text-base font-semibold text-white transition-colors rh-hover:border-white/30"
                >
                  {equipment.map((item) => (
                    <option key={item.slug} value={item.slug}>
                      {item.name} · {item.fee}%
                    </option>
                  ))}
                </select>
                <ChevronDown
                  aria-hidden
                  className="pointer-events-none absolute right-4 top-1/2 size-5 -translate-y-1/2 text-white/60"
                />
              </div>

              <div className="mt-7 flex items-end justify-between gap-4">
                <label htmlFor={rangeId} className="rh-eyebrow text-white/60">
                  Gross on a load we book
                </label>
                <output htmlFor={rangeId} className="font-data text-lg font-bold tabular-nums">
                  {usd(gross)}
                </output>
              </div>
              <input
                id={rangeId}
                type="range"
                min={MIN}
                max={MAX}
                step={STEP}
                value={gross}
                onChange={(event) => setGross(Number(event.target.value))}
                aria-valuetext={usd(gross)}
                className="rh-range mt-1"
                style={{ "--fill": `${fill}%` } as React.CSSProperties}
              />
              <div aria-hidden className="flex justify-between font-data text-[0.6875rem] text-white/45">
                <span>{usd(MIN)}</span>
                <span>{usd(MAX)}</span>
              </div>

              {/* Result */}
              <div className="mt-7 rounded-[1.35rem] bg-ink-2 p-5">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <p className="rh-eyebrow text-white/60">Dispatch fee at {truck.fee}%</p>
                    <p className="mt-2 font-display text-6xl font-bold leading-none text-brand-bright tabular-nums">
                      <SpringNumber value={fee} format={usd} />
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="rh-eyebrow text-white/60">Rest of the load</p>
                    <p className="mt-2 font-display text-3xl font-bold leading-none tabular-nums">
                      <SpringNumber value={gross - fee} format={usd} />
                    </p>
                  </div>
                </div>

                {/* Proportion bar: the fee as a slice of the load */}
                <div
                  aria-hidden
                  className="mt-5 flex h-2.5 overflow-hidden rounded-full bg-white/15"
                >
                  <motion.span
                    className="h-full rounded-full bg-brand"
                    animate={{ width: `${truck.fee}%` }}
                    transition={{ duration: 0.6, ease: EASE }}
                  />
                </div>
                <p className="mt-3 text-xs leading-relaxed text-white/60">
                  No setup fee. No weekly or monthly charge. Fees apply only to gross revenue on
                  loads we book.
                </p>
              </div>

              <p className="mt-4 text-[0.6875rem] leading-relaxed text-white/50">
                Arithmetic on the published percentage, for illustration. Fuel, insurance and other
                operating costs are not included. Not a rate or earnings guarantee.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Fee ladder */}
        <Reveal className="mt-16 lg:mt-20">
          <h3 className="rh-eyebrow text-white/60">Published fee by equipment</h3>
          <Stagger
            as="ul"
            className="mt-5 grid gap-px overflow-hidden rounded-[1.65rem] border border-white/[0.12] bg-white/[0.12] lg:grid-cols-5"
          >
            {feeLadder.map((group, i) => {
              const selected = group.fee === truck.fee;
              return (
                <StaggerItem
                  as="li"
                  key={group.fee}
                  className={cn(
                    "flex items-baseline gap-5 p-5 transition-colors duration-500 lg:block lg:p-6",
                    selected ? "bg-brand" : "bg-ink",
                  )}
                >
                  {/* A small bar chart: each column rises to its share of the top fee */}
                  <div aria-hidden className="mb-6 hidden h-24 items-end lg:flex">
                    <GrowLine
                      axis="y"
                      className={cn(
                        "w-full rounded-t-[0.6rem] transition-colors duration-500",
                        selected
                          ? "bg-white/90"
                          : "bg-gradient-to-t from-brand/25 to-brand-bright",
                      )}
                      style={{ height: `${(group.fee / maxFee) * 100}%` }}
                      duration={1.1}
                      delay={0.25 + i * 0.09}
                    />
                  </div>
                  <p className="w-20 shrink-0 font-display text-5xl font-bold leading-none lg:w-auto lg:text-6xl lg:leading-none">
                    <CountUp to={group.fee} duration={1.2} />
                    <span className={selected ? "text-white/75" : "text-brand-bright"}>%</span>
                  </p>
                  <p
                    className={cn(
                      "text-sm leading-relaxed lg:mt-4",
                      selected ? "text-white" : "text-white/70",
                    )}
                  >
                    {group.items.join(", ")}
                  </p>
                </StaggerItem>
              );
            })}
          </Stagger>
        </Reveal>

        <Reveal className="mt-8 grid gap-5 text-xs leading-relaxed text-white/60 md:grid-cols-2 md:gap-10">
          <p>{pricingCopy.policy}</p>
          <p>
            Your agreement sets invoice timing and how fuel surcharges, detention, layover,
            reimbursements and cancelled loads affect the fee.{" "}
            <a href="/pricing#billing" className="text-white underline underline-offset-4">
              Check billing and TONU terms
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
