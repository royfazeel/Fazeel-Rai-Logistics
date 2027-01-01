"use client";

import {
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  createContext,
  Fragment,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type RefObject,
} from "react";
import { cn } from "./cn";

export const EASE = [0.16, 1, 0.3, 1] as const;

const MARGIN = "0px 0px -12% 0px";
const INSTANT = { duration: 0 } as const;

/** `EASE`, as the browser's own transitions take it. */
const EASE_CSS = `cubic-bezier(${EASE.join(", ")})`;
const SHOWN: CSSProperties = { opacity: 1, transform: "none" };
const PLACED: CSSProperties = { transform: "none" };

/**
 * The entrances below are plain CSS transitions, switched by `useReveal`. The
 * page carries a few hundred of them, and a framer-motion component for each
 * made the browser set them all up in one long stretch while the page loaded,
 * which is the stretch a visitor's first tap had to wait behind.
 *
 * `server` is the style the server sends (and what stays if nothing ever
 * animates), `hidden` the "before" state, applied at once, and `seen` the
 * resting state again with the transition that carries the element to it.
 */
function entrance(
  state: RevealState,
  resting: CSSProperties,
  before: CSSProperties,
  transition: string,
): CSSProperties {
  if (state === "server") return resting;
  if (state === "hidden") return { ...before, transition: "none" };
  return { ...resting, transition };
}

/** `"opacity, transform"` with one timing, written out as a `transition` value. */
function timed(properties: string[], duration: number, delay: number | string) {
  const wait = typeof delay === "number" ? `${secs(delay)}s` : delay;
  return properties.map((name) => `${name} ${secs(duration)}s ${EASE_CSS} ${wait}`).join(", ");
}

/** Seconds without floating point dust (0.41000000000000003 becomes 0.41). */
function secs(value: number) {
  return Number(value.toFixed(3));
}

/*
 * Everything on this page is visible in the HTML the server sends. Search
 * engines, link previews and a browser without JavaScript all get the full
 * page. The hidden "before" state of an animation is only ever applied in the
 * browser, and only to content the reader has not reached yet.
 */

type Listener = (entry: IntersectionObserverEntry) => void;
const observers = new Map<
  string,
  { io: IntersectionObserver; listeners: Map<Element, Set<Listener>> }
>();

/**
 * One shared observer per margin, instead of one per animated element.
 * Several listeners can watch the same element (see `anchor` on `Reveal`).
 */
function observe(el: Element, margin: string, listener: Listener) {
  let shared = observers.get(margin);
  if (!shared) {
    const listeners = new Map<Element, Set<Listener>>();
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) =>
          // Copied first: a listener usually stops watching from inside its own call
          [...(listeners.get(entry.target) ?? [])].forEach((notify) => notify(entry)),
        ),
      { rootMargin: margin },
    );
    shared = { io, listeners };
    observers.set(margin, shared);
  }
  const { io, listeners } = shared;
  const watching = listeners.get(el) ?? new Set<Listener>();
  listeners.set(el, watching);
  watching.add(listener);
  io.observe(el);
  return () => {
    if (!watching.delete(listener) || watching.size > 0) return;
    if (listeners.get(el) === watching) listeners.delete(el);
    io.unobserve(el);
  };
}

/**
 * The opening curtain (`.rh-intro` in globals.css) covers the whole page for
 * 0.25s after first paint, and its lift starts too slowly to show anything for
 * a moment longer. An entrance may only be set up while there is still time to
 * hide the content behind it. A page that wakes up later than this keeps the
 * first screen as the server sent it, already in place when the curtain lifts.
 */
const CURTAIN_MS = 240;
/** Long enough for the hidden "before" state to be painted before the entrance starts. */
const SETTLE_MS = 90;

function curtainIsDown() {
  const [paint] = performance.getEntriesByName("first-contentful-paint");
  return performance.now() < (paint?.startTime ?? 0) + CURTAIN_MS;
}

const never = () => () => {};

/**
 * Where an element is in its reveal:
 * - `server`: as the server sent it, fully visible. Content already on screen
 *   when the page becomes interactive stays here, so nothing blinks.
 * - `hidden`: in its "before" state, waiting below the fold (or behind the
 *   opening curtain, about to make its entrance).
 * - `seen`: revealed, for good.
 */
export type RevealState = "server" | "hidden" | "seen";

export function useReveal<T extends Element>(
  ref: RefObject<T | null>,
  margin: string = MARGIN,
): RevealState {
  const reduce = useReducedMotion();
  // False in the server HTML and while it hydrates; true for anything mounted later
  const mountedLater = useSyncExternalStore(
    never,
    () => true,
    () => false,
  );
  const [fromServer] = useState(!mountedLater);
  const [state, setState] = useState<RevealState>(mountedLater && !reduce ? "hidden" : "server");

  useEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    let first = fromServer;
    let timer = 0;
    let stop = () => {};
    stop = observe(el, margin, (entry) => {
      if (first) {
        first = false;
        const { top, bottom } = entry.boundingClientRect;
        if (top >= window.innerHeight) {
          setState("hidden");
          return;
        }
        // Already on screen, or scrolled past: leave it alone, unless the
        // curtain is still down, in which case it can make its entrance.
        stop();
        if (bottom > 0 && curtainIsDown()) {
          setState("hidden");
          timer = window.setTimeout(() => setState("seen"), SETTLE_MS);
        }
        return;
      }
      if (entry.isIntersecting) {
        stop();
        setState("seen");
      }
    });
    return () => {
      stop();
      window.clearTimeout(timer);
    };
  }, [ref, margin, reduce, fromServer]);

  return state;
}

/** `false` only while the element is waiting in its hidden "before" state. */
export function useSeen<T extends Element>(ref: RefObject<T | null>, margin?: string) {
  return useReveal(ref, margin) !== "hidden";
}

/** Fade and move into place once, when the element scrolls into view. */
export function Reveal({
  children,
  className,
  delay = 0,
  duration = 0.85,
  y = 26,
  x = 0,
  scale = 1,
  as = "div",
  margin,
  anchor,
  "data-slug": dataSlug,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  y?: number;
  x?: number;
  scale?: number;
  as?: "div" | "li" | "p";
  margin?: string;
  /**
   * Reveal when this element scrolls into view instead of the item itself.
   * Needed inside a sideways scroller, where items past the edge are clipped
   * and would otherwise wait, hidden, until the reader swipes to them.
   */
  anchor?: RefObject<Element | null>;
  "data-slug"?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const state = useReveal(anchor ?? ref, margin);
  const Tag = as as "div";
  const from = [
    x ? `translateX(${x}px)` : "",
    y ? `translateY(${y}px)` : "",
    scale !== 1 ? `scale(${scale})` : "",
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <Tag
      ref={ref as RefObject<HTMLDivElement>}
      className={className}
      data-slug={dataSlug}
      style={entrance(
        state,
        SHOWN,
        { opacity: 0, transform: from || "none" },
        timed(["opacity", "transform"], duration, delay),
      )}
    >
      {children}
    </Tag>
  );
}

/** What a `Stagger` tells the `StaggerItem`s inside it. */
const StaggerState = createContext<RevealState>("server");

/** Each item starts 0.07s after the one before it, the first after 0.05s. */
const STAGGER_DELAY = "calc(0.05s + var(--rh-stagger, 0) * 0.07s)";

/** Parent that reveals its `StaggerItem` children one after another. */
export function Stagger({
  children,
  className,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "ul" | "ol";
}) {
  const ref = useRef<HTMLElement>(null);
  const state = useReveal(ref);
  const Tag = as as "div";

  // Number the items in page order, so each one knows how long to wait its turn
  useEffect(() => {
    const parent = ref.current;
    if (!parent) return;
    let turn = 0;
    parent.querySelectorAll<HTMLElement>("[data-rh-stagger-item]").forEach((item) => {
      if (item.parentElement?.closest("[data-rh-stagger]") !== parent) return;
      item.style.setProperty("--rh-stagger", String(turn++));
    });
  }, []);

  return (
    <Tag ref={ref as RefObject<HTMLDivElement>} className={className} data-rh-stagger="">
      <StaggerState.Provider value={state}>{children}</StaggerState.Provider>
    </Tag>
  );
}

export function StaggerItem({
  children,
  className,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "li";
}) {
  const state = useContext(StaggerState);
  const Tag = as;
  return (
    <Tag
      className={className}
      data-rh-stagger-item=""
      style={entrance(
        state,
        SHOWN,
        { opacity: 0, transform: "translateY(22px)" },
        timed(["opacity", "transform"], 0.75, STAGGER_DELAY),
      )}
    >
      {children}
    </Tag>
  );
}

/** A headline line that slides up from behind a mask. */
export function MaskLine({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const state = useReveal(ref);
  return (
    <span ref={ref} className={`block overflow-hidden pb-[0.08em] ${className ?? ""}`}>
      <span
        className="block will-change-transform"
        style={entrance(
          state,
          PLACED,
          { transform: "translateY(108%)" },
          timed(["transform"], 1, delay),
        )}
      >
        {children}
      </span>
    </span>
  );
}

/** A headline in pieces: plain strings, or `{ accent }` for the highlighted run. */
export type TextPart = string | { accent: string };

/**
 * Reveals a headline word by word, each rising from behind its own mask.
 * The words stay real text with real spaces, so it still reads as one sentence.
 * Words joined by a non-breaking space stay together on one line.
 */
export function SplitText({
  text,
  className,
  accentClassName = "text-brand-bright",
  delay = 0,
  stagger = 0.045,
}: {
  text: string | TextPart[];
  className?: string;
  accentClassName?: string;
  delay?: number;
  stagger?: number;
}) {
  const parts = Array.isArray(text) ? text : [text];
  const words = parts.flatMap((part) => {
    const accent = typeof part !== "string";
    const value = typeof part === "string" ? part : part.accent;
    return value
      .split(/[ \n\t]+/)
      .filter(Boolean)
      .map((word) => ({ word, accent }));
  });

  const ref = useRef<HTMLSpanElement>(null);
  const state = useReveal(ref);

  return (
    <span ref={ref} className={className}>
      {words.map((item, i) => (
        <Fragment key={i}>
          <span className="-mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-bottom">
            <span
              className={cn("inline-block will-change-transform", item.accent && accentClassName)}
              style={entrance(
                state,
                PLACED,
                { transform: "translateY(112%)" },
                timed(["transform"], 0.95, delay + i * stagger),
              )}
            >
              {item.word}
            </span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </span>
  );
}

/** Inline text that fades in from the left, for small labels inside a paragraph. */
export function FadeText({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const state = useReveal(ref);
  return (
    <span
      ref={ref}
      className={cn("inline-block", className)}
      style={entrance(
        state,
        SHOWN,
        { opacity: 0, transform: "translateX(-10px)" },
        timed(["opacity", "transform"], 0.8, delay),
      )}
    >
      {children}
    </span>
  );
}

/** A rule that draws itself from the left, or with `axis="y"` a bar that rises from its base. */
export function GrowLine({
  className,
  delay = 0,
  duration = 0.9,
  axis = "x",
  style,
}: {
  className?: string;
  delay?: number;
  duration?: number;
  axis?: "x" | "y";
  style?: React.CSSProperties;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const state = useReveal(ref);
  return (
    <span
      ref={ref}
      aria-hidden
      className={cn(axis === "x" ? "origin-left" : "origin-bottom", className)}
      style={{
        ...style,
        ...entrance(
          state,
          PLACED,
          { transform: axis === "x" ? "scaleX(0)" : "scaleY(0)" },
          timed(["transform"], duration, delay),
        ),
      }}
    />
  );
}

/** Counts from 0 to `to` the first time it scrolls into view. */
export function CountUp({
  to,
  className,
  format,
  duration = 1.6,
}: {
  to: number;
  className?: string;
  format?: (n: number) => string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const state = useReveal(ref, "0px 0px -10% 0px");
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (state !== "seen") return;
    const controls = animate(0, to, {
      duration,
      ease: EASE,
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [state, to, duration]);

  // The server sends the real number; it only counts up once it has been hidden first
  const shown = state === "server" ? to : state === "hidden" ? 0 : value;

  return (
    <span ref={ref} className={className}>
      {format ? format(shown) : shown}
    </span>
  );
}

/** A number that springs to its new value instead of jumping. */
export function SpringNumber({
  value,
  format,
  className,
}: {
  value: number;
  format: (n: number) => string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const target = useMotionValue(value);
  const spring = useSpring(target, { stiffness: 170, damping: 26, mass: 0.7 });
  // Render the first value once; after that the spring owns the text node.
  const [initial] = useState(() => format(value));

  useEffect(() => {
    target.set(value);
  }, [value, target]);

  useMotionValueEvent(spring, "change", (v) => {
    if (ref.current) ref.current.textContent = format(v);
  });

  return (
    <span ref={ref} className={className} suppressHydrationWarning>
      {initial}
    </span>
  );
}

const REEL = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

/**
 * A number whose digits roll into place like a truck's odometer. Screen readers
 * get the plain number; the reels are decoration.
 */
export function Odometer({
  value,
  className,
  delay = 0,
}: {
  value: number;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const state = useReveal(ref, "0px 0px -10% 0px");
  const digits = String(value).split("").map(Number);

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{value}</span>
      <span aria-hidden className="inline-flex">
        {digits.map((digit, i) => (
          // The hidden digit sets the width and baseline; the reel rolls over it
          <span key={i} className="relative inline-block [clip-path:inset(0_-0.25em)]">
            <span className="invisible">{digit}</span>
            <span
              className="absolute inset-x-0 top-0 flex flex-col items-center"
              style={entrance(
                state,
                { transform: `translateY(${-(digit / REEL.length) * 100}%)` },
                { transform: "translateY(0%)" },
                timed(["transform"], 1.4 + i * 0.2, delay + i * 0.06),
              )}
            >
              {REEL.map((n, k) => (
                <span key={k} className="block">
                  {n}
                </span>
              ))}
            </span>
          </span>
        ))}
      </span>
    </span>
  );
}

/** Wrap a line icon to have it draw itself, stroke by stroke, when first seen. */
export function DrawIcon({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useSeen(ref);

  return (
    <span
      ref={ref}
      data-drawn={seen}
      className={cn("rh-icon-draw inline-flex", className)}
      style={{ "--draw-delay": `${delay}s` } as React.CSSProperties}
    >
      {children}
    </span>
  );
}

/**
 * A stroke measured as one unit long (`pathLength={1}` on the path), so a dash
 * of one unit covers it and sliding that dash by one unit hides it.
 */
const DRAWN: CSSProperties = { strokeDasharray: "1px 1px", strokeDashoffset: "0px", opacity: 1 };
const UNDRAWN: CSSProperties = { strokeDasharray: "1px 1px", strokeDashoffset: "1px", opacity: 0 };

function drawing(state: RevealState, duration: number, delay: number) {
  return entrance(state, DRAWN, UNDRAWN, timed(["stroke-dashoffset", "opacity"], duration, delay));
}

/** A tick that draws itself when it scrolls into view. */
export function DrawCheck({
  className,
  delay = 0,
  strokeWidth = 3,
}: {
  className?: string;
  delay?: number;
  strokeWidth?: number;
}) {
  const ref = useRef<SVGSVGElement>(null);
  const state = useReveal(ref);
  return (
    <svg
      ref={ref}
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M5 12.5l4.5 4.5L19 7.5" pathLength={1} style={drawing(state, 0.55, delay)} />
    </svg>
  );
}

/** A cross that draws itself, one stroke after the other. */
export function DrawCross({
  className,
  delay = 0,
  strokeWidth = 3,
}: {
  className?: string;
  delay?: number;
  strokeWidth?: number;
}) {
  const ref = useRef<SVGSVGElement>(null);
  const state = useReveal(ref);
  return (
    <svg
      ref={ref}
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      className={className}
    >
      {["M6.5 6.5l11 11", "M17.5 6.5l-11 11"].map((d, i) => (
        <path key={d} d={d} pathLength={1} style={drawing(state, 0.35, delay + i * 0.16)} />
      ))}
    </svg>
  );
}

const WIPE = [0.76, 0, 0.24, 1] as const;

/**
 * A framed photo that is uncovered from its bottom edge the first time it is
 * seen. Inside the frame the picture drifts a little slower than the page.
 */
export function PhotoReveal({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useSeen(ref, "0px 0px -18% 0px");
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);

  return (
    <div ref={ref} className={className}>
      <motion.div
        className="relative size-full overflow-hidden rounded-[inherit]"
        initial={false}
        animate={{ clipPath: seen ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)" }}
        transition={seen ? { duration: 1.25, ease: WIPE } : INSTANT}
      >
        <motion.div
          className="absolute inset-0"
          initial={false}
          animate={{ scale: seen ? 1.1 : 1.24 }}
          transition={seen ? { duration: 1.9, ease: EASE } : INSTANT}
        >
          <motion.div className="absolute inset-0" style={reduce ? undefined : { y }}>
            {children}
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}
