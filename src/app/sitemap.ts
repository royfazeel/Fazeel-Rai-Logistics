import { PAGE_SEO_OVERRIDES } from '@/lib/page-overrides';
import type { MetadataRoute } from 'next';
import { EQUIPMENT_CONTENT, SERVICE_CONTENT, GUIDES } from '@/lib/dispatch-content';
import { DISPATCH_FEE_EFFECTIVE_DATE } from '@/lib/dispatch-pricing';
import { CARRIER_CONTENT } from '@/lib/carrier-content';
import { HOME_HERO_IMAGE, SITE_URL } from '@/lib/seo';
import { EQUIPMENT_IMAGES } from '@/lib/equipment-images';

// Dates reflect the actual content revision; do not change merely on a rebuild.
const CONTENT_UPDATED = '2026-09-24';
const PAGE_REVISIONS: Record<string, string> = {
  '/services': '2026-10-30',
  '/pricing': '2026-10-31',
  '/faq': '2026-10-30',
  '/carriers': '2026-10-30', '/service-areas': '2026-10-30',
  '/resources/trucking-dispatch-glossary': '2026-10-30',
  '/tools/load-profit-calculator': '2026-10-31',
  '/editorial-standards': '2026-10-30',
  '/what-to-expect': '2026-10-30',
  ...Object.fromEntries(EQUIPMENT_CONTENT.map(({ slug }) => [`/equipment/${slug}`, '2026-10-30'])),
  ...Object.fromEntries(SERVICE_CONTENT.map(({ slug }) => [`/services/${slug}`, '2026-10-30'])),
  // Each carrier page's published fee range changed with the October 30 schedule.
  ...Object.fromEntries(CARRIER_CONTENT.map(({ slug }) => [`/carriers/${slug}`, '2026-10-30'])),
  '/equipment/reefer': '2026-10-30',
  '/equipment/flatbed': '2026-10-30',
  '/equipment/step-deck': '2026-10-30',
  '/equipment/hotshot': '2026-10-30',
  '/equipment/power-only': '2026-10-30',
  '/services/broker-communication': '2026-10-30',
  '/services/paperwork-support': '2026-10-30',
  '/services/rate-negotiation': '2026-10-30',
  '/services/route-strategy': '2026-10-30',
  '/services/load-booking': '2026-10-30',
  '/services/regional-dispatch': '2026-10-30',
  '/services/otr-dispatch': '2026-10-30',
  '/services/dedicated-dispatcher': '2026-10-30',
  '/services/scheduling': '2026-10-30',
  '/services/expedited-dispatch': '2026-10-30',
  '/services/backhaul-dispatch': '2026-10-30',
  // This release revises the titles, descriptions and headings of these pages.
  // Fixed review date; a future build must not advance it automatically.
  ...Object.fromEntries(Object.keys(PAGE_SEO_OVERRIDES).map(path => [path === '/' ? '' : path, '2026-10-31'])),
  // November 2: owner clarified that the registered address is for mail only.
  '/about': '2026-11-03', '/contact': '2026-11-02',
  // November 2: full equipment catalog, distinct introductions and aligned service metadata.
  '': '2026-11-02', '/equipment': '2026-11-02',
  ...Object.fromEntries(EQUIPMENT_CONTENT.map(content => [`/equipment/${content.slug}`, '2026-11-02'])),
  ...Object.fromEntries(SERVICE_CONTENT.map(content => [`/services/${content.slug}`, '2026-11-02'])),
  ...Object.fromEntries(CARRIER_CONTENT.map(content => [`/carriers/${content.slug}`, '2026-11-02'])),
  // November 19: cookieless analytics replaced consent-gated Google Analytics;
  // the privacy and terms pages were rewritten. Keep these after the spreads
  // above, which would otherwise overwrite the dates.
  // November 26: Google Ads conversion measurement added; both pages now
  // disclose it and its cookies.
  '/privacy': '2026-11-26', '/terms': '2026-11-26',
  // November 19: dry van load guide published and listed on the resources hub.
  // The dry van and box truck pages were revised, and seven more equipment
  // pages gained a plain fee question.
  '/resources': '2026-11-19',
  // November 19: every published dispatch fee was lowered by one percentage point.
  // Each page below prints a fee or the fee range in its own content, which was
  // confirmed by comparing the rendered text of every page before and after the
  // change. Pages that state no fee (contact, privacy, editorial standards and
  // six guides) keep their earlier dates.
  ...Object.fromEntries([
    '', '/services', '/equipment', '/pricing', '/about', '/faq', '/what-to-expect', '/service-areas', '/carriers',
    '/resources/trucking-dispatch-glossary', '/tools/load-profit-calculator',
    ...EQUIPMENT_CONTENT.map(({ slug }) => `/equipment/${slug}`),
    ...SERVICE_CONTENT.map(({ slug }) => `/services/${slug}`),
    ...CARRIER_CONTENT.map(({ slug }) => `/carriers/${slug}`),
  ].map(path => [path, DISPATCH_FEE_EFFECTIVE_DATE])),
  // December 16: home title, description and equipment link text revised; a semi
  // truck question was added to the home, FAQ and owner operator pages.
  ...Object.fromEntries(['', '/faq', '/carriers/owner-operators', '/resources'].map(path => [path, '2026-12-16'])),
  // December 16: these equipment pages gained links to new load search guides.
  ...Object.fromEntries(['reefer', 'flatbed', 'step-deck', 'hotshot', 'power-only', 'cargo-van', 'sprinter-van']
    .map(slug => [`/equipment/${slug}`, '2026-12-16'])),
  '/resources/how-to-choose-a-truck-dispatcher': '2026-12-16',
  ...Object.fromEntries([
    '', '/about', '/equipment', '/equipment/box-truck', '/equipment/dry-van',
    '/pricing', '/service-areas',
  ].map(path => [path, '2026-12-17'])),
  // December 18: box truck and dry van pages gained questions and guide links.
  ...Object.fromEntries(['/equipment/box-truck', '/equipment/dry-van', '/resources'].map(path => [path, '2026-12-18'])),
  // December 23: the box truck and dry van pages gained load fit checks, non CDL and
  // regional or OTR sections, detention terms and a flat fee comparison; the box truck
  // title and description were revised. The pricing description now names dry van, and
  // the dedicated dispatcher page covers dry van. The fee guide carries its own date.
  // Set this to the day the change is published if that is later, so the dates stay true.
  ...Object.fromEntries([
    '/equipment/box-truck', '/equipment/dry-van', '/pricing', '/services/dedicated-dispatcher',
  ].map(path => [path, '2026-12-23'])),
  // Carrier verification, broker checks, agreement-specific billing and review profiles.
  ...Object.fromEntries([
    '', '/about', '/what-to-expect', '/pricing', '/faq', '/equipment/box-truck', '/equipment/dry-van',
  ].map(path => [path, '2026-12-25'])),
  // January 1, 2027: the home page title now opens with the brand name and its
  // description was rewritten. Set this to the publishing day if that is later.
  '': '2027-01-01',
  // January 2, 2027: the Sprinter van, cargo van, hotshot and dump truck pages gained a step
  // by step section, load fit and payload arithmetic, licence and registration notes and new
  // questions. The step deck page gained a step by step section, loaded height, width and
  // weight checks and new questions. The home page menu and footer now link to the full pages,
  // and the About page states the founding year. Pages that only gained "Continue exploring"
  // links or a reference keep their dates. Set this to the publishing day if that is later.
  ...Object.fromEntries([
    '', '/about', '/equipment/sprinter-van', '/equipment/cargo-van', '/equipment/hotshot', '/equipment/dump-truck',
    '/equipment/step-deck',
  ].map(path => [path, '2027-01-02'])),
};
export default function sitemap(): MetadataRoute.Sitemap {
  const revisions = { ...PAGE_REVISIONS };
  const paths = [
    '', '/services', '/equipment', '/pricing', '/contact', '/about', '/faq',
    '/what-to-expect', '/privacy', '/terms', '/service-areas', '/resources', '/carriers',
    '/resources/trucking-dispatch-glossary', '/tools/load-profit-calculator', '/editorial-standards',
    ...EQUIPMENT_CONTENT.map(({ slug }) => `/equipment/${slug}`),
    ...SERVICE_CONTENT.map(({ slug }) => `/services/${slug}`),
    ...GUIDES.map(({ slug }) => `/resources/${slug}`),
    ...CARRIER_CONTENT.map(({ slug }) => `/carriers/${slug}`),
  ];
  for (const guide of GUIDES) {
    const path = `/resources/${guide.slug}`;
    const guideDate = guide.updated ?? guide.published;
    // ISO dates sort chronologically. Preserve a later metadata or guide revision.
    if (guideDate > (revisions[path] ?? CONTENT_UPDATED)) revisions[path] = guideDate;
  }
  return paths.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: revisions[path] ?? CONTENT_UPDATED,
    ...(path === '' ? { images: [`${SITE_URL}${HOME_HERO_IMAGE}`] } : {}),
    ...(path.startsWith('/equipment/') && EQUIPMENT_IMAGES[path.split('/').pop()!] ? {
      images: [`${SITE_URL}${EQUIPMENT_IMAGES[path.split('/').pop()!].src}`],
    } : {}),
  }));
}
