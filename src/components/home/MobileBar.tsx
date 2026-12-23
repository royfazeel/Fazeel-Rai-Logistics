"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { MessageCircle, MessageSquare, Phone } from "lucide-react";
import { useState } from "react";
import { contact } from "@/lib/home-content";
import { EASE } from "./motion";
import { trackContact } from "./tracking";

/** Thumb-reach contact bar for phones and tablets; appears once you scroll past the hero. */
export function MobileBar() {
  const [visible, setVisible] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setVisible(y > 520));

  return (
    <AnimatePresence>
      {visible ? (
        <motion.nav
          aria-label="Quick contact"
          initial={{ y: "110%" }}
          animate={{ y: 0 }}
          exit={{ y: "110%" }}
          transition={{ duration: 0.45, ease: EASE }}
          className="fixed inset-x-3 bottom-3 z-40 grid grid-cols-[1.5fr_1fr_1fr] gap-1.5 rounded-full border border-white/[0.12] bg-ink/85 p-1.5 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.8)] backdrop-blur-xl [margin-bottom:env(safe-area-inset-bottom)] lg:hidden"
        >
          <a
            href={contact.phoneHref}
            onClick={() => trackContact(contact.phoneHref, "mobile_bottom_bar")}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brand text-[0.9375rem] font-semibold text-white"
          >
            <Phone aria-hidden className="size-4" />
            Call
          </a>
          <a
            href={contact.smsHref}
            onClick={() => trackContact(contact.smsHref, "mobile_bottom_bar")}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full text-[0.9375rem] font-semibold text-white transition-colors rh-hover:bg-white/10"
          >
            <MessageSquare aria-hidden className="size-4" />
            Text
          </a>
          <a
            href={contact.whatsappHref}
            onClick={() => trackContact(contact.whatsappHref, "mobile_bottom_bar")}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full text-[0.9375rem] font-semibold text-white transition-colors rh-hover:bg-white/10"
          >
            <MessageCircle aria-hidden className="size-4" />
            WhatsApp
          </a>
        </motion.nav>
      ) : null}
    </AnimatePresence>
  );
}
