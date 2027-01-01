import { track, type TrackEvent } from "@/lib/track";

/** Which contact event a link counts as, judged by where it goes. */
function contactEvent(href: string | undefined): TrackEvent | null {
  if (!href) return null;
  if (href.startsWith("tel:")) return "call_click";
  if (href.startsWith("sms:")) return "sms_click";
  if (href.startsWith("mailto:")) return "email_click";
  if (href.startsWith("https://wa.me/")) return "whatsapp_click";
  return null;
}

/**
 * Reports a phone, text, WhatsApp or email click, the same way the rest of the
 * site does. `location` must be one of the placements listed in src/lib/track.ts.
 */
export function trackContact(href: string | undefined, location: string): void {
  const event = contactEvent(href);
  if (event) track(event, { location });
}
