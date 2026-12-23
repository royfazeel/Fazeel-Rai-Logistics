import { MessageSquare, Phone } from "lucide-react";
import EquipmentPhoto from "@/components/EquipmentPhoto";
import { contact, equipment } from "@/lib/home-content";
import { PhotoReveal, Reveal, SplitText } from "./motion";
import { Arrow, Btn, LiveDot, QuoteBtn } from "./ui";

/** The closing photo is the site's own dry van picture, with its own description. */
const photo = equipment.find((item) => item.slug === "dry-van") ?? equipment[0];

export function FinalCta() {
  return (
    <section
      aria-labelledby="cta-title"
      className="rh-grain rh-sheet relative isolate overflow-hidden bg-ink py-20 text-white sm:py-28 lg:py-32"
    >
      {/* One soft light behind the photo. It does not move. */}
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 right-[-10%] -z-10 size-[26rem] rounded-full bg-brand/15 blur-[120px] lg:size-[44rem] lg:bg-brand/20 lg:blur-[160px]"
      />

      <div className="rh-wrap grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-16">
        <div>
          <Reveal>
            <p className="rh-eyebrow inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-white/85">
              <LiveDot />
              {contact.support}
            </p>
          </Reveal>

          <h2
            id="cta-title"
            className="rh-display mt-8 text-[clamp(3.25rem,10.5vw,5.25rem)] leading-[0.88] xl:text-[6.75rem]"
          >
            <SplitText text="Don't run empty." className="block" stagger={0.07} />{" "}
            <SplitText
              text={[{ accent: "Run with Rai." }]}
              className="block"
              delay={0.2}
              stagger={0.07}
            />
          </h2>

          <Reveal delay={0.1}>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/75">
              Tell us about your box truck or dry van, your lanes, and schedule. We will walk
              through your dedicated dispatcher, documents, and the published fee for your
              equipment.
            </p>
          </Reveal>

          <Reveal delay={0.15} className="mt-9 flex flex-wrap items-center gap-3">
            <Btn href={contact.phoneHref} size="lg" location="home_final_cta">
              <Phone aria-hidden />
              {contact.phoneDisplay}
            </Btn>
            <Btn href={contact.smsHref} variant="glass" size="lg" location="home_final_cta">
              <MessageSquare aria-hidden />
              Text us
            </Btn>
            <QuoteBtn variant="light" size="lg" location="home_final_cta">
              Get a quote
              <Arrow />
            </QuoteBtn>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="rh-eyebrow mt-10 border-t border-white/[0.12] pt-6 leading-relaxed text-white/70">
              No forced dispatch · No setup fees · Free consultation
            </p>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/55">
              New carrier setup desk: {contact.setupHours}. Active carriers use their agreed dispatch
              contact.
            </p>
          </Reveal>
        </div>

        {/* A real truck to close on, uncovered as you arrive */}
        <PhotoReveal className="aspect-[4/3] rounded-[1.75rem] shadow-[0_50px_100px_-50px_rgba(0,0,0,0.95)] lg:aspect-[5/6] xl:aspect-[4/5]">
          <EquipmentPhoto
            slug={photo.slug}
            sizes="(min-width: 1024px) 44vw, 100vw"
            // Anchored left so the cab stays whole however the frame is cropped
            className="absolute inset-0 h-full w-full object-cover object-left"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/10"
          />
        </PhotoReveal>
      </div>
    </section>
  );
}
