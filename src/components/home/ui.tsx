"use client";

import { useState, type AnchorHTMLAttributes, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { DeferredQuoteModal } from "@/components/PricingTable";
import { track } from "@/lib/track";
import { cn } from "./cn";
import { FadeText, GrowLine, Reveal, SplitText, type TextPart } from "./motion";
import { trackContact } from "./tracking";

const BTN_BASE =
  "group/btn relative isolate inline-flex shrink-0 items-center justify-center gap-2.5 overflow-hidden whitespace-nowrap rounded-full font-semibold transition-[background-color,border-color,color,transform,box-shadow] duration-300 ease-out rh-hover:-translate-y-0.5 rh-active:translate-y-0 rh-active:scale-[0.98] [&_svg]:size-[1.05em] [&_svg]:shrink-0";

const BTN_VARIANTS = {
  primary:
    "bg-brand text-white shadow-[0_14px_34px_-14px_rgba(200,32,42,0.85)] rh-hover:bg-brand-deep rh-hover:shadow-[0_20px_44px_-14px_rgba(200,32,42,0.95)]",
  light: "bg-white text-ink rh-hover:bg-paper-2",
  glass:
    "border border-white/20 bg-white/[0.06] text-white backdrop-blur-md rh-hover:border-white/45 rh-hover:bg-white/[0.12]",
  outline: "border border-ink/20 text-ink rh-hover:border-ink rh-hover:bg-ink rh-hover:text-white",
  dark: "bg-ink text-white rh-hover:bg-ink-4",
} as const;

const BTN_SIZES = {
  sm: "h-11 px-5 text-sm",
  md: "h-12 px-6 text-[0.9375rem]",
  lg: "h-14 px-7 text-base",
} as const;

type BtnLook = {
  variant?: keyof typeof BTN_VARIANTS;
  size?: keyof typeof BTN_SIZES;
};

type BtnProps = AnchorHTMLAttributes<HTMLAnchorElement> &
  BtnLook & {
    /** Placement reported when this is a phone, text, WhatsApp or email link. */
    location?: string;
  };

/** Link styled as a button. Everything actionable on this page is a link. */
export function Btn({
  className,
  variant = "primary",
  size = "md",
  location,
  onClick,
  ...props
}: BtnProps) {
  return (
    <a
      className={cn(BTN_BASE, BTN_VARIANTS[variant], BTN_SIZES[size], className)}
      onClick={(event) => {
        onClick?.(event);
        if (location) trackContact(props.href, location);
      }}
      {...props}
    />
  );
}

/**
 * "Get a quote" button. Opens the site's quote form over the page; without
 * JavaScript, or on a modified click, it is a plain link to the contact form.
 */
export function QuoteBtn({
  location,
  children,
  ...look
}: BtnLook & { location: string; className?: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Btn
        href="/contact#contact-form"
        onClick={(event) => {
          if (
            event.defaultPrevented ||
            event.button !== 0 ||
            event.metaKey ||
            event.ctrlKey ||
            event.shiftKey ||
            event.altKey
          )
            return;
          event.preventDefault();
          track("quote_modal_open", { location });
          setOpen(true);
        }}
        {...look}
      >
        {children}
      </Btn>
      {/* Mounted on <body>, outside the homepage's own colours and type */}
      {open ? createPortal(<DeferredQuoteModal onClose={() => setOpen(false)} />, document.body) : null}
    </>
  );
}

/**
 * Arrow that drives off to the right when its parent `group/btn` or `group` is
 * hovered, while a second one follows it in from the left.
 */
export function Arrow({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn("relative inline-flex size-[1.05em] shrink-0 overflow-hidden", className)}
    >
      {[0, 1].map((copy) => (
        <svg
          key={copy}
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={cn(
            "absolute inset-0 size-full transition-transform duration-500 ease-out",
            copy === 0
              ? "rh-btn-hover:translate-x-[130%] rh-group-hover:translate-x-[130%]"
              : "-translate-x-[130%] rh-btn-hover:translate-x-0 rh-group-hover:translate-x-0",
          )}
        >
          <path d="M4 10h12M11 5l5 5-5 5" />
        </svg>
      ))}
    </span>
  );
}

export function Eyebrow({
  index,
  children,
  tone = "dark",
  className,
}: {
  index?: string;
  children: string;
  /** `dark` = sits on a dark section, `light` = sits on paper. */
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <p
      className={cn(
        "rh-eyebrow flex items-center gap-3",
        tone === "dark" ? "text-brand-bright" : "text-brand",
        className,
      )}
    >
      {index ? <span className="tabular-nums">{index}</span> : null}
      <GrowLine className="h-px w-8 bg-current" />
      <FadeText delay={0.1}>{children}</FadeText>
    </p>
  );
}

export function SectionHead({
  index,
  eyebrow,
  title,
  lead,
  tone = "dark",
  className,
  id,
}: {
  index?: string;
  eyebrow: string;
  /** A string, or parts with `{ accent }` for the highlighted run. */
  title: string | TextPart[];
  lead?: React.ReactNode;
  tone?: "dark" | "light";
  className?: string;
  id?: string;
}) {
  return (
    <div className={cn("max-w-3xl", className)}>
      <Eyebrow index={index} tone={tone}>
        {eyebrow}
      </Eyebrow>
      <h2
        id={id}
        className={cn(
          "rh-display mt-5 text-[clamp(2.5rem,5.4vw,4.5rem)]",
          tone === "dark" ? "text-white" : "text-ink",
        )}
      >
        <SplitText
          text={title}
          accentClassName={tone === "dark" ? "text-brand-bright" : "text-brand"}
        />
      </h2>
      {lead ? (
        <Reveal delay={0.2} y={18}>
          <p
            className={cn(
              "mt-6 max-w-2xl text-[1.0625rem] leading-relaxed",
              tone === "dark" ? "text-white/70" : "text-ink/70",
            )}
          >
            {lead}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}

/** Pulsing status dot. Used only next to claims the live site already makes. */
export function LiveDot({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn("relative inline-flex size-2", className)}>
      <span className="absolute inset-0 animate-rh-pulse-ring rounded-full bg-go" />
      <span className="relative inline-flex size-2 rounded-full bg-go" />
    </span>
  );
}
