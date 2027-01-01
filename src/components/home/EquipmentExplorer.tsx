"use client";

import { AnimatePresence, LayoutGroup, motion, useInView, useReducedMotion } from "framer-motion";
import { Check, MessageSquare, Pause, Phone, Play } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import EquipmentPhoto from "@/components/EquipmentPhoto";
import {
  contact,
  equipment,
  equipmentCategories,
  FOCUS_SLUGS,
  type Equipment,
  type EquipmentCategory,
} from "@/lib/home-content";
import { cn } from "./cn";
import { EASE, Reveal } from "./motion";
import { Arrow, Btn, SectionHead } from "./ui";

type Filter = "all" | EquipmentCategory;

/** How long each truck stays up while the tour runs on its own. */
const TOUR_MS = 4800;
const WIPE = [0.76, 0, 0.24, 1] as const;
const FOCUS = new Set<string>(FOCUS_SLUGS);

export function EquipmentExplorer() {
  const [filter, setFilter] = useState<Filter>("all");
  const [slug, setSlug] = useState(equipment[0].slug);
  const [tour, setTour] = useState(true);
  const [paused, setPaused] = useState(false);
  const explorer = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLUListElement>(null);
  const inView = useInView(explorer, { margin: "-25% 0px -25% 0px" });
  const reduce = useReducedMotion();

  const list = useMemo(
    () => (filter === "all" ? equipment : equipment.filter((e) => e.category === filter)),
    [filter],
  );
  const active = equipment.find((e) => e.slug === slug) ?? equipment[0];
  // The tour only runs while you can see it and aren't busy with it
  const playing = tour && inView && !paused && !reduce;

  useEffect(() => {
    if (!playing) return;
    const id = window.setTimeout(() => {
      const index = list.findIndex((e) => e.slug === slug);
      const next = list[(index + 1) % list.length].slug;
      setSlug(next);
      // On phones the picker is a rail: keep the active chip centred
      const strip = rail.current;
      const chip = strip?.querySelector<HTMLElement>(`[data-slug="${next}"]`);
      if (strip && chip && strip.scrollWidth > strip.clientWidth) {
        strip.scrollTo({
          left: chip.offsetLeft - (strip.clientWidth - chip.offsetWidth) / 2,
          behavior: "smooth",
        });
      }
    }, TOUR_MS);
    return () => window.clearTimeout(id);
  }, [playing, slug, list]);

  function pick(next: Equipment["slug"]) {
    setTour(false);
    setSlug(next);
  }

  function changeFilter(next: Filter) {
    setTour(false);
    setFilter(next);
    const nextList = next === "all" ? equipment : equipment.filter((e) => e.category === next);
    if (!nextList.some((e) => e.slug === slug)) setSlug(nextList[0].slug);
  }

  return (
    <section
      id="equipment"
      aria-labelledby="equipment-title"
      className="rh-grain rh-sheet relative isolate overflow-hidden bg-ink py-20 text-white sm:py-28"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -left-52 top-1/3 -z-10 size-[40rem] rounded-full bg-brand/15 blur-[150px]"
      />

      <div className="rh-wrap">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHead
            id="equipment-title"
            index="03"
            eyebrow="Truck dispatch by equipment"
            title={["Dispatch for", { accent: "15 truck and trailer" }, "types."]}
            lead="Box trucks and dry vans lead the list, with 13 more truck and trailer types behind them. Choose yours to review equipment requirements and the published dispatch fee. You approve each load."
          />

          <Reveal delay={0.1} className="min-w-0 lg:max-w-[27rem] lg:shrink-0 xl:max-w-none">
            <LayoutGroup id="equipment-filter">
              <div className="rh-no-scrollbar -mx-5 flex gap-1.5 overflow-x-auto px-5 sm:mx-0 sm:px-0 lg:flex-wrap lg:justify-end lg:gap-y-2.5 lg:overflow-visible">
                <div
                  role="group"
                  aria-label="Filter equipment"
                  className="flex shrink-0 gap-1.5"
                >
                  {equipmentCategories.map((category) => {
                    const selected = filter === category.id;
                    return (
                      <button
                        key={category.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => changeFilter(category.id)}
                        className={cn(
                          "relative h-11 shrink-0 rounded-full px-5 text-sm font-semibold transition-colors duration-200",
                          selected ? "text-ink" : "text-white/70 rh-hover:text-white",
                        )}
                      >
                        {selected ? (
                          <motion.span
                            layoutId="filter-pill"
                            className="absolute inset-0 rounded-full bg-white"
                            transition={{ duration: 0.45, ease: EASE }}
                          />
                        ) : (
                          <span className="absolute inset-0 rounded-full border border-white/15" />
                        )}
                        <span className="relative">{category.label}</span>
                      </button>
                    );
                  })}
                </div>
                {/* Anything that moves on its own gets a pause button */}
                {reduce ? null : (
                  <button
                    type="button"
                    aria-pressed={tour}
                    onClick={() => setTour((value) => !value)}
                    className={cn(
                      "inline-flex h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors duration-200",
                      tour
                        ? "border-brand/60 bg-brand/15 text-white"
                        : "border-white/15 text-white/70 rh-hover:text-white",
                    )}
                  >
                    {tour ? (
                      <Pause aria-hidden className="size-3.5" />
                    ) : (
                      <Play aria-hidden className="size-3.5" />
                    )}
                    Auto tour
                  </button>
                )}
              </div>
            </LayoutGroup>
          </Reveal>
        </div>

        <div
          ref={explorer}
          onPointerEnter={(event) => {
            if (event.pointerType === "mouse") setPaused(true);
          }}
          onPointerLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
          className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:gap-12 xl:grid-cols-[minmax(0,25rem)_minmax(0,1fr)]"
        >
          {/* Picker: a horizontal rail on phones, a ruled list on desktop */}
          <LayoutGroup id="equipment-list">
            <ul
              ref={rail}
              aria-label="Equipment types"
              className="rh-no-scrollbar relative -mx-5 flex gap-2 overflow-x-auto px-5 sm:-mx-8 sm:px-8 lg:mx-0 lg:block lg:overflow-visible lg:border-t lg:border-white/10 lg:px-0"
            >
              {list.map((item, i) => {
                const selected = item.slug === active.slug;
                return (
                  <Reveal
                    as="li"
                    key={item.slug}
                    data-slug={item.slug}
                    anchor={rail}
                    x={-18}
                    y={0}
                    duration={0.6}
                    delay={Math.min(i, 14) * 0.035}
                    margin="0px 0px -6% 0px"
                    className="shrink-0 lg:border-b lg:border-white/10"
                  >
                    <button
                      type="button"
                      aria-pressed={selected}
                      onClick={() => pick(item.slug)}
                      className={cn(
                        "group relative flex h-12 w-full items-center gap-4 overflow-hidden rounded-full border px-5 text-left transition-colors duration-200 lg:h-[3.25rem] lg:rounded-none lg:border-0 lg:px-4",
                        selected
                          ? "border-brand bg-brand text-white lg:bg-transparent"
                          : "border-white/15 text-white/65 rh-hover:text-white",
                      )}
                    >
                      {selected ? (
                        <motion.span
                          layoutId="equipment-active"
                          className="absolute inset-0 hidden border-l-[3px] border-brand bg-white/[0.06] lg:block"
                          transition={{ duration: 0.45, ease: EASE }}
                        />
                      ) : null}
                      {/* Countdown to the next truck while the tour is running */}
                      {selected && playing ? (
                        <motion.span
                          aria-hidden
                          className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-white/80 lg:bg-brand-bright"
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: TOUR_MS / 1000, ease: "linear" }}
                        />
                      ) : null}
                      <span className="relative flex flex-1 items-center gap-3 whitespace-nowrap font-display text-lg font-bold uppercase leading-[calc(1.75/1.125)] tracking-wide transition-transform duration-300 ease-out lg:text-[1.375rem] lg:rh-group-hover:translate-x-1.5">
                        {item.name}
                        {FOCUS.has(item.slug) ? (
                          <span className="rh-eyebrow hidden rounded-full border border-brand-bright/50 px-2 py-0.5 text-[0.5625rem] text-brand-bright lg:inline-block">
                            Our focus
                          </span>
                        ) : null}
                      </span>
                      <span
                        className={cn(
                          "relative font-data text-sm tabular-nums transition-colors",
                          selected ? "text-white lg:text-brand-bright" : "text-white/45",
                        )}
                      >
                        {item.fee}%
                      </span>
                    </button>
                  </Reveal>
                );
              })}
            </ul>
          </LayoutGroup>

          {/* Detail */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="relative aspect-[3/2] overflow-hidden rounded-[1.65rem] bg-ink-3">
              {/* Each new photo wipes in from the right, over the one before it */}
              <AnimatePresence initial={false}>
                <motion.div
                  key={active.slug}
                  className="absolute inset-0"
                  initial={{ clipPath: "inset(0% 0% 0% 100%)" }}
                  animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
                  exit={{ scale: 1.08, transition: { duration: 0.95, ease: EASE } }}
                  transition={{ duration: reduce ? 0 : 0.9, ease: WIPE }}
                >
                  <motion.div
                    className="absolute inset-0"
                    // Settles in, then keeps pushing in slowly for as long as it is on screen
                    initial={{ scale: 1.2 }}
                    animate={{ scale: [1.2, 1, 1.07] }}
                    transition={{ duration: 7.5, times: [0, 0.2, 1], ease: [EASE, "linear"] }}
                  >
                    <EquipmentPhoto
                      slug={active.slug}
                      sizes="(min-width: 1024px) 58vw, 100vw"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  </motion.div>
                </motion.div>
              </AnimatePresence>
              {/* The leading edge of the wipe */}
              {reduce ? null : (
                <motion.span
                  key={active.slug}
                  aria-hidden
                  className="absolute inset-y-0 w-1 bg-brand"
                  initial={{ left: "100%" }}
                  animate={{ left: "-1%" }}
                  transition={{ duration: 0.9, ease: WIPE }}
                />
              )}
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-ink/25"
              />
              <div className="absolute left-5 top-5 rounded-[1.35rem] bg-ink/70 px-4 py-3 backdrop-blur-md sm:left-6 sm:top-6">
                <p className="rh-eyebrow text-white/65">Dispatch fee</p>
                <p className="mt-1 font-display text-3xl font-bold uppercase leading-none">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={active.fee}
                      className="inline-block text-brand-bright"
                      initial={{ y: 12, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -12, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      {active.fee}%
                    </motion.span>
                  </AnimatePresence>{" "}
                  <span className="text-xl text-white/85">of gross</span>
                </p>
              </div>
              <h3 className="rh-display absolute inset-x-5 bottom-5 overflow-hidden pb-[0.08em] text-[clamp(2rem,4.4vw,3.5rem)] sm:inset-x-7 sm:bottom-6">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={active.slug}
                    className="block"
                    initial={{ y: "112%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "-112%" }}
                    transition={{ duration: 0.42, ease: EASE }}
                  >
                    {active.name}
                  </motion.span>
                </AnimatePresence>
              </h3>
            </div>

            {/* Announced to screen readers only when you choose, not while the tour runs */}
            <div aria-live={tour ? "off" : "polite"} className="mt-7 md:min-h-[11.5rem]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active.slug}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.32, ease: EASE }}
                  className="grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] md:gap-10"
                >
                  <div>
                    <p className="text-[1.0625rem] leading-relaxed text-white/75">
                      {active.description}
                    </p>
                    <Btn
                      href={`/equipment/${active.slug}`}
                      variant="glass"
                      className="mt-6"
                    >
                      {active.name} dispatch details
                      <Arrow />
                    </Btn>
                  </div>
                  <ul className="space-y-3">
                    {active.points.map((point, i) => (
                      <motion.li
                        key={point}
                        initial={{ opacity: 0, x: 14 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.45, ease: EASE, delay: 0.12 + i * 0.07 }}
                        className="flex items-start gap-3 text-[0.9375rem] text-white/85"
                      >
                        <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-brand text-white">
                          <Check aria-hidden className="size-3" strokeWidth={3} />
                        </span>
                        {point}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        <Reveal
          y={34}
          className="relative mt-16 flex flex-col gap-6 overflow-hidden rounded-[1.65rem] border border-white/10 bg-white/[0.04] p-7 sm:p-9 lg:flex-row lg:items-center lg:justify-between"
        >
          <div className="relative max-w-xl">
            <h3 className="font-display text-3xl font-bold uppercase leading-none">
              Not sure where your truck fits?
            </h3>
            <p className="mt-3 text-white/70">
              Tell us your equipment and where you like to run. We&apos;ll review your capacity,
              lanes, and broker requirements together.
            </p>
            <p className="mt-3 text-white/70">
              Or{" "}
              <a href="/equipment" className="text-white underline underline-offset-4">
                compare all {equipment.length} equipment types and dispatch fees
              </a>{" "}
              on one page.
            </p>
          </div>
          <div className="relative flex shrink-0 flex-wrap gap-3">
            <Btn href={contact.phoneHref} location="home_equipment_cta">
              <Phone aria-hidden />
              {contact.phoneDisplay}
            </Btn>
            <Btn href={contact.smsHref} variant="glass" location="home_equipment_cta">
              <MessageSquare aria-hidden />
              Text us instead
            </Btn>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
