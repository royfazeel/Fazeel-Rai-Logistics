import { ArrowUpRight } from "lucide-react";
import { resources, tools } from "@/lib/home-content";
import { Reveal, Stagger, StaggerItem } from "./motion";
import { SectionHead } from "./ui";

export function Resources() {
  return (
    <section id="resources" aria-labelledby="resources-title" className="rh-sheet bg-paper py-20 text-ink sm:py-28">
      <div className="rh-wrap">
        <SectionHead
          id="resources-title"
          tone="light"
          index="09"
          eyebrow="Carrier resources"
          title={["Box truck and dry van guides", { accent: "for your next load." }]}
          lead="Find and screen loads, judge a rate per mile on the whole trip, and compare fees. Checklists and planning tools help you evaluate a load beyond its headline rate."
        />

        <Stagger as="ul" className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {resources.map((item) => (
            <StaggerItem as="li" key={item.href}>
              {/* The heading holds the link; `rh-card-link` stretches it over the card. */}
              <div
                data-spot
                style={{ "--spot": "rgb(200 32 42 / 0.1)" } as React.CSSProperties}
                className="rh-card group relative flex h-full flex-col overflow-hidden rounded-[1.65rem] border border-ink/15 bg-white p-6 transition-[transform,box-shadow,border-color] duration-500 ease-out rh-hover:-translate-y-2 rh-hover:border-ink/30 rh-hover:shadow-[0_34px_60px_-30px_rgba(10,11,14,0.5)] sm:min-h-[18rem] sm:p-7"
              >
                <span
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-brand transition-transform duration-500 ease-out rh-group-hover:scale-x-100 group-has-[:focus-visible]:scale-x-100"
                />
                <div className="flex items-center justify-between">
                  <span className="rh-eyebrow rounded-full bg-brand/10 px-3 py-1.5 text-brand">
                    {item.tag}
                  </span>
                  <span className="inline-flex size-10 items-center justify-center rounded-full border border-ink/15 transition-colors duration-300 rh-group-hover:border-brand rh-group-hover:bg-brand rh-group-hover:text-white">
                    <ArrowUpRight
                      aria-hidden
                      className="size-[1.15rem] transition-transform duration-300 rh-group-hover:rotate-45"
                    />
                  </span>
                </div>
                <h3 className="mt-auto pt-7 font-display sm:pt-10 text-[1.75rem] font-bold uppercase leading-[0.95]">
                  <a href={item.href} className="rh-card-link">
                    {item.title}
                  </a>
                </h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink/70">
                  {item.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal className="mt-8 flex flex-wrap items-center gap-2.5">
          <span className="rh-eyebrow mr-2 text-ink/60">More</span>
          {tools.map((tool) => (
            <a
              key={tool.href}
              href={tool.href}
              className="inline-flex h-11 items-center rounded-full border border-ink/20 px-5 text-sm font-semibold transition-[background-color,border-color,color,transform] duration-300 ease-out rh-hover:-translate-y-0.5 rh-hover:border-ink rh-hover:bg-ink rh-hover:text-white"
            >
              {tool.label}
            </a>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
