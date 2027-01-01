import {
  CalendarClock,
  FileText,
  Handshake,
  MessagesSquare,
  PackageCheck,
  Phone,
  Route,
  type LucideIcon,
} from "lucide-react";
import { contact, promises, services, type ServiceIcon } from "@/lib/home-content";
import { DrawIcon, Reveal, SplitText, Stagger, StaggerItem } from "./motion";
import { Arrow, Btn, Eyebrow, SectionHead } from "./ui";

const icons: Record<ServiceIcon, LucideIcon> = {
  rate: Handshake,
  booking: PackageCheck,
  broker: MessagesSquare,
  route: Route,
  paperwork: FileText,
  schedule: CalendarClock,
};

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="rh-sheet bg-paper text-ink">
      {/* Onboarding promise */}
      <div className="rh-wrap pt-20 sm:pt-28">
        <div className="grid grid-cols-1 gap-10 border-b border-ink/15 pb-16 sm:pb-20 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div>
            <Eyebrow tone="light">Free &amp; easy onboarding</Eyebrow>
            <h2 className="rh-display mt-5 text-[clamp(2.25rem,4.6vw,3.75rem)]">
              <SplitText
                text={["Start with a conversation.", { accent: "No setup fees." }]}
                accentClassName="text-brand"
              />
            </h2>
            <Reveal delay={0.25} y={16}>
              <p className="mt-5 text-[1.0625rem] text-ink/70">
                We earn your business one load at a time.
              </p>
            </Reveal>
          </div>

          <Stagger as="ul" className="grid gap-x-10 sm:grid-cols-2">
            {promises.map((item, i) => (
              <StaggerItem
                as="li"
                key={item.title}
                className={`group flex gap-4 border-ink/15 py-5 ${i < 2 ? "sm:border-b" : ""} ${
                  i < promises.length - 1 ? "max-sm:border-b" : ""
                }`}
              >
                <span className="rh-eyebrow mt-1.5 text-brand transition-transform duration-300 ease-out rh-group-hover:-translate-y-0.5">
                  0{i + 1}
                </span>
                <div className="transition-transform duration-300 ease-out rh-group-hover:translate-x-1">
                  <h3 className="font-display text-2xl font-bold uppercase leading-none">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink/70">{item.detail}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>

      {/* Services */}
      <div className="rh-wrap pb-20 pt-16 sm:pb-28 sm:pt-20">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHead
            id="services-title"
            tone="light"
            index="02"
            eyebrow="Discover our services"
            title="Truck dispatch services, from load search to delivery."
            lead="Load booking, freight rate negotiation, broker communication, route planning, and paperwork support for your trucking business. Choose a service to see what is included."
          />
          <Reveal delay={0.1} className="flex shrink-0 flex-wrap gap-3">
            <Btn href={contact.phoneHref} location="home_services_cta">
              <Phone aria-hidden />
              Call to get started
            </Btn>
            <Btn href={"/services"} variant="outline">
              See all services
              <Arrow />
            </Btn>
          </Reveal>
        </div>

        {/* One ruled board rather than six floating cards */}
        <Stagger
          as="ul"
          className="mt-12 grid gap-px overflow-hidden rounded-[1.65rem] border border-ink/15 bg-ink/15 sm:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((service, i) => {
            const Icon = icons[service.icon];
            return (
              <StaggerItem as="li" key={service.slug} className="bg-paper">
                {/* The heading holds the link, so the link text is the service
                    name. `rh-card-link` stretches it over the whole card. */}
                <div
                  data-spot
                  className="rh-card group relative flex h-full flex-col overflow-hidden p-6 transition-colors duration-300 ease-out rh-hover:bg-ink has-[:focus-visible]:bg-ink sm:min-h-[17rem] sm:p-8"
                >
                  {/* Red rule that runs along the bottom on hover */}
                  <span
                    aria-hidden
                    className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-brand transition-transform duration-500 ease-out rh-group-hover:scale-x-100 group-has-[:focus-visible]:scale-x-100"
                  />
                  <div className="flex items-start justify-between">
                    <span className="inline-flex size-12 items-center justify-center rounded-[1.05rem] bg-brand/10 text-brand transition-colors duration-500 ease-out rh-group-hover:bg-brand rh-group-hover:text-white group-has-[:focus-visible]:bg-brand group-has-[:focus-visible]:text-white">
                      <DrawIcon delay={0.25 + i * 0.08}>
                        <Icon aria-hidden className="size-[1.35rem]" strokeWidth={1.75} />
                      </DrawIcon>
                    </span>
                    <span className="rh-eyebrow text-ink/40 transition-[color,transform] duration-300 rh-group-hover:-translate-x-1 rh-group-hover:text-white/50 group-has-[:focus-visible]:text-white/50">
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-[1.75rem] sm:mt-8 font-bold uppercase leading-none transition-colors duration-300 rh-group-hover:text-white group-has-[:focus-visible]:text-white">
                    <a href={`/services/${service.slug}`} className="rh-card-link">
                      {service.title}
                    </a>
                  </h3>
                  <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink/70 transition-colors duration-300 rh-group-hover:text-white/75 group-has-[:focus-visible]:text-white/75">
                    {service.description}
                  </p>
                  <span
                    aria-hidden
                    className="mt-auto flex items-center gap-2 pt-5 text-sm font-semibold text-brand sm:pt-7 transition-colors duration-300 rh-group-hover:text-brand-bright group-has-[:focus-visible]:text-brand-bright"
                  >
                    {service.cta}
                    <Arrow />
                  </span>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
