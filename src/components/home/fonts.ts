import { Barlow_Condensed, JetBrains_Mono } from "next/font/google";

/*
 * Two faces the homepage uses on top of the site's Barlow Condensed and Inter
 * (loaded in src/app/layout.tsx). They are declared here so only the homepage
 * and its header ask for them.
 */

/** Small labels, figures and the fee calculator's numbers. */
export const dataFont = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-data",
  display: "swap",
});

/** The heaviest cut, for the large wordmark at the foot of the page only. */
export const heavyDisplayFont = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["800"],
  variable: "--font-display-heavy",
  display: "swap",
  preload: false,
});
