import { Mail, MapPin, MessageCircle, MessageSquare, Phone } from "lucide-react";
import { contact, equipment, footerColumns, socials } from "@/lib/home-content";
import { Reveal, Stagger, StaggerItem } from "./motion";
import { LiveDot } from "./ui";
import { Wordmark } from "./Wordmark";

const linkClass =
  "inline-block min-h-0 text-[0.9375rem] text-white/70 underline-offset-4 transition-[color,transform] duration-300 ease-out rh-hover:translate-x-1 rh-hover:text-white rh-hover:underline";

/** The homepage's own footer. Every other page uses src/components/Footer.tsx. */
export function HomeFooter() {
  return (
    <footer role="contentinfo" className="overflow-hidden bg-ink pb-24 pt-16 text-white sm:pt-20 lg:pb-0">
      <div className="rh-wrap">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,2fr)] lg:gap-16">
          <Reveal>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/rai-dispatch-logo-dark.svg"
              alt="Rai Dispatch"
              width={1330}
              height={200}
              className="h-9 w-auto"
            />
            <p className="mt-6 max-w-sm text-[0.9375rem] leading-relaxed text-white/70">
              Professional truck dispatch services for owner operators and small fleets. A
              dedicated dispatcher for your truck, with load search, rate negotiation and
              paperwork support across the lower 48.
            </p>

            <ul className="mt-7 space-y-3">
              <li>
                <a href={contact.phoneHref} className="flex min-h-0 items-center gap-3 font-display text-3xl font-bold tracking-wide transition-colors rh-hover:text-brand-bright">
                  <Phone aria-hidden className="size-5 text-brand-bright" />
                  {contact.phoneDisplay}
                </a>
              </li>
              <li className="flex flex-wrap gap-x-6 gap-y-2 pt-1">
                <a href={contact.smsHref} className={linkClass}>
                  <MessageSquare aria-hidden className="size-4" />
                  Text us
                </a>
                <a href={contact.whatsappHref} className={linkClass}>
                  <MessageCircle aria-hidden className="size-4" />
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={contact.emailHref} className={linkClass}>
                  <Mail aria-hidden className="size-4" />
                  {contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2 text-[0.9375rem] text-white/70">
                <MapPin aria-hidden className="mt-0.5 size-4 shrink-0" />
                <span>
                  {contact.address}
                  <span className="mt-1 block text-xs text-white/55">
                    Mailing address only. Dispatch support is provided remotely.
                  </span>
                </span>
              </li>
            </ul>

            <div className="mt-7 rounded-[1.35rem] border border-white/10 bg-white/[0.04] p-5 text-sm leading-relaxed text-white/70">
              <p className="flex items-center gap-2.5 font-semibold text-white">
                <LiveDot />
                {contact.support}.
              </p>
              <p className="mt-1 pl-[1.125rem]">Use your agreed dispatch contact.</p>
              <p className="mt-3 border-t border-white/10 pt-3">
                <span className="text-white">New carrier setup desk</span>
                <br />
                {contact.setupHours}
              </p>
            </div>
          </Reveal>

          <Stagger>
            <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3">
            <StaggerItem>
              <h3 className="rh-eyebrow text-white/50">{footerColumns[0].title}</h3>
              <ul className="mt-5 space-y-3">
                {footerColumns[0].links.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className={linkClass}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </StaggerItem>
            <StaggerItem className="row-span-2 sm:row-span-1">
              <h3 className="rh-eyebrow text-white/50">Equipment</h3>
              <ul className="mt-5 space-y-3">
                {equipment.map((item) => (
                  <li key={item.slug}>
                    <a href={`/equipment/${item.slug}`} className={linkClass}>
                      {item.name}
                    </a>
                  </li>
                ))}
                <li>
                  <a href="/equipment" className={linkClass}>
                    All Equipment Types
                  </a>
                </li>
              </ul>
            </StaggerItem>
            <StaggerItem>
              <h3 className="rh-eyebrow text-white/50">{footerColumns[1].title}</h3>
              <ul className="mt-5 space-y-3">
                {footerColumns[1].links.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className={linkClass}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>

              <h3 className="rh-eyebrow mt-10 text-white/50">Follow Rai Dispatch</h3>
              <ul className="mt-5 space-y-3">
                {socials.map((social) => (
                  <li key={social.href}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="me noopener noreferrer"
                      className={linkClass}
                    >
                      {social.label} · {social.handle}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </StaggerItem>
            </nav>
          </Stagger>
        </div>

        <div className="mt-14 border-t border-white/10 pt-8 text-xs leading-relaxed text-white/55">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <p>
              © {new Date().getFullYear()} Rai Dispatch. All rights reserved. Rai Dispatch is a dispatch services company
              operating under Rai Technologies LLC.
            </p>
            <ul className="flex shrink-0 flex-wrap gap-x-6 gap-y-2">
              {[
                ["Editorial Standards", "/editorial-standards"],
                ["Privacy Policy", "/privacy"],
                ["Terms of Service", "/terms"],
              ].map(([label, path]) => (
                <li key={path}>
                  <a href={path} className="inline min-h-0 underline-offset-4 transition-colors rh-hover:text-white rh-hover:underline">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-5 max-w-4xl">
            Disclaimer: Rai Dispatch provides dispatch services. We are not a motor carrier or
            freight broker. Carriers remain responsible for compliance and maintaining operating
            authority.
          </p>
        </div>
      </div>
      <Wordmark />
    </footer>
  );
}
