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

// Keep the service's equipment selected when a carrier starts a fee calculation.
const equipmentLearningLinks: Record<string, ContentLink[]> = Object.fromEntries(
  EQUIPMENT_TYPES.map(equipment => {
    const path = `/equipment/${equipment.id}`;
    const links = [
      ...(CURATED_LEARNING_LINKS[path] ?? []),
      { label: `Load cost calculator for ${equipment.name.toLowerCase()}`, href: `/tools/load-profit-calculator?equipment=${equipment.id}` },
    ];
    return [path, links.filter((link, index) => links.findIndex(item => item.href === link.href) === index)];
  }),
);

export const LEARNING_LINKS: Record<string, ContentLink[]> = {
  ...CURATED_LEARNING_LINKS,
  ...equipmentLearningLinks,
};
