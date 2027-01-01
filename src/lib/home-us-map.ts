/**
 * A small, dependency-free map of the 48 contiguous states for the coverage
 * section. The outline is a hand-simplified coastline/border (lon, lat),
 * projected with the Albers equal-area conic that US maps normally use, then
 * rasterised into rows of dots. It is a brand illustration, not a survey map.
 */

type LonLat = [lon: number, lat: number];

// Clockwise from the Olympic Peninsula.
const OUTLINE: LonLat[] = [
  [-124.7, 48.4], [-123.2, 48.2], [-122.8, 49.0], [-95.2, 49.0], [-94.6, 48.7],
  [-93.0, 48.6], [-91.5, 48.1], [-89.6, 48.0],
  // Lake Superior
  [-90.6, 47.3], [-92.1, 46.8], [-90.9, 46.9], [-90.2, 46.6], [-89.0, 46.9],
  [-88.0, 47.45], [-87.5, 46.6], [-86.5, 46.5], [-85.0, 46.75], [-84.4, 46.5],
  // Lake Huron and Michigan's east shore
  [-84.1, 46.0], [-83.4, 45.2], [-83.3, 44.3], [-83.9, 43.7], [-82.9, 44.05],
  [-82.4, 43.0], [-83.1, 42.2], [-83.4, 41.7],
  // Lake Erie, Lake Ontario, St. Lawrence
  [-82.5, 41.4], [-81.7, 41.5], [-80.5, 42.0], [-78.9, 42.8], [-79.0, 43.3],
  [-77.5, 43.3], [-76.3, 43.5], [-76.2, 44.1], [-75.3, 44.8], [-74.7, 45.0],
  // New England
  [-71.5, 45.0], [-70.9, 45.3], [-70.3, 45.9], [-70.0, 46.7], [-69.2, 47.45],
  [-68.3, 47.35], [-67.8, 47.07], [-67.8, 45.7], [-67.4, 45.2], [-66.95, 44.8],
  [-68.0, 44.4], [-69.0, 44.0], [-70.2, 43.6], [-70.7, 43.0], [-70.6, 42.6],
  [-71.0, 42.3], [-70.6, 41.8], [-70.0, 42.05], [-69.95, 41.65], [-70.6, 41.5],
  [-71.4, 41.45], [-72.9, 41.25], [-73.6, 41.0], [-71.9, 41.05], [-73.8, 40.6],
  // Mid-Atlantic
  [-74.0, 40.45], [-74.1, 39.75], [-74.9, 38.95], [-75.5, 39.5], [-75.1, 38.8],
  [-75.05, 38.3], [-75.6, 37.6], [-75.95, 37.15], [-76.0, 36.9],
  // Southeast
  [-75.5, 35.25], [-76.5, 34.7], [-77.9, 33.9], [-79.0, 33.3], [-79.9, 32.7],
  [-80.9, 32.05], [-81.4, 30.7], [-80.6, 28.4], [-80.05, 26.8], [-80.15, 25.7],
  [-80.4, 25.2], [-81.1, 25.15], [-81.8, 26.1], [-82.25, 26.7], [-82.75, 27.8],
  [-82.7, 28.9], [-83.6, 29.9], [-84.3, 30.05], [-85.3, 29.65], [-86.5, 30.4],
  // Gulf coast
  [-87.5, 30.3], [-88.1, 30.25], [-89.1, 30.35], [-89.6, 30.15], [-89.4, 29.5],
  [-89.15, 29.0], [-90.1, 29.15], [-91.3, 29.3], [-92.3, 29.55], [-93.8, 29.7],
  [-94.7, 29.35], [-95.9, 28.6], [-97.0, 27.9], [-97.4, 27.0], [-97.15, 25.95],
  // Rio Grande and the southern border
  [-97.6, 25.85], [-99.1, 26.4], [-99.5, 27.5], [-100.3, 28.3], [-101.0, 29.4],
  [-102.3, 29.85], [-103.1, 28.97], [-104.5, 29.6], [-104.9, 30.6], [-106.5, 31.75],
  [-108.2, 31.78], [-108.2, 31.33], [-111.07, 31.33], [-114.8, 32.5], [-117.12, 32.53],
  // Pacific coast
  [-117.25, 32.7], [-118.4, 33.75], [-118.5, 34.0], [-119.2, 34.15], [-120.5, 34.45],
  [-120.65, 35.15], [-121.9, 36.6], [-122.5, 37.8], [-123.0, 38.0], [-123.7, 38.95],
  [-124.35, 40.45], [-124.2, 41.75], [-124.5, 42.85], [-124.1, 44.0], [-123.95, 46.2],
  [-124.1, 46.9],
];

// Cut out of the land so Michigan reads as two peninsulas.
const LAKE_MICHIGAN: LonLat[] = [
  [-87.5, 41.65], [-86.8, 41.75], [-86.3, 42.4], [-86.25, 43.1], [-86.5, 43.7],
  [-86.3, 44.5], [-85.6, 45.0], [-85.1, 45.6], [-84.8, 45.85], [-85.5, 46.05],
  [-86.5, 45.9], [-87.1, 45.6], [-87.9, 44.6], [-87.3, 45.2], [-87.6, 44.4],
  [-87.5, 44.0], [-87.85, 43.1], [-87.8, 42.3], [-87.6, 41.85],
];

const RAD = Math.PI / 180;
const PHI1 = 29.5 * RAD;
const PHI2 = 45.5 * RAD;
const PHI0 = 37.5 * RAD;
const LAMBDA0 = -96 * RAD;
const N = (Math.sin(PHI1) + Math.sin(PHI2)) / 2;
const C = Math.cos(PHI1) ** 2 + 2 * N * Math.sin(PHI1);
const RHO0 = Math.sqrt(C - 2 * N * Math.sin(PHI0)) / N;

function albers([lon, lat]: LonLat): [number, number] {
  const rho = Math.sqrt(C - 2 * N * Math.sin(lat * RAD)) / N;
  const theta = N * (lon * RAD - LAMBDA0);
  // Negated so north is up in SVG's y-down space.
  return [rho * Math.sin(theta), -(RHO0 - rho * Math.cos(theta))];
}

const WIDTH = 1000;
const PAD = 14;
/** Distance between dots, in viewBox units. */
export const DOT_STEP = 11;

const raw = OUTLINE.map(albers);
const minX = Math.min(...raw.map((p) => p[0]));
const maxX = Math.max(...raw.map((p) => p[0]));
const minY = Math.min(...raw.map((p) => p[1]));
const maxY = Math.max(...raw.map((p) => p[1]));
const SCALE = (WIDTH - PAD * 2) / (maxX - minX);
const HEIGHT = Math.ceil((maxY - minY) * SCALE + PAD * 2);

const round = (n: number) => Math.round(n * 10) / 10;

function project(point: LonLat): [number, number] {
  const [x, y] = albers(point);
  return [round((x - minX) * SCALE + PAD), round((y - minY) * SCALE + PAD)];
}

const land = OUTLINE.map(project);
const lake = LAKE_MICHIGAN.map(project);

/**
 * Scanline fill. Each row becomes one or more horizontal segments; drawn with
 * `stroke-dasharray="0 STEP"` and round caps, every segment renders as a row of
 * whole dots, so ~2,500 dots cost one small path instead of 2,500 nodes.
 */
function dotRows(): string {
  const rings = [land, lake];
  let d = "";
  let row = 0;
  for (let y = DOT_STEP / 2; y < HEIGHT; y += DOT_STEP, row++) {
    const xs: number[] = [];
    for (const ring of rings) {
      for (let i = 0; i < ring.length; i++) {
        const [x1, y1] = ring[i];
        const [x2, y2] = ring[(i + 1) % ring.length];
        if (y1 <= y === y2 <= y) continue;
        xs.push(x1 + ((y - y1) / (y2 - y1)) * (x2 - x1));
      }
    }
    xs.sort((a, b) => a - b);
    // Offset alternate rows for a halftone look.
    const offset = (row % 2) * (DOT_STEP / 2);
    for (let i = 0; i + 1 < xs.length; i += 2) {
      const start = Math.ceil((xs[i] - offset) / DOT_STEP) * DOT_STEP + offset;
      const end = Math.floor((xs[i + 1] - offset) / DOT_STEP) * DOT_STEP + offset;
      if (end < start) continue;
      d += `M${round(start)} ${round(y)}h${round(end - start + 0.05)}`;
    }
  }
  return d;
}

type LabelSide = "left" | "right" | "top" | "bottom";

const CITIES: Record<string, { at: LonLat; label: LabelSide }> = {
  Seattle: { at: [-122.33, 47.61], label: "right" },
  Fresno: { at: [-119.79, 36.74], label: "right" },
  "Los Angeles": { at: [-118.24, 34.05], label: "bottom" },
  Phoenix: { at: [-112.07, 33.45], label: "right" },
  "Salt Lake City": { at: [-111.89, 40.76], label: "left" },
  Denver: { at: [-104.99, 39.74], label: "bottom" },
  Dallas: { at: [-96.8, 32.78], label: "left" },
  Houston: { at: [-95.37, 29.76], label: "left" },
  "Kansas City": { at: [-94.58, 39.1], label: "bottom" },
  Minneapolis: { at: [-93.27, 44.98], label: "top" },
  Chicago: { at: [-87.63, 41.88], label: "left" },
  Memphis: { at: [-90.05, 35.15], label: "top" },
  Atlanta: { at: [-84.39, 33.75], label: "bottom" },
  Columbus: { at: [-82.99, 39.96], label: "bottom" },
  Charlotte: { at: [-80.84, 35.23], label: "right" },
  Newark: { at: [-74.17, 40.73], label: "left" },
  Miami: { at: [-80.19, 25.76], label: "left" },
};

/** Lanes drawn on the map. Illustrative only; labelled as such in the UI. */
const LANES: [from: keyof typeof CITIES, to: keyof typeof CITIES][] = [
  ["Dallas", "Atlanta"],
  ["Fresno", "Denver"],
  ["Chicago", "Columbus"],
  ["Seattle", "Salt Lake City"],
  ["Los Angeles", "Phoenix"],
  ["Houston", "Memphis"],
  ["Kansas City", "Minneapolis"],
  ["Newark", "Charlotte"],
  ["Atlanta", "Miami"],
  ["Denver", "Kansas City"],
];

function arc(from: [number, number], to: [number, number]): string {
  const [x1, y1] = from;
  const [x2, y2] = to;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const length = Math.hypot(dx, dy);
  // Perpendicular offset, always bowing north.
  let nx = -dy / length;
  let ny = dx / length;
  if (ny > 0) {
    nx = -nx;
    ny = -ny;
  }
  const bow = Math.min(60, length * 0.22);
  const cx = round((x1 + x2) / 2 + nx * bow);
  const cy = round((y1 + y2) / 2 + ny * bow);
  return `M${x1} ${y1}Q${cx} ${cy} ${x2} ${y2}`;
}

export type UsMap = {
  width: number;
  height: number;
  step: number;
  dots: string;
  cities: { name: string; x: number; y: number; label: LabelSide }[];
  lanes: { id: string; d: string }[];
  home: { x: number; y: number };
};

const [homeX, homeY] = project([-106.31, 42.85]); // Casper, WY: Rai Dispatch's mailing address

export const usMap: UsMap = {
  width: WIDTH,
  height: HEIGHT,
  step: DOT_STEP,
  dots: dotRows(),
  cities: Object.entries(CITIES).map(([name, city]) => {
    const [x, y] = project(city.at);
    return { name, x, y, label: city.label };
  }),
  lanes: LANES.map(([from, to]) => ({
    id: `${from}-${to}`.toLowerCase().replace(/\s+/g, "-"),
    d: arc(project(CITIES[from].at), project(CITIES[to].at)),
  })),
  home: { x: homeX, y: homeY },
};
