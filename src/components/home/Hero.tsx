"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Phone } from "lucide-react";
import { Fragment, useRef } from "react";
import { HERO_IMAGES } from "@/lib/hero-images";
import { contact, equipment, FOCUS_SLUGS, heroStats } from "@/lib/home-content";
import { DrawCheck, EASE, MaskLine, Odometer, Reveal } from "./motion";
import { Arrow, Btn, Eyebrow, QuoteBtn } from "./ui";

/** Roughly how long the opening curtain covers the hero; entrances wait for it. */
const INTRO = 0.25;

/**
 * The site's own hero crops, widest first. The pixel sizes let the browser
 * hold the right shape for each crop before the photo arrives. The matching
 * preload is in src/app/page.tsx.
 */
const HERO_CROPS = [
  { ...HERO_IMAGES.desktop, width: 1916, height: 821 },
  { ...HERO_IMAGES.tablet, width: 1478, height: 821 },
  { ...HERO_IMAGES.phone, width: 1190, height: 821 },
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);

  return (
    <>
      <section
        id="top"
        ref={ref}
        aria-labelledby="hero-title"
        className="rh-grain relative isolate overflow-hidden bg-ink lg:flex lg:min-h-[100svh] lg:flex-col"
      >
        {/* Soft red glow so the area above the photo isn't a flat black. It drifts very slowly. */}
        <div
          aria-hidden
          className="pointer-events-none absolute -right-40 -top-48 -z-20 size-[46rem] animate-rh-aurora rounded-full bg-brand/25 blur-[150px]"
        />
        <div
          aria-hidden
          className="rh-grid absolute inset-0 -z-20 [mask-image:linear-gradient(to_bottom,black,transparent_65%)]"
        />

        {/*
          The photo keeps its own aspect ratio instead of being cropped to the
          viewport, so the truck and the lettering on the trailer always fit.
          The copy sits in the open sky on the left. Phone and tablet get their
          own tighter crops, stacked above the copy.
        */}
        <div className="relative mt-[4.5rem] max-lg:overflow-hidden lg:absolute lg:inset-x-0 lg:bottom-0 lg:-z-10 lg:mt-0">
          {/* On wide screens the copy starts further in, so nudge the truck right to match */}
          <div className="lg:translate-x-[max(0px,calc(9vw-116px))]">
            <motion.div className="origin-bottom" style={{ y: imageY, scale: imageScale }}>
              <motion.div
                // No opacity fade: the photo is the largest paint and must show without waiting on JS
                initial={{ scale: 1.1 }}
                animate={{ scale: 1.02 }}
                transition={{ duration: 2.6, ease: EASE, delay: INTRO * 0.5 }}
              >
                <picture>
                  {HERO_CROPS.map((crop) => (
                    <Fragment key={crop.media}>
                      <source
                        media={crop.media}
                        type="image/avif"
                        srcSet={crop.avifSrcSet}
                        sizes="100vw"
                        width={crop.width}
                        height={crop.height}
                      />
                      <source
                        media={crop.media}
                        type="image/webp"
                        srcSet={crop.srcSet}
                        sizes="100vw"
                        width={crop.width}
                        height={crop.height}
                      />
                    </Fragment>
                  ))}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={HERO_IMAGES.phone.src}
                    alt="Red Rai Dispatch semi truck pulling a white dry van trailer on an open highway"
                    width={1190}
                    height={821}
                    fetchPriority="high"
                    decoding="async"
                    className="block h-auto w-full"
                  />
                </picture>
              </motion.div>
            </motion.div>
          </div>
          {/* Blend the photo into the page: top, left (behind the copy) and bottom */}
          <div
            aria-hidden
            className="absolute inset-x-0 -top-8 h-[calc(100%/3+2rem)] bg-[linear-gradient(to_bottom,var(--color-ink)_0%,var(--color-ink)_14%,rgb(10_11_14/0.5)_55%,transparent_100%)]"
          />
          <div
            aria-hidden
            className="absolute inset-0 hidden bg-[linear-gradient(90deg,var(--color-ink)_0%,rgb(10_11_14/0.8)_20%,rgb(10_11_14/0.3)_40%,transparent_54%)] lg:block"
          />
          <div
            aria-hidden
            className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink via-ink/60 to-transparent lg:h-1/4 lg:via-ink/30"
          />

          {/* Two quiet cards in the sky above the truck (large screens only) */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 hidden xl:[@media(min-height:720px)]:block"
          >
            <Reveal
              y={20}
              duration={1.1}
              delay={INTRO + 0.85}
              className="absolute bottom-[83%] right-[6%]"
            >
              <FeeCard />
            </Reveal>
            <Reveal
              as="p"
              y={20}
              duration={1.1}
              delay={INTRO + 1}
              className="absolute bottom-[89%] right-[calc(6%+17.5rem)] flex items-center gap-3 rounded-full border border-white/15 bg-ink/55 py-2.5 pl-2.5 pr-5 text-sm font-semibold text-white shadow-[0_24px_50px_-24px_rgba(0,0,0,0.9)] backdrop-blur-xl"
            >
              <span className="inline-flex size-7 items-center justify-center rounded-full bg-go text-ink">
                <DrawCheck className="size-4" delay={INTRO + 1.5} />
              </span>
              You approve every load
            </Reveal>
          </div>
        </div>

        <div className="rh-wrap relative -mt-16 pb-12 sm:-mt-24 lg:mt-0 lg:flex lg:flex-1 lg:flex-col lg:justify-center lg:pb-10 lg:pt-[8.5rem]">
          <div>
            <Reveal y={12} duration={0.7} delay={INTRO + 0.05}>
              <Eyebrow className="max-sm:gap-2 max-sm:tracking-[0.12em] max-sm:[&>span[aria-hidden]]:w-5">
                Box truck &amp; dry van dispatch
              </Eyebrow>
            </Reveal>

            <h1
              id="hero-title"
              className="rh-display mt-5 text-[clamp(2.75rem,12.4vw,5.5rem)] text-white lg:text-[clamp(3.4rem,5.9vw,5.4rem)]"
            >
              {/* The spaces keep the heading one readable sentence for search engines and screen readers */}
              <MaskLine delay={INTRO + 0.1}>Truck dispatch</MaskLine>{" "}
              <MaskLine delay={INTRO + 0.2}>services for</MaskLine>{" "}
              <MaskLine delay={INTRO + 0.3} className="text-brand-bright">
                Box trucks &amp;
              </MaskLine>{" "}
              <MaskLine delay={INTRO + 0.4} className="text-brand-bright">
                dry vans
              </MaskLine>
            </h1>

            <Reveal
              y={18}
              duration={0.9}
              delay={INTRO + 0.7}
              className="lg:max-w-[min(30rem,36vw)]"
            >
              <p className="mt-5 font-display text-xl font-semibold uppercase leading-tight tracking-wide text-white sm:text-[1.375rem]">
                We manage the loads. You drive the miles.
              </p>
              <p className="mt-3 leading-[1.65] text-white/80">
                Run a 26 foot box truck or a 53 foot dry van? Your dispatcher searches the lower
                48 for freight that fits your truck and lanes, negotiates the rate and handles
                booking paperwork. You approve each load.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3 lg:w-max lg:flex-nowrap">
                <span className="inline-flex max-sm:flex-1">
                  <QuoteBtn
                    size="lg"
                    location="home_hero"
                    className="max-sm:w-full lg:h-12 lg:px-6 xl:h-14 xl:px-7"
                  >
                    Get a free setup
                    <Arrow />
                  </QuoteBtn>
                </span>
                <span className="inline-flex max-sm:flex-1">
                  <Btn
                    href={contact.phoneHref}
                    variant="glass"
                    size="lg"
                    location="home_hero"
                    className="max-sm:w-full lg:h-12 lg:px-6 xl:h-14 xl:px-7"
                  >
                    <Phone aria-hidden />
                    {contact.phoneDisplay}
                  </Btn>
                </span>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Scroll cue */}
        <a
          href="#services"
          className="group absolute bottom-7 right-8 hidden flex-col items-center gap-3 text-white/70 transition-colors duration-300 rh-hover:text-white lg:flex"
        >
          <span className="rh-eyebrow [writing-mode:vertical-rl]">Scroll</span>
          <span aria-hidden className="relative h-12 w-px overflow-hidden bg-white/25">
            <span className="absolute inset-0 animate-rh-cue bg-brand-bright" />
          </span>
        </a>
      </section>

      {/* Key numbers */}
      <div className="border-y border-white/10 bg-ink-2">
        <dl className="rh-wrap grid grid-cols-2 lg:grid-cols-4">
          {heroStats.map((stat, i) => (
            <Reveal
              key={stat.label}
              y={24}
              duration={0.8}
              delay={0.08 * i}
              margin="0px 0px -8% 0px"
              className={[
                "group flex flex-col-reverse justify-end gap-2 py-7 lg:py-9",
                i % 2 === 1 ? "border-l border-white/10 pl-5 lg:pl-8" : "",
                i >= 2 ? "border-t border-white/10 lg:border-t-0" : "",
                i === 2 ? "lg:border-l lg:pl-8" : "",
              ].join(" ")}
            >
              <dt className="rh-eyebrow flex min-h-[1.5em] flex-wrap items-center gap-x-3 gap-y-1 text-white/65 transition-colors duration-300 rh-group-hover:text-white">
                {stat.label}
              </dt>
              <dd className="rh-display text-[2.75rem] text-white sm:text-[3.5rem] lg:text-[4rem]">
                <Odometer value={stat.value} delay={0.1 * i} />
                <span className="text-brand-bright">{stat.suffix}</span>
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </>
  );
}

const focusFees = FOCUS_SLUGS.map((slug) => equipment.find((e) => e.slug === slug)!);

/** The two published fees this page leads with. Static: nothing here needs to move. */
function FeeCard() {
  return (
    <div className="w-60 rounded-[1.35rem] border border-white/15 bg-ink/55 px-4 pb-3.5 pt-3.5 shadow-[0_30px_60px_-28px_rgba(0,0,0,0.95)] backdrop-blur-xl">
      <p className="rh-eyebrow text-white/60">Published fees</p>
      <dl className="mt-1.5 divide-y divide-white/10">
        {focusFees.map((item) => (
          <div key={item.slug} className="flex items-baseline justify-between gap-4 py-2">
            <dt className="text-sm font-medium text-white/85">{item.name}</dt>
            <dd className="font-display text-[2rem] font-bold leading-none text-brand-bright">
              {item.fee}%
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-1 text-xs text-white/55">Of gross revenue on loads we book</p>
    </div>
  );
}
