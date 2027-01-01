"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import type { UsMap } from "@/lib/home-us-map";
import { EASE, useReveal } from "./motion";

const labelOffset = {
  left: { dx: -10, dy: 4, anchor: "end" },
  right: { dx: 10, dy: 4, anchor: "start" },
  top: { dx: 0, dy: -11, anchor: "middle" },
  bottom: { dx: 0, dy: 19, anchor: "middle" },
} as const;

/** How long the map takes to spread out from Casper. */
const SPREAD = 1.9;

export function CoverageMap({ map }: { map: UsMap }) {
  const ref = useRef<SVGSVGElement>(null);
  // The server sends the finished map; the browser replays it spreading out from Casper
  const state = useReveal(ref, "0px 0px -22% 0px");
  const inView = state !== "hidden";
  const reduce = useReducedMotion();
  const instant = reduce || !inView;

  // Far enough to cover the whole map from the home base
  const reach =
    Math.hypot(
      Math.max(map.home.x, map.width - map.home.x),
      Math.max(map.home.y, map.height - map.home.y),
    ) * 1.25;
  // When the spreading wave reaches a given point
  const arrival = (x: number, y: number) =>
    (Math.hypot(x - map.home.x, y - map.home.y) / reach) * SPREAD;
  return (
    <svg
      ref={ref}
      viewBox={`0 0 ${map.width} ${map.height}`}
      role="img"
      aria-label="Dot map of the 48 contiguous states with example lanes between major freight cities"
      className="h-auto w-full overflow-visible"
    >
      <defs>
        <radialGradient id="map-wave">
          <stop offset="0.8" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <mask
          id="map-reveal"
          maskUnits="userSpaceOnUse"
          x={-40}
          y={-40}
          width={map.width + 80}
          height={map.height + 80}
        >
          <motion.circle
            cx={map.home.x}
            cy={map.home.y}
            fill="url(#map-wave)"
            initial={false}
            animate={{ r: inView ? reach : 0 }}
            transition={{ duration: instant ? 0 : SPREAD, ease: [0.3, 0, 0.3, 1] }}
          />
        </mask>
      </defs>

      {/* Land: spreads outward from the home base */}
      <g mask="url(#map-reveal)">
        <path
          d={map.dots}
          fill="none"
          stroke="currentColor"
          strokeWidth={3.6}
          strokeLinecap="round"
          strokeDasharray={`0 ${map.step}`}
          className="text-ink/25"
        />
      </g>

      {/* Example lanes */}
      {map.lanes.map((lane, i) => (
        <g key={lane.id}>
          <motion.path
            d={lane.d}
            fill="none"
            stroke="var(--color-brand)"
            strokeWidth={2.25}
            strokeLinecap="round"
            initial={false}
            animate={inView ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
            transition={
              instant ? { duration: 0 } : { duration: 1.3, ease: EASE, delay: 0.9 + i * 0.12 }
            }
          />
          {reduce || !inView ? null : (
            <motion.g
              initial={state === "server" ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 2 + i * 0.12 }}
            >
              {/* A load on the move, with a soft halo */}
              <circle r={9} fill="var(--color-brand)" opacity={0.18}>
                <animateMotion
                  dur={`${3.4 + (i % 4) * 0.7}s`}
                  repeatCount="indefinite"
                  path={lane.d}
                  keyPoints="0;1"
                  keyTimes="0;1"
                  calcMode="spline"
                  keySplines="0.4 0 0.2 1"
                />
              </circle>
              <circle r={4.5} fill="var(--color-brand)">
                <animateMotion
                  dur={`${3.4 + (i % 4) * 0.7}s`}
                  repeatCount="indefinite"
                  path={lane.d}
                  keyPoints="0;1"
                  keyTimes="0;1"
                  calcMode="spline"
                  keySplines="0.4 0 0.2 1"
                />
              </circle>
            </motion.g>
          )}
        </g>
      ))}

      {/* Cities: each pops in as the wave reaches it */}
      {map.cities.map((city) => {
        const offset = labelOffset[city.label];
        const delay = reduce ? 0 : 0.15 + arrival(city.x, city.y);
        return (
          <g key={city.name}>
            <motion.g
              initial={false}
              animate={inView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
              transition={instant ? { duration: 0 } : { duration: 0.5, ease: EASE, delay }}
            >
              <circle cx={city.x} cy={city.y} r={7} fill="var(--color-paper)" />
              <circle cx={city.x} cy={city.y} r={4.5} fill="var(--color-ink)" />
            </motion.g>
            <motion.text
              x={city.x + offset.dx}
              y={city.y + offset.dy}
              textAnchor={offset.anchor}
              className="fill-ink font-data text-[12.5px] font-medium uppercase tracking-[0.08em] max-md:hidden"
              stroke="var(--color-paper)"
              strokeWidth={4}
              paintOrder="stroke"
              initial={false}
              animate={{ opacity: inView ? 1 : 0 }}
              transition={instant ? { duration: 0 } : { duration: 0.5, delay: delay + 0.15 }}
            >
              {city.name}
            </motion.text>
          </g>
        );
      })}

      {/* Home base, with one slow ring going out */}
      <g>
        {reduce ? null : (
          <circle
            cx={map.home.x}
            cy={map.home.y}
            r={6}
            fill="none"
            stroke="var(--color-brand)"
            strokeWidth={1.5}
            opacity={0}
          >
            <animate attributeName="r" values="6;40" dur="4s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.6;0" dur="4s" repeatCount="indefinite" />
          </circle>
        )}
        <circle
          cx={map.home.x}
          cy={map.home.y}
          r={13}
          fill="none"
          stroke="var(--color-brand)"
          strokeWidth={1.5}
          opacity={0.5}
        />
        <circle
          cx={map.home.x}
          cy={map.home.y}
          r={6}
          fill="var(--color-brand)"
          stroke="var(--color-paper)"
          strokeWidth={2}
        />
        <text
          x={map.home.x}
          y={map.home.y - 22}
          textAnchor="middle"
          className="fill-brand font-data text-[12.5px] font-bold uppercase tracking-[0.08em] max-md:hidden"
          stroke="var(--color-paper)"
          strokeWidth={4}
          paintOrder="stroke"
        >
          Rai Dispatch · Casper, WY
        </text>
      </g>
    </svg>
  );
}
