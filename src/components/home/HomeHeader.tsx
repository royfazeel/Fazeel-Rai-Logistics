"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { MessageSquare, Phone } from "lucide-react";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { contact, nav } from "@/lib/home-content";
import { cn } from "./cn";
import { dataFont } from "./fonts";
import { EASE } from "./motion";
import { trackContact } from "./tracking";
import { LiveDot } from "./ui";

const SPY_IDS = nav.map((item) => item.href.slice(1));

type Pill = { left: number; width: number };

/**
 * Each menu link points at the full page on its subject, but an ordinary click
 * jumps to that section of the homepage, exactly as a "#section" link would.
 * A click with a modifier key or another mouse button is left alone, so "open
 * in new tab" opens the full page. If the section is missing, the link is
 * followed as written.
 */
function jumpToSection(event: MouseEvent<HTMLAnchorElement>, id: string) {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const section = document.getElementById(id);
  if (!section) return;
  event.preventDefault();
  // Setting the hash scrolls, adds a history entry and moves the reading position,
  // the same as following a fragment link. It does nothing when the hash is already
  // this section, so scroll back to it directly in that case.
  if (window.location.hash === `#${id}`) section.scrollIntoView();
  else window.location.hash = id;
}

/**
 * The homepage's own header: links jump to sections of the page and the one
 * you are reading is highlighted. Loaded by src/components/Header.tsx on "/" only.
 */
export default function HomeHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [pill, setPill] = useState<Pill | null>(null);
  const list = useRef<HTMLUListElement>(null);
  const current = useRef<string | null>(null);
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.4 });

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 32));

  // Scroll spy: the section crossing the middle of the screen lights up its nav link.
  useEffect(() => {
    const measure = (id: string | null): Pill | null => {
      if (!id) return null;
      const link = list.current?.querySelector<HTMLElement>(`a[data-section="${id}"]`);
      const item = link?.parentElement;
      // offsetParent is null while the link (or the whole nav) is hidden
      if (!link || !item || link.offsetParent === null) return null;
      return { left: item.offsetLeft, width: item.offsetWidth };
    };

    const show = (id: string | null) => {
      const next = measure(id);
      current.current = id;
      if (next) setPill(next);
      setActive(next ? id : null);
    };

    const visible = new Set<string>();
    const sections = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        show(SPY_IDS.find((id) => visible.has(id)) ?? null);
      },
      { rootMargin: "-45% 0px -54% 0px" },
    );
    for (const id of SPY_IDS) {
      const section = document.getElementById(id);
      if (section) sections.observe(section);
    }

    const resize = new ResizeObserver(() => show(current.current));
    if (list.current) resize.observe(list.current);

    return () => {
      sections.disconnect();
      resize.disconnect();
    };
  }, []);

  // Lock the page behind the mobile menu and let Escape close it.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header className={cn("rh-scope fixed inset-x-0 top-0 z-50 text-paper", dataFont.variable)}>
      {/* Reading progress */}
      <motion.div
        aria-hidden
        className="absolute inset-x-0 top-0 z-10 h-0.5 origin-left bg-gradient-to-r from-brand via-brand to-brand-bright"
        style={{ scaleX: progress }}
      />

      {/* Utility row: folds away once you start scrolling */}
      <div
        className={cn(
          "hidden overflow-hidden transition-[height,opacity] duration-500 ease-out lg:block",
          // No border once collapsed, or it leaves a 1px see-through row above the bar
          scrolled ? "h-0 opacity-0" : "h-10 border-b border-white/10 opacity-100",
        )}
      >
        <div className="rh-wrap flex h-10 items-center justify-between text-[0.8125rem] text-white/75">
          <p className="flex items-center gap-2.5">
            <LiveDot />
            {contact.support}
          </p>
          <p className="flex items-center gap-5">
            <span>New carrier setup desk: {contact.setupHours}</span>
            <a
              href={contact.emailHref}
              onClick={() => trackContact(contact.emailHref, "header_desktop")}
              className="text-white/75 underline-offset-4 transition-colors rh-hover:text-white rh-hover:underline"
            >
              {contact.email}
            </a>
          </p>
        </div>
      </div>

      <div
        className={cn(
          "border-b transition-[background-color,border-color] duration-500",
          solid ? "border-white/10 bg-ink/85 backdrop-blur-xl" : "border-transparent bg-transparent",
        )}
      >
        <div
          className={cn(
            "rh-wrap flex items-center justify-between gap-6 transition-[height] duration-500 ease-out",
            scrolled ? "h-16" : "h-[4.5rem]",
          )}
        >
          <a
            href="#top"
            className="shrink-0 transition-opacity duration-300 rh-hover:opacity-80"
            onClick={() => setOpen(false)}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/rai-dispatch-logo-dark.svg"
              alt="Rai Dispatch: Truck Dispatch Services"
              width={1330}
              height={200}
              className="h-7 w-auto sm:h-8"
            />
          </a>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul ref={list} className="relative flex items-center">
              {/* One pill that slides to whichever section you are reading */}
              <motion.li
                aria-hidden
                role="presentation"
                className="pointer-events-none absolute left-0 top-1/2 h-9 rounded-full [translate:0_-50%] bg-white/[0.11] ring-1 ring-inset ring-white/10"
                initial={false}
                animate={{ x: pill?.left ?? 0, width: pill?.width ?? 0, opacity: active ? 1 : 0 }}
                transition={{ type: "spring", stiffness: 380, damping: 34, mass: 0.7 }}
              />
              {nav.map((item) => {
                const id = item.href.slice(1);
                const isActive = active === id;
                return (
                  <li
                    key={item.href}
                    className={item.label === "Resources" ? "hidden xl:block" : undefined}
                  >
                    <a
                      href={item.page}
                      data-section={id}
                      onClick={(event) => jumpToSection(event, id)}
                      aria-current={isActive ? "location" : undefined}
                      className={cn(
                        "relative block whitespace-nowrap px-3 py-2 text-sm font-medium leading-[calc(1.25/0.875)] transition-colors duration-300 rh-hover:text-white xl:px-4 xl:text-[0.9375rem]",
                        isActive ? "text-white" : "text-white/70",
                      )}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={contact.phoneHref}
              onClick={() => trackContact(contact.phoneHref, "header_desktop")}
              className="hidden h-11 items-center gap-2.5 whitespace-nowrap rounded-full bg-brand px-5 text-[0.9375rem] font-semibold text-white shadow-[0_12px_30px_-14px_rgba(200,32,42,0.9)] transition-colors duration-300 rh-hover:bg-brand-deep sm:inline-flex"
            >
              <Phone aria-hidden className="size-4 shrink-0" />
              <span className="lg:max-xl:hidden">{contact.phoneDisplay}</span>
              <span className="hidden lg:max-xl:inline">Call now</span>
            </a>
            <a
              href={contact.phoneHref}
              aria-label={`Call ${contact.phoneDisplay}`}
              onClick={() => trackContact(contact.phoneHref, "header_mobile_icon")}
              className="inline-flex size-11 items-center justify-center rounded-full bg-brand text-white sm:hidden"
            >
              <Phone aria-hidden className="size-[1.15rem]" />
            </a>
            <button
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((value) => !value)}
              className="relative inline-flex size-11 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition-colors rh-hover:bg-white/10 lg:hidden"
            >
              {/* Two bars that cross into an X */}
              <span
                aria-hidden
                className={cn(
                  "absolute h-0.5 w-5 rounded-full bg-current transition-transform duration-300 ease-out",
                  open ? "rotate-45" : "-translate-y-[5px]",
                )}
              />
              <span
                aria-hidden
                className={cn(
                  "absolute h-0.5 w-5 rounded-full bg-current transition-transform duration-300 ease-out",
                  open ? "-rotate-45" : "translate-y-[5px]",
                )}
              />
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            initial={{ opacity: 0, clipPath: "circle(0% at 100% 0%)" }}
            animate={{ opacity: 1, clipPath: "circle(160% at 100% 0%)" }}
            exit={{ opacity: 0, clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.55, ease: EASE }}
            className={cn(
              "rh-grain fixed inset-x-0 bottom-0 overflow-y-auto bg-ink lg:hidden",
              scrolled ? "top-16" : "top-[4.5rem]",
            )}
          >
            <nav aria-label="Mobile" className="rh-wrap relative flex min-h-full flex-col pb-10 pt-6">
              <ul className="flex-1">
                {nav.map((item, i) => (
                  <li key={item.href} className="overflow-hidden border-b border-white/10">
                    <motion.a
                      href={item.page}
                      data-section={item.href.slice(1)}
                      onClick={(event) => {
                        jumpToSection(event, item.href.slice(1));
                        setOpen(false);
                      }}
                      initial={{ y: "105%" }}
                      animate={{ y: 0 }}
                      transition={{ duration: 0.7, ease: EASE, delay: 0.12 + 0.05 * i }}
                      className="rh-display flex items-center justify-between py-4 text-[2rem] text-white"
                    >
                      {item.label}
                      <span className="rh-eyebrow text-white/40">0{i + 1}</span>
                    </motion.a>
                  </li>
                ))}
              </ul>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: EASE, delay: 0.45 }}
              >
                <div className="mt-8 grid grid-cols-2 gap-3">
                  <a
                    href={contact.phoneHref}
                    onClick={() => trackContact(contact.phoneHref, "header_mobile_menu")}
                    className="inline-flex h-14 items-center justify-center gap-2.5 rounded-full bg-brand font-semibold text-white"
                  >
                    <Phone aria-hidden className="size-4" />
                    Call now
                  </a>
                  <a
                    href={contact.smsHref}
                    onClick={() => trackContact(contact.smsHref, "header_mobile_menu")}
                    className="inline-flex h-14 items-center justify-center gap-2.5 rounded-full border border-white/20 font-semibold text-white"
                  >
                    <MessageSquare aria-hidden className="size-4" />
                    Text us
                  </a>
                </div>
                <p className="mt-6 flex items-center gap-2.5 text-sm text-white/65">
                  <LiveDot />
                  {contact.support}
                </p>
              </motion.div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
