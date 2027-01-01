import { whatWeAre, whatWeAreNot } from "@/lib/home-content";
import { DrawCheck, DrawCross, Reveal, Stagger, StaggerItem } from "./motion";
import { SectionHead } from "./ui";

/** "Label: detail" lines read better with the label set apart. */
function Line({ text }: { text: string }) {
  const [label, ...rest] = text.split(": ");
  if (rest.length === 0) return <>{text}</>;
  return (
    <>
      <strong className="font-semibold">{label}.</strong>{" "}
      <span className="opacity-75">
        {rest.join(": ").replace(/^./, (c) => c.toUpperCase())}
      </span>
    </>
  );
}

export function StraightTalk() {
  return (
    <section aria-labelledby="straight-title" className="rh-sheet overflow-hidden bg-paper py-20 text-ink sm:py-28">
      <div className="rh-wrap">
        <SectionHead
          id="straight-title"
          tone="light"
          index="06"
          eyebrow="Straight talk"
          title={["What Rai Dispatch is", { accent: "and what it isn't." }]}
          lead="Know who handles each part of the load and what remains your responsibility as the motor carrier."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          <Reveal
            x={-44}
            y={0}
            className="rh-grain relative overflow-hidden rounded-[1.65rem] bg-ink p-7 text-white sm:p-10"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -left-24 -top-24 size-72 rounded-full bg-go/20 blur-[90px]"
            />
            <h3 className="relative flex items-center gap-4 font-display text-4xl font-bold uppercase leading-none">
              <span className="inline-flex size-11 items-center justify-center rounded-full bg-go text-ink">
                <DrawCheck className="size-6" delay={0.35} />
              </span>
              What we are
            </h3>
            <Stagger as="ul" className="relative mt-8">
              {whatWeAre.map((item, i) => (
                <StaggerItem
                  as="li"
                  key={item}
                  className="flex gap-4 border-t border-white/[0.12] py-4 text-[1.0625rem] leading-snug"
                >
                  <DrawCheck
                    className="mt-0.5 size-5 shrink-0 text-go"
                    strokeWidth={2.5}
                    delay={0.35 + i * 0.12}
                  />
                  <span>
                    <Line text={item} />
                  </span>
                </StaggerItem>
              ))}
            </Stagger>
          </Reveal>

          <Reveal
            x={44}
            y={0}
            delay={0.1}
            className="rounded-[1.65rem] border border-ink/15 bg-white p-7 sm:p-10"
          >
            <h3 className="flex items-center gap-4 font-display text-4xl font-bold uppercase leading-none">
              <span className="inline-flex size-11 items-center justify-center rounded-full bg-brand text-white">
                <DrawCross className="size-6" delay={0.45} />
              </span>
              What we&apos;re not
            </h3>
            <Stagger as="ul" className="mt-8">
              {whatWeAreNot.map((item, i) => (
                <StaggerItem
                  as="li"
                  key={item}
                  className="flex gap-4 border-t border-ink/[0.12] py-4 text-[1.0625rem] leading-snug"
                >
                  <DrawCross
                    className="mt-0.5 size-5 shrink-0 text-brand"
                    strokeWidth={2.5}
                    delay={0.45 + i * 0.12}
                  />
                  <span>
                    <Line text={item} />
                  </span>
                </StaggerItem>
              ))}
            </Stagger>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
