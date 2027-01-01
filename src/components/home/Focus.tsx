import { Check } from "lucide-react";
import EquipmentPhoto from "@/components/EquipmentPhoto";
import { equipment, focus } from "@/lib/home-content";
import { PhotoReveal, Reveal } from "./motion";
import { Arrow, Btn, SectionHead } from "./ui";

/**
 * The two equipment types the page leads with. Each card pairs a real photo
 * with the published fee and the checks the live equipment page describes.
 */
export function Focus() {
  return (
    <section
      id="focus"
      aria-labelledby="focus-title"
      className="rh-sheet bg-paper-2 py-20 text-ink sm:py-28"
    >
      <div className="rh-wrap">
        <SectionHead
          id="focus-title"
          tone="light"
          index="01"
          eyebrow="Box truck & dry van dispatch"
          title={["Built for", { accent: "box\u00a0trucks" }, "and", { accent: "dry\u00a0vans." }]}
          lead="Rai Dispatch specializes in box truck dispatch for owner operators and small fleets, and dispatches 53 foot dry vans on regional and OTR freight. Both come with a dedicated dispatcher, free setup and a published percentage fee."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-2 lg:gap-8">
          {focus.map((item, i) => {
            const truck = equipment.find((e) => e.slug === item.slug)!;
            return (
              <Reveal key={item.slug} delay={i * 0.12} y={36} className="h-full">
                <article className="flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-ink/[0.12] bg-white shadow-[0_34px_70px_-52px_rgba(10,11,14,0.55)]">
                  <div className="relative text-white">
                    {/* Dark until the photo wipes up over it, so the labels always have contrast */}
                    <PhotoReveal className="aspect-[16/10] bg-ink-3">
                      <EquipmentPhoto
                        slug={truck.slug}
                        sizes="(min-width: 1024px) 46vw, 100vw"
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                      <div
                        aria-hidden
                        className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-ink/25"
                      />
                    </PhotoReveal>
                    <div className="absolute left-5 top-5 rounded-[1.35rem] bg-ink/70 px-4 py-3 backdrop-blur-md sm:left-6 sm:top-6">
                      <p className="rh-eyebrow text-white/65">Dispatch fee</p>
                      <p className="mt-1 font-display text-3xl font-bold uppercase leading-none">
                        <span className="text-brand-bright">{truck.fee}%</span>{" "}
                        <span className="text-xl text-white/85">of gross</span>
                      </p>
                    </div>
                    <h3 className="rh-display absolute inset-x-5 bottom-5 text-[clamp(2rem,3.6vw,3rem)] sm:inset-x-7 sm:bottom-6">
                      {item.title}
                    </h3>
                  </div>

                  <div className="flex flex-1 flex-col p-6 sm:p-8">
                    <p className="rh-eyebrow text-brand">{item.kicker}</p>
                    <p className="mt-3 text-[1.0625rem] leading-relaxed text-ink/75">
                      {item.summary}
                    </p>
                    <ul className="mt-6 space-y-3">
                      {item.checks.map((check) => (
                        <li
                          key={check}
                          className="flex items-start gap-3 text-[0.9375rem] text-ink/85"
                        >
                          <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-brand text-white">
                            <Check aria-hidden className="size-3" strokeWidth={3} />
                          </span>
                          {check}
                        </li>
                      ))}
                    </ul>

                    <ul className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-ink/[0.12] pt-5 text-sm font-semibold leading-[calc(1.25/0.875)]">
                      <li className="rh-eyebrow text-ink/55">Guides</li>
                      {item.guides.map((guide) => (
                        <li key={guide.href}>
                          <a
                            href={guide.href}
                            className="underline decoration-ink/25 underline-offset-4 transition-colors duration-200 rh-hover:text-brand rh-hover:decoration-brand"
                          >
                            {guide.label}
                          </a>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto pt-8">
                      <Btn href={`/equipment/${truck.slug}`} variant="dark">
                        {truck.short} dispatch details
                        <Arrow />
                      </Btn>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
          <p className="max-w-2xl text-sm leading-relaxed text-ink/65">
            Freight availability varies, so no route, lane or load count is guaranteed. You approve
            every load before it is booked.
          </p>
          <a
            href="#equipment"
            className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold transition-colors duration-200 rh-hover:text-brand"
          >
            Running something else? See all {equipment.length} equipment types
            <Arrow />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
