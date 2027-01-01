import { marquee } from "@/lib/home-content";

const COPIES = [0, 1, 2, 3];

/**
 * One quiet line of the things you can count on, drifting slowly under the
 * key numbers. The edges fade out, and it pauses while the mouse is over it.
 */
export function Marquee() {
  return (
    <section aria-label="What you can count on" className="border-b border-white/10 bg-ink-2">
      {/* Screen readers get the list once; the moving copy is decorative */}
      <ul className="sr-only">
        {marquee.map((label) => (
          <li key={label}>{label}</li>
        ))}
      </ul>

      <div
        aria-hidden
        className="group overflow-hidden whitespace-nowrap py-5 [mask-image:linear-gradient(90deg,transparent,black_14%,black_86%,transparent)] sm:py-6"
      >
        <div className="flex w-max animate-rh-marquee rh-group-hover:[animation-play-state:paused]">
          {COPIES.map((copy) => (
            <div key={copy} className="flex shrink-0 items-center gap-9 pr-9 sm:gap-12 sm:pr-12">
              {marquee.map((label) => (
                <span
                  key={label}
                  className="flex items-center gap-9 font-display text-base font-semibold uppercase tracking-[0.1em] text-white/70 sm:gap-12 sm:text-lg"
                >
                  {label}
                  {/* The slash from the Rai logo, used as a separator */}
                  <span className="h-4 w-[3px] shrink-0 -skew-x-[22deg] bg-brand" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
