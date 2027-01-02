import type { ContentLink } from './dispatch-content';
import { EQUIPMENT_TYPES } from './constants';

// Contextual routes connect service decisions to the supporting carrier worksheet.
const CURATED_LEARNING_LINKS: Record<string, ContentLink[]> = {
  '/equipment/box-truck': [{ label: 'Box truck rate per mile', href: '/resources/box-truck-rate-per-mile' }, { label: 'How to start a box truck business', href: '/resources/how-to-start-a-box-truck-business' }, { label: 'Calculate box truck trip costs', href: '/tools/load-profit-calculator?equipment=box-truck' }],
  '/resources/how-to-find-box-truck-loads': [{ label: 'Compare your box truck load costs', href: '/tools/load-profit-calculator?equipment=box-truck' }, { label: 'Box truck rate per mile', href: '/resources/box-truck-rate-per-mile' }, { label: 'How to start a box truck business', href: '/resources/how-to-start-a-box-truck-business' }],
  '/equipment/dry-van': [{ label: 'How to find and screen dry van loads', href: '/resources/how-to-find-dry-van-loads' }, { label: 'Dry van rate per mile', href: '/resources/dry-van-rate-per-mile' }, { label: 'Dry van vs reefer', href: '/resources/dry-van-vs-reefer' }],
  '/resources/how-to-find-dry-van-loads': [{ label: 'Compare your dry van load costs', href: '/tools/load-profit-calculator?equipment=dry-van' }, { label: 'Dry van rate per mile', href: '/resources/dry-van-rate-per-mile' }, { label: 'Dry van vs reefer', href: '/resources/dry-van-vs-reefer' }],
  '/carriers/owner-operators': [{ label: 'How semi truck dispatch works', href: '/resources/semi-truck-dispatch-for-owner-operators' }, { label: 'Box truck dispatch for owner operators', href: '/equipment/box-truck' }, { label: 'Dry van dispatch for owner operators', href: '/equipment/dry-van' }, { label: 'Independent dispatcher or dispatch company', href: '/resources/independent-truck-dispatcher-vs-dispatch-company' }],
  '/carriers/new-authorities': [{ label: 'Box truck dispatch and equipment review', href: '/equipment/box-truck' }, { label: 'Dry van dispatch for a new authority', href: '/equipment/dry-van' }, { label: 'How to start a box truck business', href: '/resources/how-to-start-a-box-truck-business' }],
  '/carriers/small-fleets': [{ label: 'Dry van dispatch for small fleets', href: '/equipment/dry-van' }, { label: 'Box truck dispatch for small fleets', href: '/equipment/box-truck' }],
  '/services/regional-dispatch': [{ label: 'Regional dry van dispatch', href: '/equipment/dry-van' }, { label: 'Regional box truck dispatch', href: '/equipment/box-truck' }],
  '/services/otr-dispatch': [{ label: 'OTR dry van dispatch', href: '/equipment/dry-van' }, { label: 'How semi truck dispatch works', href: '/resources/semi-truck-dispatch-for-owner-operators' }],
  '/services/load-booking': [{ label: 'Dry van rate per mile', href: '/resources/dry-van-rate-per-mile' }, { label: 'Box truck rate per mile', href: '/resources/box-truck-rate-per-mile' }],
  '/equipment/reefer': [{ label: 'How to find and screen reefer loads', href: '/resources/how-to-find-reefer-loads' }, { label: 'Reefer temperature and handoff checklist', href: '/resources/reefer-load-temperature-checklist' }],
  '/equipment/flatbed': [{ label: 'How to find and screen flatbed loads', href: '/resources/how-to-find-flatbed-loads' }, { label: 'Flatbed tarping and load preparation', href: '/resources/flatbed-load-tarping-checklist' }],
  '/equipment/step-deck': [{ label: 'How to find flatbed and step deck loads', href: '/resources/how-to-find-flatbed-loads' }, { label: 'Open deck load preparation checklist', href: '/resources/flatbed-load-tarping-checklist' }],
  '/equipment/hotshot': [{ label: 'How to find hotshot loads', href: '/resources/how-to-find-hotshot-loads' }, { label: 'Hotshot load planning checklist', href: '/resources/hotshot-load-planning-checklist' }],
  '/equipment/power-only': [{ label: 'How to find power only loads', href: '/resources/how-to-find-power-only-loads' }, { label: 'Power only trailer interchange checklist', href: '/resources/power-only-trailer-interchange-checklist' }],
  '/services/broker-communication': [{ label: 'Verify a freight broker’s identity', href: '/resources/verify-freight-broker-identity' }],
  '/services/paperwork-support': [{ label: 'Review a dispatch service agreement', href: '/resources/truck-dispatch-service-agreement-checklist' }],
  '/services/dedicated-dispatcher': [{ label: 'Dispatch agreement checklist', href: '/resources/truck-dispatch-service-agreement-checklist' }, { label: 'Independent dispatcher or dispatch company', href: '/resources/independent-truck-dispatcher-vs-dispatch-company' }],
  '/services/rate-negotiation': [{ label: 'Estimate load costs and break even pay', href: '/tools/load-profit-calculator' }, { label: 'Understand fuel surcharge calculations', href: '/resources/fuel-surcharge-calculation-for-carriers' }],
  '/services/route-strategy': [{ label: 'Compare the cost of empty miles', href: '/tools/load-profit-calculator' }],
  '/resources/evaluate-freight-rate-per-mile': [{ label: 'Calculate the whole trip', href: '/tools/load-profit-calculator' }, { label: 'Fuel surcharge formula and example', href: '/resources/fuel-surcharge-calculation-for-carriers' }],
  '/resources/reduce-deadhead-miles': [{ label: 'Calculate the cost of deadhead', href: '/tools/load-profit-calculator' }],
  '/resources/truck-dispatch-fees': [{ label: 'Calculate load pay after the dispatch fee', href: '/tools/load-profit-calculator' }, { label: 'Dispatch service agreement checklist', href: '/resources/truck-dispatch-service-agreement-checklist' }, { label: 'Box truck rate per mile', href: '/resources/box-truck-rate-per-mile' }, { label: 'Dry van rate per mile', href: '/resources/dry-van-rate-per-mile' }],
  '/resources/how-to-choose-a-truck-dispatcher': [{ label: 'Independent dispatcher or dispatch company', href: '/resources/independent-truck-dispatcher-vs-dispatch-company' }, { label: 'Questions for the dispatch agreement', href: '/resources/truck-dispatch-service-agreement-checklist' }, { label: 'Box truck dispatch: what we check and what it costs', href: '/equipment/box-truck' }, { label: 'Dry van dispatch: what we check and what it costs', href: '/equipment/dry-van' }],
  '/resources/carrier-onboarding-checklist': [{ label: 'Verify the broker before sending documents', href: '/resources/verify-freight-broker-identity' }],
  '/resources/new-authority-broker-approval': [{ label: 'Broker identity verification checklist', href: '/resources/verify-freight-broker-identity' }],
  '/equipment/cargo-van': [{ label: 'How to find cargo van loads', href: '/resources/how-to-find-cargo-van-loads' }],
  '/equipment/sprinter-van': [{ label: 'How to find Sprinter van loads', href: '/resources/how-to-find-cargo-van-loads' }],
  '/resources/what-does-a-truck-dispatcher-do': [{ label: 'Trucking and dispatch terminology', href: '/resources/trucking-dispatch-glossary' }],
};

const OWNER_OPERATORS = '/carriers/owner-operators';
const SMALL_FLEETS = '/carriers/small-fleets';
const NEW_AUTHORITIES = '/carriers/new-authorities';
const FIND_LOADS = {
  reefer: { label: 'How to find and screen reefer loads', href: '/resources/how-to-find-reefer-loads' },
  flatbed: { label: 'How to find and screen flatbed loads', href: '/resources/how-to-find-flatbed-loads' },
  hotshot: { label: 'How to find hotshot loads', href: '/resources/how-to-find-hotshot-loads' },
  powerOnly: { label: 'How to find power only loads', href: '/resources/how-to-find-power-only-loads' },
  van: { label: 'How to find cargo van and Sprinter van loads', href: '/resources/how-to-find-cargo-van-loads' },
  dryVan: { label: 'How to find and screen dry van loads', href: '/resources/how-to-find-dry-van-loads' },
} satisfies Record<string, ContentLink>;

// January 2027 crawl of the site: the carrier type pages, most "how to find loads" guides and
// the dump truck, car hauler, tanker, RGN and curtain side pages were each linked from only a
// handful of other pages. These links join related pages to them and are shown after the
// curated links above. The box truck and dry van pages, pricing, the fee guide and the
// dedicated dispatcher page are left out on purpose while their December 23 changes are measured.
const CROSS_LINKS: Record<string, ContentLink[]> = {
  '/equipment/reefer': [{ label: 'Dry van or reefer: compare the two', href: '/resources/dry-van-vs-reefer' }, { label: 'Owner operator dispatch', href: OWNER_OPERATORS }],
  '/equipment/flatbed': [{ label: 'Hotshot dispatch for smaller open deck loads', href: '/equipment/hotshot' }, { label: 'Curtain side dispatch', href: '/equipment/curtain-side' }, { label: 'Dispatch for owner operators', href: OWNER_OPERATORS }],
  '/equipment/step-deck': [{ label: 'Conestoga dispatch for covered open deck freight', href: '/equipment/conestoga' }, { label: 'Owner operator dispatch', href: OWNER_OPERATORS }],
  '/equipment/power-only': [{ label: 'Small fleet dispatch', href: SMALL_FLEETS }, { label: 'Dispatch for owner operators', href: OWNER_OPERATORS }],
  '/equipment/conestoga': [FIND_LOADS.flatbed, { label: 'Step deck dispatch', href: '/equipment/step-deck' }, { label: 'Owner operator dispatch', href: OWNER_OPERATORS }],
  '/equipment/curtain-side': [{ label: 'Flatbed dispatch', href: '/equipment/flatbed' }, { label: 'Open deck load and tarping checklist', href: '/resources/flatbed-load-tarping-checklist' }, { label: 'Dispatch for owner operators', href: OWNER_OPERATORS }],
  '/equipment/rgn-lowboy': [{ label: 'OTR and long haul dispatch', href: '/services/otr-dispatch' }, { label: 'Rate confirmation checklist', href: '/resources/rate-confirmation-checklist' }, { label: 'Owner operator dispatch', href: OWNER_OPERATORS }],
  '/equipment/car-hauler': [{ label: 'Hotshot dispatch for pickup and trailer setups', href: '/equipment/hotshot' }, { label: 'Verify a freight broker’s identity', href: '/resources/verify-freight-broker-identity' }, { label: 'Dispatch for owner operators', href: OWNER_OPERATORS }],
  '/equipment/tanker': [{ label: 'Dump truck and dump trailer dispatch', href: '/equipment/dump-truck' }, { label: 'Small fleet dispatch', href: SMALL_FLEETS }, { label: 'Rate confirmation checklist', href: '/resources/rate-confirmation-checklist' }, { label: 'Detention and delay documentation', href: '/resources/detention-layover-tonu-documentation' }],
  '/equipment/dump-truck': [{ label: 'Tanker dispatch', href: '/equipment/tanker' }],
  '/carriers/owner-operators': [{ label: 'Hotshot dispatch for owner operators', href: '/equipment/hotshot' }, { label: 'Sprinter van dispatch', href: '/equipment/sprinter-van' }, { label: 'Cargo van dispatch', href: '/equipment/cargo-van' }, { label: 'Dump truck dispatch', href: '/equipment/dump-truck' }, { label: 'Reefer dispatch', href: '/equipment/reefer' }, { label: 'Flatbed dispatch', href: '/equipment/flatbed' }],
  '/carriers/small-fleets': [{ label: 'Power only dispatch', href: '/equipment/power-only' }, { label: 'Tanker dispatch', href: '/equipment/tanker' }, { label: 'Car hauler dispatch', href: '/equipment/car-hauler' }, { label: 'Dump truck dispatch', href: '/equipment/dump-truck' }, { label: 'Review a dispatch service agreement', href: '/resources/truck-dispatch-service-agreement-checklist' }],
  '/carriers/new-authorities': [{ label: 'New authority broker approval', href: '/resources/new-authority-broker-approval' }, { label: 'Hotshot dispatch: ratings and non CDL setups', href: '/equipment/hotshot' }, { label: 'Cargo van dispatch', href: '/equipment/cargo-van' }, { label: 'Sprinter van dispatch', href: '/equipment/sprinter-van' }],
  '/services/load-booking': [FIND_LOADS.reefer, FIND_LOADS.flatbed, FIND_LOADS.hotshot, FIND_LOADS.powerOnly, FIND_LOADS.van],
  '/services/expedited-dispatch': [FIND_LOADS.hotshot, FIND_LOADS.van, { label: 'Sprinter van dispatch', href: '/equipment/sprinter-van' }],
  '/services/regional-dispatch': [{ label: 'Dump truck dispatch for local and regional hauling', href: '/equipment/dump-truck' }, { label: 'Owner operator dispatch', href: OWNER_OPERATORS }],
  '/services/otr-dispatch': [{ label: 'RGN and lowboy dispatch', href: '/equipment/rgn-lowboy' }, { label: 'Dispatch for owner operators', href: OWNER_OPERATORS }],
  '/services/scheduling': [{ label: 'Small fleet dispatch', href: SMALL_FLEETS }, { label: 'Tanker dispatch', href: '/equipment/tanker' }],
  '/services/paperwork-support': [{ label: 'Car hauler dispatch', href: '/equipment/car-hauler' }],
  '/services/route-strategy': [{ label: 'RGN and lowboy dispatch', href: '/equipment/rgn-lowboy' }],
  '/resources/how-to-find-box-truck-loads': [FIND_LOADS.van],
  '/resources/how-to-find-dry-van-loads': [FIND_LOADS.reefer, FIND_LOADS.powerOnly],
  '/resources/how-to-find-reefer-loads': [{ label: 'Dry van or reefer: compare the two', href: '/resources/dry-van-vs-reefer' }, { label: 'Owner operator dispatch', href: OWNER_OPERATORS }],
  '/resources/how-to-find-flatbed-loads': [{ label: 'Curtain side dispatch', href: '/equipment/curtain-side' }, { label: 'RGN and lowboy dispatch', href: '/equipment/rgn-lowboy' }, { label: 'Dispatch for owner operators', href: OWNER_OPERATORS }],
  '/resources/how-to-find-hotshot-loads': [{ label: 'Car hauler dispatch', href: '/equipment/car-hauler' }, { label: 'Dispatch support for new authorities', href: NEW_AUTHORITIES }, { label: 'Owner operator dispatch', href: OWNER_OPERATORS }],
  '/resources/how-to-find-cargo-van-loads': [{ label: 'Dispatch support for new authorities', href: NEW_AUTHORITIES }, { label: 'Dispatch for owner operators', href: OWNER_OPERATORS }],
  '/resources/how-to-find-power-only-loads': [{ label: 'Small fleet dispatch', href: SMALL_FLEETS }, { label: 'How semi truck dispatch works', href: '/resources/semi-truck-dispatch-for-owner-operators' }],
  '/resources/semi-truck-dispatch-for-owner-operators': [FIND_LOADS.dryVan, FIND_LOADS.reefer, FIND_LOADS.flatbed, FIND_LOADS.powerOnly],
  '/resources/dry-van-vs-reefer': [FIND_LOADS.reefer],
  '/resources/hotshot-load-planning-checklist': [FIND_LOADS.hotshot],
  '/resources/power-only-trailer-interchange-checklist': [FIND_LOADS.powerOnly],
  '/resources/reefer-load-temperature-checklist': [FIND_LOADS.reefer],
  '/resources/flatbed-load-tarping-checklist': [FIND_LOADS.flatbed, { label: 'Curtain side dispatch', href: '/equipment/curtain-side' }],
  '/resources/partial-truckload-vs-ltl': [FIND_LOADS.hotshot],
  '/resources/carrier-onboarding-checklist': [{ label: 'Dispatch support for new authorities', href: NEW_AUTHORITIES }],
  '/resources/verify-freight-broker-identity': [{ label: 'Dispatch support for new authorities', href: NEW_AUTHORITIES }],
  '/resources/how-to-choose-a-truck-dispatcher': [{ label: 'Owner operator dispatch', href: OWNER_OPERATORS }, { label: 'Small fleet dispatch', href: SMALL_FLEETS }],
  '/resources/independent-truck-dispatcher-vs-dispatch-company': [{ label: 'Small fleet dispatch', href: SMALL_FLEETS }, { label: 'Dispatch for owner operators', href: OWNER_OPERATORS }],
  '/resources/truck-dispatch-service-agreement-checklist': [{ label: 'Small fleet dispatch: one agreement for several trucks', href: SMALL_FLEETS }],
  '/resources/load-board-vs-dispatch-service': [{ label: 'Owner operator dispatch', href: OWNER_OPERATORS }],
  '/resources/truck-dispatcher-vs-freight-broker': [{ label: 'Dispatch support for new authorities', href: NEW_AUTHORITIES }],
  '/resources/what-does-a-truck-dispatcher-do': [{ label: 'Dispatch for owner operators, small fleets and new authorities', href: '/carriers' }],
  '/resources/local-vs-regional-vs-otr-trucking': [{ label: 'Dump truck dispatch for local hauling', href: '/equipment/dump-truck' }],
  '/resources/self-dispatch-vs-dispatch-service': [{ label: 'Dispatch by carrier type', href: '/carriers' }],
};

const unique = (links: ContentLink[]) => links.filter((link, index) => links.findIndex(item => item.href === link.href) === index);
const curatedLinks = (path: string) => [...(CURATED_LEARNING_LINKS[path] ?? []), ...(CROSS_LINKS[path] ?? [])];

// Keep the service's equipment selected when a carrier starts a fee calculation.
const equipmentLearningLinks: Record<string, ContentLink[]> = Object.fromEntries(
  EQUIPMENT_TYPES.map(equipment => {
    const path = `/equipment/${equipment.id}`;
    return [path, unique([
      ...(CURATED_LEARNING_LINKS[path] ?? []),
      { label: `Load cost calculator for ${equipment.name.toLowerCase()}`, href: `/tools/load-profit-calculator?equipment=${equipment.id}` },
      ...(CROSS_LINKS[path] ?? []),
    ])];
  }),
);

export const LEARNING_LINKS: Record<string, ContentLink[]> = {
  ...Object.fromEntries([...Object.keys(CURATED_LEARNING_LINKS), ...Object.keys(CROSS_LINKS)].map(path => [path, unique(curatedLinks(path))])),
  ...equipmentLearningLinks,
};
