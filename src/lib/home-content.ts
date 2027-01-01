/**
 * Content for the homepage (src/components/home).
 *
 * Anything that is a fact (phone, hours, fees, fee policy, equipment and
 * service wording) is read from the same modules every other page uses, so
 * the homepage cannot drift from them. Only homepage-specific wording lives here.
 */
import {
  ACTIVE_CARRIER_SUPPORT,
  BUSINESS,
  EQUIPMENT_TYPES,
  SCOPE_CLARITY,
  SERVICES,
  SETUP_DESK_HOURS,
} from "./constants";
import {
  CARRIER_AUTHORITY_SENTENCE,
  DISPATCH_FEE_EFFECTIVE_SENTENCE,
  DISPATCH_FEE_POLICY,
  DISPATCH_RATE_RANGE,
  DISPATCH_RATES,
  NO_FORCED_DISPATCH_SENTENCE,
  type DispatchEquipment,
} from "./dispatch-pricing";

export const contact = {
  phoneDisplay: BUSINESS.phone,
  phoneHref: BUSINESS.phoneHref,
  smsHref: BUSINESS.smsHref,
  whatsappHref: BUSINESS.whatsappHref,
  email: BUSINESS.email,
  emailHref: BUSINESS.emailHref,
  address: BUSINESS.address.full,
  setupHours: SETUP_DESK_HOURS,
  support: ACTIVE_CARRIER_SUPPORT,
  /** Where "get a quote" buttons go if the quote form cannot open in place. */
  quoteHref: "/contact#contact-form",
};

/**
 * The header menu. `href` is the section of the homepage the link jumps to and
 * `page` is the full page on the same subject. The link in the HTML points at
 * the page, so search engines and "open in new tab" reach it; an ordinary click
 * still jumps to the section (see HomeHeader).
 */
export const nav = [
  { label: "Services", href: "#services", page: "/services" },
  { label: "Equipment", href: "#equipment", page: "/equipment" },
  { label: "Coverage", href: "#coverage", page: "/service-areas" },
  { label: "How it works", href: "#process", page: "/what-to-expect" },
  { label: "Pricing", href: "#pricing", page: "/pricing" },
  { label: "Resources", href: "#resources", page: "/resources" },
  { label: "FAQ", href: "#faq", page: "/faq" },
];

export const marquee = [
  "Box truck dispatch",
  "Dry van dispatch",
  "No forced dispatch",
  "No setup fees",
  "You approve every load",
  "Month to month",
  "Dedicated dispatcher",
  `${DISPATCH_RATE_RANGE} by equipment`,
  "All 48 contiguous states",
  "24/7 live support",
];

export const promises = [
  { title: "No setup fees", detail: "We onboard you free of charge." },
  { title: "No long term contracts", detail: "Month to month. Cancel with notice." },
  { title: "No hidden charges", detail: "What we quote is exactly what you pay." },
  { title: "No pressure", detail: "Talk to a real dispatcher before signing anything." },
];

export type ServiceIcon = "rate" | "booking" | "broker" | "route" | "paperwork" | "schedule";

const SERVICE_ICONS: Record<(typeof SERVICES)[number]["id"], ServiceIcon> = {
  "rate-negotiation": "rate",
  "load-booking": "booking",
  "broker-communication": "broker",
  "route-strategy": "route",
  "paperwork-support": "paperwork",
  scheduling: "schedule",
};

/** Titles and descriptions come from the site's service list. */
export const services = SERVICES.map((service) => ({
  slug: service.id,
  icon: SERVICE_ICONS[service.id],
  title: service.title,
  description: service.description,
  cta: `Explore ${service.title.toLowerCase()}`,
}));

export type EquipmentCategory = "van" | "deck" | "special";

export const equipmentCategories: { id: "all" | EquipmentCategory; label: string }[] = [
  { id: "all", label: `All ${EQUIPMENT_TYPES.length}` },
  { id: "van", label: "Vans & box" },
  { id: "deck", label: "Open deck" },
  { id: "special", label: "Specialized" },
];

export type Equipment = {
  slug: DispatchEquipment;
  name: string;
  short: string;
  /** Percentage of gross revenue on loads we book. */
  fee: number;
  category: EquipmentCategory;
  description: string;
  points: readonly string[];
};

const EQUIPMENT_GROUPS: Record<DispatchEquipment, { short: string; category: EquipmentCategory }> = {
  "box-truck": { short: "Box truck", category: "van" },
  "dry-van": { short: "Dry van", category: "van" },
  reefer: { short: "Reefer", category: "van" },
  flatbed: { short: "Flatbed", category: "deck" },
  "power-only": { short: "Power only", category: "special" },
  "step-deck": { short: "Step deck", category: "deck" },
  hotshot: { short: "Hotshot", category: "deck" },
  "cargo-van": { short: "Cargo van", category: "van" },
  "sprinter-van": { short: "Sprinter van", category: "van" },
  conestoga: { short: "Conestoga", category: "deck" },
  "rgn-lowboy": { short: "RGN & lowboy", category: "deck" },
  "car-hauler": { short: "Car hauler", category: "special" },
  tanker: { short: "Tanker", category: "special" },
  "dump-truck": { short: "Dump truck", category: "special" },
  "curtain-side": { short: "Curtain side", category: "van" },
};

/** Names, descriptions and fees come from the site's equipment list and fee schedule. */
export const equipment: Equipment[] = EQUIPMENT_TYPES.map((item) => ({
  slug: item.id,
  name: item.name,
  fee: DISPATCH_RATES[item.id],
  description: item.description,
  points: item.benefits,
  ...EQUIPMENT_GROUPS[item.id],
}));

/** Fees grouped for the pricing ladder. Derived, so it can never drift from `equipment`. */
export const feeLadder = [...new Set(equipment.map((e) => e.fee))]
  .sort((a, b) => a - b)
  .map((fee) => ({ fee, items: equipment.filter((e) => e.fee === fee).map((e) => e.name) }));

/** The two equipment types this page leads with. */
export const FOCUS_SLUGS = ["box-truck", "dry-van"] as const;

const bySlug = (slug: string) => equipment.find((e) => e.slug === slug)!;

/** Derived from `equipment`, so the headline fees can never drift from the fee table. */
export const heroStats = [
  { value: bySlug("box-truck").fee, suffix: "%", label: "Box truck dispatch fee" },
  { value: bySlug("dry-van").fee, suffix: "%", label: "Dry van dispatch fee" },
  { value: 48, suffix: "", label: "Contiguous states" },
  { value: 24, suffix: "/7", label: "Live support for active carriers" },
];

/**
 * Spotlight content for box trucks and dry vans. The summaries and checks are
 * taken from the published answers on the live /equipment/box-truck and
 * /equipment/dry-van pages.
 */
export const focus = [
  {
    slug: "box-truck",
    title: "Box truck dispatch",
    kicker: "26 foot and other straight trucks",
    summary:
      "We search load boards and broker networks using your actual box dimensions, payload, liftgate and delivery capabilities, empty location and preferred area, then check each option before proposing it.",
    checks: [
      "Payload, dock and liftgate needs checked on every load",
      "Non CDL trucks welcome: we search loads that fit your legal payload",
      "Dock to dock only? Tell us, and decline anything outside your scope",
    ],
    guides: [
      { label: "Box truck rate per mile", href: "/resources/box-truck-rate-per-mile" },
      { label: "Find box truck loads", href: "/resources/how-to-find-box-truck-loads" },
      { label: "Start a box truck business", href: "/resources/how-to-start-a-box-truck-business" },
    ],
  },
  {
    slug: "dry-van",
    title: "Dry van dispatch",
    kicker: "53 foot trailers, regional or OTR",
    summary:
      "We search load boards and broker networks using your trailer profile, empty location, available time and preferred lanes, then screen each option before proposing it.",
    checks: [
      "Empty miles checked and rates negotiated before you decide",
      "Your lane preferences and home time needs guide the search",
      "New authority? We apply to brokers that accept new authorities",
    ],
    guides: [
      { label: "Dry van rate per mile", href: "/resources/dry-van-rate-per-mile" },
      { label: "Find dry van loads", href: "/resources/how-to-find-dry-van-loads" },
      { label: "Dry van vs reefer", href: "/resources/dry-van-vs-reefer" },
    ],
  },
];

export const pricingIncludes = [
  "Dedicated truck dispatcher",
  "Load search and booking",
  "Freight rate negotiation",
  "Broker communication",
  "Lane and route planning",
  "Rate confirmations and paperwork",
];

export const approvePoints = [
  "Carrier approval before each load is booked",
  "Equipment and lane preferences guide the search",
  "Clear dispatch contact and escalation process",
  ACTIVE_CARRIER_SUPPORT,
];

/**
 * Sample offers for the interactive "you approve every load" demo.
 * These are illustrations, labelled as such in the UI. They are not real
 * loads and not a rate or income guarantee.
 */
export const sampleLoads = [
  {
    id: "A",
    equipmentSlug: "box-truck",
    origin: "Chicago, IL",
    destination: "Columbus, OH",
    miles: 356,
    rate: 980,
    pickup: "Mon · 10:00",
    delivery: "Mon · 18:00",
    notes: ["Liftgate not required", "Dock to dock"],
  },
  {
    id: "B",
    equipmentSlug: "dry-van",
    origin: "Dallas, TX",
    destination: "Atlanta, GA",
    miles: 781,
    rate: 2150,
    pickup: "Tue · 08:00",
    delivery: "Wed · 14:00",
    notes: ["No touch freight", "Broker requirements reviewed"],
  },
];

export const carrierTypes = [
  {
    title: "Owner operator dispatch",
    description:
      "A dedicated dispatch contact while you stay in control of load acceptance and your own authority.",
    href: "/carriers/owner-operators",
  },
  {
    title: "Small fleet dispatch",
    description:
      "Coordinate truck availability, driver preferences, and paperwork across your equipment.",
    href: "/carriers/small-fleets",
  },
  {
    title: "Regional truck dispatch",
    description:
      "Set your pickup radius, preferred states and home time target before planning the next load.",
    href: "/services/regional-dispatch",
  },
  {
    title: "New authority dispatch",
    description:
      "Review insurance, authority age, and broker eligibility before setting expectations for available loads.",
    href: "/carriers/new-authorities",
  },
];

export const processSteps = [
  {
    title: "Quick setup call",
    description:
      "Call us and we will gather your MC info, insurance, and preferences. We confirm document requirements and a realistic start date.",
  },
  {
    title: "Dispatch & negotiation",
    description:
      "Your dedicated dispatcher finds loads, negotiates rates, and books freight that fits your goals.",
  },
  {
    title: "Confirmations & paperwork",
    description:
      "We handle rate confirmations, broker communication, and ensure all documentation is complete.",
  },
  {
    title: "Weekly optimization",
    description:
      "Review booked loads, empty miles, time at home, and next week lane preferences together.",
  },
];

export const whatWeAre = SCOPE_CLARITY.weAre;

export const whatWeAreNot = SCOPE_CLARITY.weArent;

export const advantages = [
  {
    title: "Affordable rates",
    description:
      `Equipment based dispatch fees of ${DISPATCH_RATE_RANGE} of gross revenue on loads we book, confirmed before you start.`,
  },
  {
    title: "Dedicated dispatcher",
    description: "Work with the same dispatcher who knows your preferences and goals.",
  },
  {
    title: "Nationwide coverage",
    description:
      "We dispatch trucks in all 48 contiguous states. Go where the best freight is.",
  },
  {
    title: "Fast response",
    description: "Quick communication and fast load turnaround. We value your time.",
  },
  {
    title: "Transparent pricing",
    description: "No hidden fees or surprise charges. What we quote is what you pay.",
  },
  {
    title: "Driver first approach",
    description:
      "Your success is our success. We fight for your best interests on every load.",
  },
];

export const resources = [
  {
    title: "Find and compare box truck loads",
    description:
      "Check equipment fit, prepare your availability brief, and compare two offers using the worked example.",
    href: "/resources/how-to-find-box-truck-loads",
    tag: "Box truck",
  },
  {
    title: "Box truck rate per mile",
    description:
      "Work out the rate on the whole trip: empty miles, your cost per mile, liftgate and stop pay, and the dispatch fee.",
    href: "/resources/box-truck-rate-per-mile",
    tag: "Box truck",
  },
  {
    title: "Find and screen dry van loads",
    description:
      "See where 53 foot van freight is posted, what to ask before booking, and how to compare whole trip pay.",
    href: "/resources/how-to-find-dry-van-loads",
    tag: "Dry van",
  },
  {
    title: "Dry van rate per mile",
    description:
      "Work out the rate on the whole trip: deadhead, your cost per mile, fuel surcharge, detention and the dispatch fee.",
    href: "/resources/dry-van-rate-per-mile",
    tag: "Dry van",
  },
];

export const tools = [
  { label: "Start a box truck business", href: "/resources/how-to-start-a-box-truck-business" },
  { label: "Dry van vs reefer", href: "/resources/dry-van-vs-reefer" },
  { label: "How dispatch fees work", href: "/resources/truck-dispatch-fees" },
  { label: "Load cost calculator", href: "/tools/load-profit-calculator" },
  { label: "Onboarding checklist", href: "/resources/carrier-onboarding-checklist" },
  { label: "All carrier resources", href: "/resources" },
];

export const footerColumns = [
  {
    title: "Services",
    links: [
      { label: "Dedicated Dispatcher", href: "/services/dedicated-dispatcher" },
      { label: "Rate Negotiation", href: "/services/rate-negotiation" },
      { label: "Load Booking", href: "/services/load-booking" },
      { label: "Broker Communication", href: "/services/broker-communication" },
      { label: "Route Strategy", href: "/services/route-strategy" },
      { label: "Paperwork Support", href: "/services/paperwork-support" },
      { label: "Load Scheduling", href: "/services/scheduling" },
      { label: "All Dispatch Services", href: "/services" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Pricing", href: "/pricing" },
      { label: "Carrier Support", href: "/carriers" },
      { label: "Carrier terms and reviews", href: "/what-to-expect" },
      { label: "Service Areas", href: "/service-areas" },
      { label: "Carrier Resources", href: "/resources" },
      { label: "Load Cost Calculator", href: "/tools/load-profit-calculator" },
      { label: "Trucking Glossary", href: "/resources/trucking-dispatch-glossary" },
      { label: "FAQ", href: "/faq" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export const socials = BUSINESS.socialProfiles.map((profile) => ({
  label: profile.name,
  handle: profile.handle,
  href: profile.url,
}));

/** Pricing section wording, built from the published fee schedule. */
export const pricingCopy = {
  title: `${DISPATCH_RATES["box-truck"]}% for box trucks. ${DISPATCH_RATES["dry-van"]}% for dry vans.`,
  range: DISPATCH_RATE_RANGE,
  policy: `${DISPATCH_FEE_POLICY} ${NO_FORCED_DISPATCH_SENTENCE} ${CARRIER_AUTHORITY_SENTENCE}`,
  effective: DISPATCH_FEE_EFFECTIVE_SENTENCE,
};

export const usd = (n: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
