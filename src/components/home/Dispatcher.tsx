import {
  BadgePercent,
  Eye,
  Map,
  MessageSquare,
  Phone,
  ThumbsUp,
  UserRound,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { advantages, approvePoints, contact } from "@/lib/home-content";
import { DrawCheck, DrawIcon, Reveal, SplitText, Stagger, StaggerItem } from "./motion";
import { Arrow, Btn, Eyebrow, LiveDot, SectionHead } from "./ui";

const advantageIcons: LucideIcon[] = [BadgePercent, UserRound, Map, Zap, Eye, ThumbsUp];

export function Dispatcher() {
  return (
    <section aria-labelledby="dispatcher-title" className="rh-sheet overflow-hidden bg-paper-2 py-20 text-ink sm:py-28">
      <div className="rh-wrap">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] lg:gap-20">
          {/* Contact card */}
          <Reveal x={-40} y={0}>
            <div className="rh-grain relative overflow-hidden rounded-[1.75rem] bg-ink p-8 text-white shadow-[0_40px_80px_-40px_rgba(10,11,14,0.7)] sm:p-10">
              <div
                aria-hidden
                className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-brand/35 blur-[90px]"
              />
              <div className="relative">
                <div className="flex items-center gap-4">
                  <span className="relative inline-flex size-16 items-center justify-center rounded-full bg-brand font-display text-2xl font-bold">
                    RD
                    <span className="absolute -bottom-0.5 -right-0.5 inline-flex size-5 items-center justify-center rounded-full bg-ink">
                      <LiveDot />
                    </span>
                  </span>
                  <div>
                    <p className="rh-eyebrow text-white/60">Talk to our dispatch team</p>
                    <p className="mt-1.5 font-display text-[1.75rem] font-bold uppercase leading-none">
                      Your Dispatch Manager
                    </p>
                  </div>
                </div>
                <p className="mt-6 border-t border-white/[0.12] pt-5 text-sm text-white/70">
                  Carrier Relations · Rai Dispatch
                </p>
                <p className="mt-2 font-display text-4xl font-bold leading-none tracking-wide tabular-nums">
                  {contact.phoneDisplay}
                </p>
                <div className="mt-7 grid grid-cols-2 gap-3">
                  <Btn href={contact.phoneHref} size="lg" location="home_dispatcher_card">
                    <Phone aria-hidden />
                    Call
                  </Btn>
                  <Btn href={contact.smsHref} variant="glass" size="lg" location="home_dispatcher_card">
                    <MessageSquare aria-hidden />
                    Text
                  </Btn>
                </div>
                <p className="mt-5 text-xs leading-relaxed text-white/55">
                  New carrier setup desk: {contact.setupHours}.
                </p>
              </div>
            </div>
          </Reveal>

          <div>
            <SectionHead
              id="dispatcher-title"
              tone="light"
              index="08"
              eyebrow="Your dispatch contact"
              title={["One point of contact.", { accent: "A plan for your truck." }]}
              lead="Work with a dedicated dispatcher who understands your equipment, preferred lanes and schedule. We help search freight, discuss rates, organize load details and coordinate broker communication. Active carriers receive 24/7 live dispatch support through their agreed contact and escalation process. You approve each load."
            />
            <Stagger as="ul" className="mt-8 grid gap-x-8 gap-y-3.5 sm:grid-cols-2">
              {approvePoints.map((point, i) => (
                <StaggerItem
                  as="li"
                  key={point}
                  className="flex items-start gap-3 text-[0.9375rem] leading-snug"
                >
                  <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-ink text-white">
                    <DrawCheck className="size-3.5" delay={0.3 + i * 0.08} />
                  </span>
                  {point}
                </StaggerItem>
              ))}
            </Stagger>
            <Reveal delay={0.2} y={16}>
              <Btn
                href={"/services/dedicated-dispatcher"}
                variant="outline"
                className="mt-8"
              >
                How your dedicated dispatcher works
                <Arrow />
              </Btn>
            </Reveal>
          </div>
        </div>

        {/* The Rai advantage */}
        <div className="mt-20 border-t border-ink/15 pt-16 sm:mt-28 sm:pt-20">
          <Eyebrow tone="light">The Rai advantage</Eyebrow>
          <h2 className="rh-display mt-5 max-w-3xl text-[clamp(2.5rem,5.4vw,4.5rem)]">
            <SplitText
              text={["Built by people who", { accent: "answer their phone." }]}
              accentClassName="text-brand"
            />
          </h2>

          <Stagger as="ul" className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {advantages.map((item, i) => {
              const Icon = advantageIcons[i];
              return (
                <StaggerItem as="li" key={item.title} className="group flex gap-5">
                  <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-[1.05rem] bg-ink text-white transition-colors duration-500 ease-out rh-group-hover:bg-brand">
                    <DrawIcon delay={0.25 + i * 0.08}>
                      <Icon aria-hidden className="size-[1.35rem]" strokeWidth={1.75} />
                    </DrawIcon>
                  </span>
                  <div>
                    <h3 className="font-display text-2xl font-bold uppercase leading-none">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-ink/70">
                      {item.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
