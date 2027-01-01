import { carrierTypes } from "@/lib/home-content";
import { usMap } from "@/lib/home-us-map";
import { CoverageMap } from "./CoverageMap";
import { Reveal, Stagger, StaggerItem } from "./motion";
import { Arrow, Btn, SectionHead } from "./ui";

export function Coverage() {
  return (
    <section
      id="coverage"
      aria-labelledby="coverage-title"
      className="rh-sheet overflow-hidden bg-paper py-20 text-ink sm:py-28"
    >
      <div className="rh-wrap">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-10">
          <div>
            <SectionHead
              id="coverage-title"
              tone="light"
              index="04"
              eyebrow="Nationwide freight dispatch"
              title={["Your lanes. Your schedule.", { accent: "All 48 contiguous states." }]}
              lead="From regional runs to coast to coast trucking, we build a load search around your home base, equipment, and time at home. We help compare reload options, empty miles, delivery appointments, and total trip costs before you commit."
            />
            <Reveal delay={0.3} y={16}>
              <Btn href={"/service-areas"} variant="dark" className="mt-8">
                Explore nationwide dispatch coverage
                <Arrow />
              </Btn>
            </Reveal>
          </div>

          <Reveal delay={0.1} y={0} scale={0.96}>
            <figure>
              <CoverageMap map={usMap} />
              <figcaption className="rh-eyebrow mt-5 flex items-center gap-3 text-ink/60">
                <span aria-hidden className="h-0.5 w-8 rounded-full bg-brand" />
                Example lanes for illustration. Not live freight.
              </figcaption>
            </figure>
          </Reveal>
        </div>

        <Stagger
          as="ul"
          className="mt-16 grid gap-px overflow-hidden rounded-[1.65rem] border border-ink/15 bg-ink/15 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4"
        >
          {carrierTypes.map((type) => (
            <StaggerItem as="li" key={type.title} className="bg-paper">
              {/* The heading holds the link; `rh-card-link` stretches it over the card. */}
              <div
                data-spot
                style={{ "--spot": "rgb(200 32 42 / 0.1)" } as React.CSSProperties}
                className="rh-card group relative flex h-full flex-col p-7 transition-colors duration-300 rh-hover:bg-white has-[:focus-visible]:bg-white"
              >
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-brand transition-transform duration-500 ease-out rh-group-hover:scale-x-100 group-has-[:focus-visible]:scale-x-100"
                />
                <h3 className="font-display text-2xl font-bold uppercase leading-none">
                  <a href={type.href} className="rh-card-link">
                    {type.title}
                  </a>
                </h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink/70">
                  {type.description}
                </p>
                <span
                  aria-hidden
                  className="mt-auto flex items-center gap-2 pt-6 text-sm font-semibold text-brand"
                >
                  Review service fit
                  <Arrow />
                </span>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
