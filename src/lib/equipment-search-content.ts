import { carrierQuestions } from './carrier-terms';
import type { ContentLink, ContentSection } from './dispatch-content';
import { HYPOTHETICAL_FLAT_WEEKLY_FEE, getDispatchRate, getDispatchRateLabel, getEquipmentFeeStatement, getFlatFeeBreakEven } from './dispatch-pricing';
import type { DispatchEquipment } from './dispatch-pricing';
import { ACTIVE_CARRIER_SUPPORT, SETUP_DESK_HOURS } from './constants';

const boxTruckExampleBillingBase = 2_000;
const boxTruckExampleFee = boxTruckExampleBillingBase * getDispatchRate('box-truck') / 100;
const boxTruckExampleRemainder = boxTruckExampleBillingBase - boxTruckExampleFee;
const dryVanExampleBillingBase = 2_000;
const dryVanExampleFee = dryVanExampleBillingBase * getDispatchRate('dry-van') / 100;
// Hypothetical trucks used only to show the payload arithmetic; they are not specifications.
const boxTruckExampleGvwr = 26_000;
const boxTruckExampleScaledWeight = 16_400;
const boxTruckExamplePayload = boxTruckExampleGvwr - boxTruckExampleScaledWeight;
const dryVanExampleEmptyWeight = 34_500;
// 23 CFR 658.17: Interstate gross weight limit, with 20,000 lb single axle and 34,000 lb tandem limits.
const FEDERAL_INTERSTATE_GROSS_LIMIT = 80_000;
const FEDERAL_SINGLE_AXLE_LIMIT = 20_000;
const FEDERAL_TANDEM_AXLE_LIMIT = 34_000;
// 49 CFR 383.91: Groups A and B start at a rating of 26,001 lb; Group A also needs a towed unit rated over 10,000 lb.
const CDL_RATING_THRESHOLD = 26_001;
const pounds = (value: number) => value.toLocaleString('en-US');
const dollarsAndCents = (value: number) => `$${value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
// The vans, hotshot combination and dump truck below are hypothetical. They exist only to show the
// arithmetic a carrier should repeat with its own labels and scale ticket; they are not specifications.
const PALLET_LONG_SIDE = 48;
const PALLET_SHORT_SIDE = 40;
const sprinterExampleFloorLength = 168;
const sprinterExampleWheelHousingWidth = 52;
const sprinterExamplePalletsTurned = Math.floor(sprinterExampleFloorLength / PALLET_SHORT_SIDE);
const sprinterExamplePalletsLongWay = Math.floor(sprinterExampleFloorLength / PALLET_LONG_SIDE);
const sprinterExampleLabelPayload = 3_800;
const sprinterExampleDriverAndGear = 350;
const sprinterExampleFreightPayload = sprinterExampleLabelPayload - sprinterExampleDriverAndGear;
const sprinterExamplePalletWeight = 900;
const cargoVanExampleLabelPayload = 3_000;
const cargoVanExampleDriver = 200;
const cargoVanExampleFittings = 150;
const cargoVanExampleGear = 100;
const cargoVanExampleFreightPayload = cargoVanExampleLabelPayload - cargoVanExampleDriver - cargoVanExampleFittings - cargoVanExampleGear;
const cargoVanExamplePostingWeight = 2_800;
const hotshotExampleTruckRating = 11_500;
const hotshotExampleTrailerRating = 14_000;
const hotshotExampleCombinedRating = hotshotExampleTruckRating + hotshotExampleTrailerRating;
const hotshotExampleTruckEmpty = 8_500;
const hotshotExampleTrailerEmpty = 5_400;
const hotshotExampleEmpty = hotshotExampleTruckEmpty + hotshotExampleTrailerEmpty;
const hotshotExampleUnderCombinedRating = hotshotExampleCombinedRating - hotshotExampleEmpty;
const hotshotExampleTrailerCapacity = hotshotExampleTrailerRating - hotshotExampleTrailerEmpty;
const hotshotExampleBillingBase = 2_000;
const hotshotExampleFee = hotshotExampleBillingBase * getDispatchRate('hotshot') / 100;
// One steer axle and one tandem: the most those two federal axle limits allow together.
const dumpExampleLegalGross = FEDERAL_SINGLE_AXLE_LIMIT + FEDERAL_TANDEM_AXLE_LIMIT;
const dumpExampleEmptyWeight = 26_500;
const dumpExamplePayload = dumpExampleLegalGross - dumpExampleEmptyWeight;
const dumpExampleTons = dumpExamplePayload / 2_000;
const dumpExampleTonRate = 9;
const dumpExampleDayGross = 1_000;
const dumpExampleDayFee = dumpExampleDayGross * getDispatchRate('dump-truck') / 100;
// Step deck height and weight checks. The deck heights, freight height and empty weight are
// made up for the arithmetic; the height limit is the low end of the range most states use.
const FEDERAL_WIDTH_LIMIT_INCHES = 102;
const stepDeckExampleHeightLimit = 13 * 12 + 6;
const stepDeckExampleFlatbedDeckHeight = 60;
const stepDeckExampleLowerDeckHeight = 40;
const stepDeckExampleFreightHeight = 118;
const stepDeckExampleDunnage = 4;
const stepDeckExampleOnFlatbed = stepDeckExampleFlatbedDeckHeight + stepDeckExampleFreightHeight;
const stepDeckExampleOnLowerDeck = stepDeckExampleLowerDeckHeight + stepDeckExampleFreightHeight;
const stepDeckExampleOnDunnage = stepDeckExampleOnLowerDeck + stepDeckExampleDunnage;
const stepDeckExampleRoomAboveLowerDeck = stepDeckExampleHeightLimit - stepDeckExampleLowerDeckHeight;
const stepDeckExampleEmptyWeight = 32_000;
const stepDeckExamplePayload = FEDERAL_INTERSTATE_GROSS_LIMIT - stepDeckExampleEmptyWeight;
const feetAndInches = (inches: number) => {
  const feet = Math.floor(inches / 12);
  const rest = inches % 12;
  return rest ? `${feet} feet ${rest} inches` : `${feet} feet`;
};
/** "Over by 16 inches", "Under by 4 inches" or "No margin left" against the example height limit. */
const againstHeightLimit = (loadedHeight: number) => {
  const difference = loadedHeight - stepDeckExampleHeightLimit;
  if (difference > 0) return `Over by ${difference} inches`;
  return difference < 0 ? `Under by ${-difference} inches` : 'No margin left';
};

/** The same comparison the box truck and dry van pages make, for any equipment type. */
function flatFeeComparison(equipment: DispatchEquipment, vehicle: string) {
  return `Comparing with a flat weekly plan? Divide the weekly amount by the percentage. A hypothetical plan at $${HYPOTHETICAL_FLAT_WEEKLY_FEE} a week costs the same as our ${getDispatchRateLabel(equipment)} fee at $${pounds(getFlatFeeBreakEven(equipment))} of weekly gross on loads we book. Below that figure the percentage costs less; above it the flat plan does. This is arithmetic for comparison, not a forecast of what a ${vehicle} will gross.`;
}
function flatFeeAnswer(equipment: DispatchEquipment, feeName: string, vehicle: string) {
  return `It depends on what the ${vehicle} grosses. Divide the weekly flat fee by the percentage to find the break even. Against a hypothetical flat plan of $${HYPOTHETICAL_FLAT_WEEKLY_FEE} a week, the ${getDispatchRateLabel(equipment)} ${feeName} fee costs less in any week with under $${pounds(getFlatFeeBreakEven(equipment))} of gross on loads we book, and more above it. Also compare what each fee is charged on and what it includes.`;
}
const COUNT_WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six'];
const countWord = (value: number) => COUNT_WORDS[value] ?? String(value);
const REGISTRATION_ANSWER = 'For hire interstate carriers need operating authority, and many brokers require an MC number whatever the vehicle size. A USDOT number is generally required for interstate commerce at 10,001 pounds rating or more. Check FMCSA’s guidance for your setup.';

function feeExampleTable(equipment: DispatchEquipment): NonNullable<ContentSection['table']> {
  const baseCents = 200_000;
  const feeCents = Math.round(baseCents * getDispatchRate(equipment) / 100);
  const dollars = (cents: number) => `$${(cents / 100).toLocaleString('en-US')}`;
  return {
    caption: 'Illustrative dispatch fee on a $2,000 agreed commission base',
    headers: ['Item', 'Amount'],
    rows: [
      ['Agreed example commission base', dollars(baseCents)],
      [`Dispatch fee at ${getDispatchRateLabel(equipment)}`, dollars(feeCents)],
      ['Revenue after dispatch fee, before operating costs', dollars(baseCents - feeCents)],
    ],
  };
}


// Equipment characteristics checked against manufacturer and agency references:
// https://www.maxonlift.com/products/product-selector?page=1
// https://www.utilitytrailer.com/trailer/4000d-x-composite/
// https://www.fontaineheavy-haul.com/pdfs/Xcalibur%20Drop%20R10.pdf
// https://www.aeroindustries.com/tarp-systems/aero-conestoga/
// https://www.fromtheroad.ford.com/content/dam/fordmediasite/us/en/library/2026/specs/2026_Ford_Transit_Specs.pdf
// https://www.fda.gov/food/food-safety-modernization-act-fsma/fsma-final-rule-sanitary-transportation-human-and-animal-food
// https://www.fmcsa.dot.gov/regulations/cargo-securement/cargo-securement-rules
// https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-383/subpart-A/section-383.5
//   (CDL vehicle groups: rating or actual weight, whichever is greater; placarded hazardous materials)
// https://www.ecfr.gov/current/title-23/chapter-I/subchapter-G/part-658/section-658.17
//   (Interstate gross, single axle and tandem axle weight limits; bridge formula)
// https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-383/subpart-F/section-383.91
//   (Group A: combination rated 26,001 lb or more with a towed unit rated over 10,000 lb;
//   Group B: single vehicle rated 26,001 lb or more; Group C: placarded hazardous materials)
// https://www.fmcsa.dot.gov/registration/do-i-need-usdot-number
//   (USDOT number for interstate commerce at 10,001 lb rating or more; some states also
//   require one for commercial vehicles that stay in state)
// https://ops.fhwa.dot.gov/Freight/publications/size_regs_final_rpt/index.htm
//   (no federal height requirement: states set height limits, most between 13 feet 6 inches
//   and 14 feet, with lower clearances on particular roads; 102 inch width on the National Network)
// The licence and registration wording on the van, hotshot and dump truck pages repeats the
// wording already used in the load guides (keyword-guides.ts), which carry these references.
// Examples below are dispatch review scenarios, not equipment specifications.
export const EQUIPMENT_SEARCH_ENHANCEMENTS: Record<string, {
  /** Shown before the page's own sections, for the step by step answer a visitor looks for first. */
  leadSections?: ContentSection[];
  sections: ContentSection[];
  faqs: { question: string; answer: string }[];
  related?: ContentLink[];
}> = {
  'box-truck': {
    sections: [
      {
        id: 'straight-truck-service-fit', title: 'Box truck and straight truck dispatch for owner operators and fleets',
        paragraphs: ['A posting that says “26-foot box truck with liftgate” still leaves an important question. Where does the receiver expect the driver to leave the freight? Ask whether the handoff is at the dock, curb or inside the building, and who provides the equipment and labor at each stop.', 'For example, suppose a posting lists two pallets for a curbside delivery. The receiver then asks the driver to take both pallets through a doorway. Tell the dispatcher before accepting the change. We ask the broker to confirm access, handling responsibility and any added pay in writing. You decide whether the revised job fits your truck and driver.'],
        table: { caption: 'Choose the box truck work you are prepared to accept', headers: ['Delivery arrangement', 'Details to confirm'], rows: [['Dock to dock', 'Dock access, truck compatibility and who loads and unloads'], ['Liftgate delivery', 'Handling unit fit, gate capability and unloading responsibility'], ['Inside or multiple stop delivery', 'Driver tasks, access, stop sequence and agreed compensation']] },
        links: [{ label: 'Review the rate confirmation before approving a change in delivery work', href: '/resources/rate-confirmation-checklist' }],
      },
      {
        id: '26-foot-booking-scenario', title: 'How box truck dispatch works and what it costs',
        paragraphs: ['Send your truck specifications, the ZIP code where you will be empty, your ready time and preferred lanes. We check freight dimensions, delivery work, appointments, compensation and empty miles, then send you the offer to approve. If your authority is new, ask which broker requirements apply before counting on that load.', `On a hypothetical $${boxTruckExampleBillingBase.toLocaleString('en-US')} agreed billing base, the ${getDispatchRateLabel('box-truck')} box truck dispatch fee is $${boxTruckExampleFee.toLocaleString('en-US')}. The remaining $${boxTruckExampleRemainder.toLocaleString('en-US')} is before fuel, maintenance, insurance, driver pay and other operating expenses. Confirm how fuel surcharge and accessorials are treated in your written billing terms.`, `Comparing with a flat weekly plan? Divide the weekly amount by the percentage. A hypothetical plan at $${HYPOTHETICAL_FLAT_WEEKLY_FEE} a week costs the same as our ${getDispatchRateLabel('box-truck')} fee at $${getFlatFeeBreakEven('box-truck').toLocaleString('en-US')} of weekly gross on loads we book. Below that figure the percentage costs less; above it the flat plan does. This is arithmetic for comparison, not a forecast of what a truck will gross.`],
        table: feeExampleTable('box-truck'),
        links: [{ label: 'Check broker requirements for a new carrier authority', href: '/resources/new-authority-broker-approval' }, { label: 'Check our broker screening and carrier review profiles', href: '/what-to-expect' }, { label: 'Truck dispatch fees: percentage and flat weekly pricing compared', href: '/resources/truck-dispatch-fees' }],
      },
      {
        id: 'box-truck-load-fit', title: 'Box truck load fit: nine checks before you approve a load',
        paragraphs: [
          'A posting can be the right weight and still not fit the truck. Before a load reaches you for approval, your dispatcher compares it with the measurements and equipment on your truck profile and asks the broker about anything the posting leaves out.',
          `Legal payload is the gross vehicle weight rating (GVWR) on the door label minus the truck’s scaled weight with the driver, fuel and equipment on board. In a hypothetical case, a truck rated ${boxTruckExampleGvwr.toLocaleString('en-US')} pounds that scales ${boxTruckExampleScaledWeight.toLocaleString('en-US')} pounds ready to work has ${boxTruckExamplePayload.toLocaleString('en-US')} pounds of payload. A 10,500 pound shipment does not fit that truck, even if it is only six pallets.`,
          'For pallet count, use the floor you measured. The most common pallet in US freight is 48 by 40 inches. In a hypothetical box with 24 feet (288 inches) of usable floor, turning the 48 inch side along the wall gives 6 rows of two, or 12 positions, and needs 80 inches of clear width. Turning the 40 inch side along the wall gives 7 rows of two, or 14 positions, and needs 96 inches. Weight, stacking limits and the door opening can reduce either count.',
        ],
        table: { caption: 'Load fit checks for a box truck or straight truck', headers: ['Check', 'What your dispatcher compares'], rows: [
          ['Inside dimensions', 'Usable length, width and height of the box against the freight’s piece dimensions'],
          ['Rear door clearance', 'Door opening width and height against the tallest and widest piece; a roll up door opens lower than the box ceiling'],
          ['Payload', 'GVWR on the door label minus scaled weight with driver, fuel and equipment'],
          ['Pallet dimensions', 'Pallet footprint, height and weight, and whether pallets can be stacked or turned'],
          ['Dock height', 'Whether the bed lines up with the pickup and delivery docks, or a ramp or liftgate is needed'],
          ['Liftgate', 'Rated capacity and platform size against the heaviest handling unit'],
          ['Pallet jack', 'Whether one is required, who supplies it and whether the liftgate can carry it loaded'],
          ['Delivery location', 'Dock, curbside, residential or inside delivery, with access limits and the appointment'],
          ['Driver assist', 'Loading, unloading or inside work asked of the driver, and the pay agreed in writing'],
        ] },
        links: [{ label: 'Box truck load search worksheet and availability brief', href: '/resources/how-to-find-box-truck-loads' }],
      },
      {
        id: 'non-cdl-box-truck-dispatch', title: 'Non CDL box truck dispatch: check the 26,000 pound rating',
        paragraphs: [
          `Rai Dispatch dispatches non CDL box trucks at the same published ${getDispatchRateLabel('box-truck')} fee. Whether the driver needs a commercial driver’s license depends on the gross vehicle weight rating on the door label, not the length of the box. A single truck rated 26,000 pounds or less does not need a CDL; one rated 26,001 pounds or more needs a Class B CDL. Hazardous materials that require placards need a CDL at any weight.`,
          'The federal rule looks at the rating or the actual weight, whichever is greater. A truck rated 26,000 pounds that is loaded past that weight is no longer a non CDL vehicle, so the liftgate, fuel and equipment all come out of the payload. Send the rating and a scale ticket and we search within the real number.',
          'A USDOT number, operating authority for interstate for hire freight, insurance and a DOT medical certificate can still apply without a CDL. The box truck startup guide lists the federal references.',
        ],
        links: [{ label: 'How to start a box truck business: registration, insurance and CDL rules', href: '/resources/how-to-start-a-box-truck-business' }],
      },
      {
        id: 'box-truck-detention-accessorials', title: 'Detention, layover and cancelled box truck loads',
        paragraphs: [
          'Box truck stops often mean waiting at a dock, a liftgate unload or a receiver who is not ready. Before you approve a load, we ask the broker which free time, detention, layover and truck order not used (TONU) terms apply, and check that they are written on the rate confirmation.',
          'If a delay happens, send your dispatcher the check in and release times. We help document arrival and departure times and request eligible detention or layover pay under the agreed load terms. Payment depends on those terms and the records, so we cannot promise that a request will be approved.',
        ],
        links: [
          { label: 'Detention, layover and TONU: the records to keep', href: '/resources/detention-layover-tonu-documentation' },
          { label: 'Verify a freight broker’s identity before sending documents', href: '/resources/verify-freight-broker-identity' },
        ],
      },
    ],
    faqs: [
      { question: 'Does Rai Dispatch specialize in box truck dispatch?', answer: `Yes. Rai Dispatch specializes in box truck dispatch for owner operators and small fleets, including 26 foot and other straight truck configurations. The published fee is ${getDispatchRateLabel('box-truck')}, with a dedicated dispatcher and free setup. Equipment fit, lanes and service scope are reviewed before starting.` },
      { question: 'Does Rai Dispatch offer 24/7 box truck dispatch support?', answer: `Yes. Rai Dispatch provides ${ACTIVE_CARRIER_SUPPORT}, including box truck owner operators and fleets. Your assigned dispatcher works with team backup coverage, and you receive the active load contact and escalation process during onboarding. New carrier setup desk hours are ${SETUP_DESK_HOURS}. Support availability does not guarantee loads, routes or revenue.` },
      { question: 'How do you find box truck loads for my truck?', answer: 'We search DAT, Truckstop and broker networks using your actual box dimensions, payload, liftgate and delivery capabilities, empty location and preferred area, then check each option before proposing it. You approve every load. Freight availability varies, so no route or load count is guaranteed.' },
      carrierQuestions.brokers,
      carrierQuestions.billing,
      carrierQuestions.cancellations,
      { question: 'Is straight truck dispatch the same as box truck dispatch?', answer: `In freight listings the two terms usually describe the same equipment: a truck with an enclosed cargo box on the same chassis as the cab. “Straight truck” is the broader term, so tell us the body type, dimensions and payload. Rai Dispatch reviews enclosed straight trucks under the box truck category at the published ${getDispatchRateLabel('box-truck')} fee.` },
      { question: 'Can my box truck accept a load posted for a dry van?', answer: 'Only if the responsible party and carrier confirm that the actual truck meets every shipment requirement. Do not substitute a straight truck merely because the freight seems small enough; loading access, payload, appointments and equipment acceptance still matter.' },
      { question: 'Is liftgate or inside delivery automatically included in a box truck booking?', answer: 'No. Confirm the requested work, equipment capability, unloading responsibility and compensation before approving the load. Tell the dispatcher which delivery tasks your operation accepts.' },
      { question: 'Do you dispatch non CDL box trucks?', answer: `Yes. Many 26 foot box trucks are rated at 26,000 pounds or less, so the driver does not need a CDL. We record the rating from the door label and search loads that fit the truck’s legal payload. The published box truck fee is ${getDispatchRateLabel('box-truck')}.` },
      { question: 'How many pallets fit in a 26 foot box truck?', answer: 'It depends on the floor you can use and the weight you can carry, so measure your own box. The most common pallet is 48 by 40 inches. With 24 feet of usable floor, 12 pallets fit with the 48 inch side along the wall, or 14 with the 40 inch side along the wall if the box is at least 96 inches wide inside. Payload often limits the load before floor space does.' },
      { question: 'Is a percentage fee or a flat weekly fee cheaper for a box truck?', answer: `It depends on what the truck grosses. Divide the weekly flat fee by the percentage to find the break even. Against a hypothetical flat plan of $${HYPOTHETICAL_FLAT_WEEKLY_FEE} a week, the ${getDispatchRateLabel('box-truck')} box truck fee costs less in any week with under $${getFlatFeeBreakEven('box-truck').toLocaleString('en-US')} of gross on loads we book, and more above it. Also compare what each fee is charged on and what it includes.` },
      { question: 'What if I can take only dock-to-dock box truck loads?', answer: 'Tell us which docks your truck can serve and whether the driver accepts any unloading work. We check the pickup and delivery facilities with the broker. If either stop requires a liftgate or driver handling outside your agreed scope, you can decline before booking.' },
    ],
    related: [{ label: 'Box truck load search worksheet', href: '/resources/how-to-find-box-truck-loads' }, { label: 'Dedicated dispatcher and 24/7 active carrier support', href: '/services/dedicated-dispatcher' }, { label: 'Regional or OTR dispatch planning', href: '/resources/local-vs-regional-vs-otr-trucking' }],
  },
  'dry-van': {
    sections: [
      {
        id: '53-foot-ftl-dispatch', title: '53 foot dry van dispatch for full truckload freight',
        paragraphs: ['A full truckload search should describe both the freight and the trailer the carrier can provide. Tell us whether your operation uses a 53 foot dry van or another configuration, then share the actual interior space, door opening and handling restrictions. Manufacturer options and the individual trailer matter more than a generic capacity chart.', 'We clarify whether the shipment reserves the trailer exclusively and whether any floor, trailer condition or loading requirement applies. A load can require exclusive use even when it leaves empty space. The carrier decides whether the complete requirements fit its equipment before we coordinate a booking.'],
        table: { caption: 'Different questions within a dry van booking', headers: ['Term or request', 'Question for the load review'], rows: [['Full truckload / exclusive use', 'What space and equipment are reserved for this shipment?'], ['Live loading or unloading', 'What appointment and handling time should the carrier plan?'], ['Drop and hook', 'What trailer exchange, access and return terms apply?']] },
        links: [{ label: 'Compare partial truckload and LTL before combining freight', href: '/resources/partial-truckload-vs-ltl' }],
      },
      {
        id: 'dry-van-load-search', title: 'How we search for dry van loads',
        paragraphs: ['Your dispatcher searches load boards and broker networks for full truckload van freight that matches the trailer profile, empty location and lanes you provide. We check each posting for weight, pallet count, appointment type and equipment requirements before it reaches you, so a proposal arrives as a complete decision instead of a headline rate.', 'Postings and broker offers change through the day, and no search can promise freight in a particular lane or week. If you also find loads yourself, tell the desk so one truck calendar is kept. Our dry van load search guide sets out the same screening questions for checking a posting on your own.'],
      },
      {
        id: 'dry-van-next-pickup', title: 'Plan the next pickup from the actual trailer release',
        paragraphs: ['A dry van delivery appointment tells you when the receiver expects the truck. To plan a reload, send your dispatcher the actual release time, the drive to the next shipper and how early that shipper requires check-in.', 'In this scheduling example, both facilities use Central time. The receiver releases the truck at 11:30 a.m. Paperwork and a trailer check take 30 minutes, and the next shipper is an hour away. The earliest estimated arrival is 1:00 p.m. If a 1:00 p.m. pickup requires check-in at 12:45 p.m., ask for a later appointment before approving the load.', 'If the receiver is still unloading, mark the release time as an estimate. Record check-in and release, notify the broker within the agreed deadline, and keep any unloading receipt with the load number. The rate confirmation sets the terms for a detention or reimbursement request.'],
        links: [
          { label: 'Check pickup terms on the rate confirmation', href: '/resources/rate-confirmation-checklist' },
          { label: 'Document waiting time, detention and unloading expenses', href: '/resources/detention-layover-tonu-documentation' },
        ],
      },
      {
        id: '53-foot-dry-van-load-fit', title: '53 foot dry van load fit: pallet positions and weight',
        paragraphs: [
          'Use your own trailer’s numbers. Send the interior length, width and height, the door type and opening, the floor condition and the scaled empty weight of the tractor and trailer with fuel and driver.',
          'Pallet positions are arithmetic on the floor. The most common pallet in US freight is 48 by 40 inches. Loaded two across with the 48 inch side along the wall, 13 rows take 624 inches (52 feet). A trailer with at least that much usable length and 80 inches of clear width holds 26 single stacked positions. Whether freight can be double stacked or turned is for the shipper’s instructions to say.',
          `Weight is a separate limit. Federal rules generally cap gross weight on the Interstate system at ${FEDERAL_INTERSTATE_GROSS_LIMIT.toLocaleString('en-US')} pounds, with 34,000 pounds on a tandem axle group and 20,000 pounds on a single axle. States can set other limits on their own roads. In a hypothetical case, a tractor and trailer that scale ${dryVanExampleEmptyWeight.toLocaleString('en-US')} pounds empty can carry ${(FEDERAL_INTERSTATE_GROSS_LIMIT - dryVanExampleEmptyWeight).toLocaleString('en-US')} pounds, if the axle weights also work.`,
        ],
        table: { caption: 'Load fit checks for a dry van', headers: ['Check', 'What your dispatcher compares'], rows: [
          ['Trailer length and door', 'Usable interior length and the swing or roll up door opening against the freight'],
          ['Pallet positions', 'Pallet footprint and count, and whether the freight can be stacked'],
          ['Weight', 'Shipment weight against the gross limit minus your scaled empty weight, and the axle limits'],
          ['Freight compatibility', 'Food grade, odor free, dry floor or trailer age requirements'],
          ['Securement', 'Straps, load bars or dunnage the shipper expects the carrier to supply'],
        ] },
      },
      {
        id: 'regional-vs-otr-dry-van', title: 'Regional or OTR dry van dispatch: what changes',
        paragraphs: ['Tell your dispatcher which pattern you run, because the search is different for each. Neither pattern comes with a promised lane or number of loads; the table shows what we plan around.'],
        table: { caption: 'How a regional and an OTR dry van search differ', headers: ['Planning point', 'Regional dry van', 'OTR dry van'], rows: [
          ['Search area', 'Loads that start and end inside the region you name', 'Lanes across several regions, planned one leg at a time'],
          ['Home time', 'Planned around the days you want the truck home', 'Planned around the date and place you want to return to'],
          ['Reloads', 'Shorter trips, so appointment times decide how many fit in a week', 'The delivery market matters more: check outbound freight before approving the load in'],
          ['Empty miles', 'Short deadheads repeat often, so add them up over the week', 'One long deadhead out of a weak market can change the whole trip rate'],
          ['What to tell us', 'Region boundary, daily start and finish limits and home days', 'States or lanes you do not run, time out and return date'],
        ] },
        links: [
          { label: 'Regional truck dispatch service', href: '/services/regional-dispatch' },
          { label: 'OTR and long haul dispatch service', href: '/services/otr-dispatch' },
        ],
      },
      {
        id: 'dry-van-dispatch-cost', title: 'How dry van dispatch works and what it costs',
        paragraphs: [
          'Send your trailer profile, the ZIP code where you will be empty, your ready time and preferred lanes. We check weight, pallet count, appointment type, compensation and empty miles, then send you the offer to approve. If your authority is new, ask which broker requirements apply before counting on that load.',
          `On a hypothetical $${dryVanExampleBillingBase.toLocaleString('en-US')} agreed billing base, the ${getDispatchRateLabel('dry-van')} dry van dispatch fee is $${dryVanExampleFee.toLocaleString('en-US')}. The remaining $${(dryVanExampleBillingBase - dryVanExampleFee).toLocaleString('en-US')} is before fuel, maintenance, insurance, driver pay and other operating expenses. Confirm how fuel surcharge and accessorials are treated in your written billing terms.`,
          `Comparing with a flat weekly plan? Divide the weekly amount by the percentage. A hypothetical plan at $${HYPOTHETICAL_FLAT_WEEKLY_FEE} a week costs the same as our ${getDispatchRateLabel('dry-van')} fee at $${getFlatFeeBreakEven('dry-van').toLocaleString('en-US')} of weekly gross on loads we book. Below that figure the percentage costs less; above it the flat plan does. This is arithmetic for comparison, not a forecast of what a truck will gross.`,
        ],
        table: feeExampleTable('dry-van'),
        links: [
          { label: 'Dispatch support for new authorities: documents and first loads', href: '/carriers/new-authorities' },
          { label: 'Check our broker screening and carrier review profiles', href: '/what-to-expect' },
          { label: 'Truck dispatch fees: percentage and flat weekly pricing compared', href: '/resources/truck-dispatch-fees' },
          { label: 'Dry van rate per mile: compare two offers on the whole trip', href: '/resources/dry-van-rate-per-mile' },
        ],
      },
      {
        id: 'dry-van-detention-lumpers', title: 'Detention and lumper fees: settle the terms before booking',
        paragraphs: [
          'Dry van delays usually come from live loading, a missed appointment window or a receiver that uses a lumper service to unload. Before you approve a load, we ask the broker for the free time, the detention rate, the lumper arrangement and how a reschedule is handled, and check that they are written on the rate confirmation.',
          'If the receiver requires a lumper, ask who pays and how the driver receives the payment or reimbursement, then keep the receipt with the load number. We help document arrival and departure times and request eligible detention or layover pay under the agreed load terms. Payment depends on those terms and the records, so we cannot promise that a request will be approved.',
        ],
      },
    ],
    faqs: [
      { question: 'How do you find dry van loads for my truck?', answer: 'We search DAT, Truckstop and broker networks using your trailer profile, empty location, available time and preferred lanes, then screen each option before proposing it. You approve every load. Freight availability varies, so no lane or load count is guaranteed.' },
      carrierQuestions.brokers,
      carrierQuestions.billing,
      carrierQuestions.cancellations,
      { question: 'Does a full truckload have to fill all the space in my dry van?', answer: 'No. A shipment can reserve the trailer or require exclusive use without filling it. Check the written terms before considering any additional freight.' },
      { question: 'Can I request live load work and decline trailer drop arrangements?', answer: 'Yes. Tell us which arrangements your operation accepts. We use those preferences in the search, while the availability of suitable freight determines which loads can be proposed.' },
      { question: 'Can a new authority get dry van dispatch?', answer: `Yes. We apply to brokers that accept new authorities and search loads for your 53 foot dry van while your authority builds history. Some brokers set a minimum authority age, so early options can be narrower. The published dry van fee is ${getDispatchRateLabel('dry-van')}.` },
      { question: 'How many pallets fit in a 53 foot dry van?', answer: 'Twenty six standard 48 by 40 inch pallets fit single stacked when they are loaded two across in 13 rows, which takes 52 feet of usable floor. Measure your own trailer, and check the shipment weight against your scaled empty weight and the axle limits, because weight can limit the load before floor space does.' },
      { question: 'Do you help with detention and lumper fees on dry van loads?', answer: 'Yes, within the load terms. Before booking we ask the broker for the free time, detention rate and lumper arrangement and check they are on the rate confirmation. After a delay we help document arrival and departure times and request eligible detention or layover pay. Payment depends on the agreed terms and records and is not guaranteed.' },
      { question: 'Is a percentage fee or a flat weekly fee cheaper for a dry van?', answer: `It depends on what the truck grosses. Divide the weekly flat fee by the percentage to find the break even. Against a hypothetical flat plan of $${HYPOTHETICAL_FLAT_WEEKLY_FEE} a week, the ${getDispatchRateLabel('dry-van')} dry van fee costs less in any week with under $${getFlatFeeBreakEven('dry-van').toLocaleString('en-US')} of gross on loads we book, and more above it. Also compare what each fee is charged on and what it includes.` },
      { question: 'Can I find my own dry van loads while using a dispatcher?', answer: 'Yes. Tell your dispatcher which load you are reviewing before either of you books the truck. Once you commit, send the pickup and delivery appointments and your next estimated availability. Rai Dispatch charges its fee on loads it books for you.' },
    ],
    related: [{ label: 'Full truckload and partial load booking', href: '/services/load-booking' }, { label: 'Reduce deadhead between loads', href: '/resources/reduce-deadhead-miles' }, { label: 'Fuel surcharge calculation guide', href: '/resources/fuel-surcharge-calculation-for-carriers' }, { label: 'How to choose a truck dispatcher', href: '/resources/how-to-choose-a-truck-dispatcher' }, { label: 'How semi truck dispatch works for owner operators', href: '/resources/semi-truck-dispatch-for-owner-operators' }],
  },
  reefer: {
    sections: [
      {
        id: 'refrigerated-load-brief', title: 'Refrigerated dispatch with one clear instruction record',
        paragraphs: ['Reefer freight should arrive at the driver with a consistent set of instructions. We help collect the commodity, written temperature requirements, operating mode, preparation needs and appointment details into the booking discussion. The carrier confirms the unit’s suitability and how the shipment will be handled.', 'If a rate confirmation and a later message disagree, the useful next step is a correction from the authorized party. We flag the difference and communicate the resolved version to the carrier. We do not choose a temperature from a commodity name or assume instructions from a previous load apply to the next shipment.'],
        table: { caption: 'Keep refrigerated load instructions aligned', headers: ['Information', 'What the carrier needs'], rows: [['Temperature and mode', 'One clear written requirement from the authorized party'], ['Trailer preparation', 'Confirmed cleaning, readiness and any precooling instructions'], ['Updates and exceptions', 'Named contacts and the required reporting process']] },
      },
      {
        id: 'reefer-multi-stop-fit', title: 'Compare a single delivery with a multi stop reefer trip',
        paragraphs: ['A multi stop reefer proposal adds more than mileage. Each receiving appointment, unloading process and remaining shipment needs to fit the plan. We ask about the complete stop sequence and written handling instructions before presenting the load for approval.', 'For instance, a delayed first receiver may affect a later appointment and the truck’s next available day. The dispatcher needs the actual update, while the carrier assesses the operational requirements. Agreed changes should reach everyone working from the original schedule, including the driver and the next booking contact.', `Our reefer dispatch fee is ${getDispatchRateLabel('reefer')}, with the billing base confirmed in the agreement. When comparing loads, include preparation, refrigeration expenses, waiting and the realistic empty time. The reefer temperature checklist gives a detailed worksheet for your first call; the detention guide explains which records to organize when delays lead to a request for additional compensation.`],
      },
    ],
    faqs: [
      { question: 'Can I limit reefer dispatch to single stop loads?', answer: 'Yes. Tell us your stop, appointment and handling preferences before the search. Restrictions can narrow available options, but a multi stop proposal is not accepted without carrier approval.' },
      { question: 'What happens if reefer instructions change after booking?', answer: 'Share the change promptly and obtain clear written instructions from the authorized party. The carrier must review the revised requirement, and the driver needs the current version before relying on it.' },
    ],
    related: [{ label: 'Reefer temperature and booking worksheet', href: '/resources/reefer-load-temperature-checklist' }, { label: 'Detention and layover records', href: '/resources/detention-layover-tonu-documentation' }],
  },
  flatbed: {
    sections: [
      {
        id: 'flatbed-job-comparison', title: 'Flatbed load search based on the work at each site',
        paragraphs: ['Flatbed dispatch is more useful when the proposal explains what the driver will do at pickup and delivery. We ask about piece dimensions, loading equipment, access and protection requirements alongside the rate. Tell us whether your operation accepts tarping, additional stops or particular loading environments.', 'Two jobs with the same route can involve different work. One may load quickly at a prepared yard; another may depend on a crane appointment or access to a construction site. We collect those details so your decision includes the time and tasks the trip will actually require.'],
        table: { caption: 'Compare flatbed proposals using the same questions', headers: ['Part of the job', 'Confirm before approval'], rows: [['Loading and unloading', 'Method, responsible party, appointment and site access'], ['Cargo protection', 'Required coverage and the carrier’s suitable equipment'], ['Extra work', 'Stops, handling, waiting and written compensation terms']] },
      },
      {
        id: 'flatbed-change-control', title: 'Recheck the load when the shipper changes the details',
        paragraphs: ['A cargo change can invalidate an earlier fit review. If a piece becomes longer, heavier or differently packaged, ask for the updated information before relying on the original booking. The carrier needs to reassess deck space, loading, protection and securement for the actual shipment.', 'We coordinate the clarification and any approved changes to the written terms. A dispatcher’s task is to keep the information and people aligned; the carrier and driver decide whether the load can be moved safely with their equipment. Keep the revised instructions accessible instead of leaving the driver to reconcile several messages at the gate.', `The published flatbed dispatch fee is ${getDispatchRateLabel('flatbed')}. We discuss the billing base and scope before starting, including how approved accessorials are treated. Use our flatbed and tarping guide for a detailed review worksheet, then bring your actual deck, gear, accepted commodities and lane preferences to the service fit conversation.`],
      },
    ],
    faqs: [
      { question: 'Can I choose flatbed loads based on the loading method?', answer: 'Yes. Share the methods and facilities your operation can handle. The pickup and delivery arrangements must be confirmed for each shipment; an open deck alone does not establish compatibility.' },
      { question: 'What if the actual flatbed cargo differs from the booking details?', answer: 'Report the difference and obtain carrier review of the updated dimensions, weight and handling. Any necessary change to the load terms should be confirmed with the responsible party before proceeding on that basis.' },
    ],
    related: [{ label: 'Flatbed load and tarping checklist', href: '/resources/flatbed-load-tarping-checklist' }, { label: 'Review the rate confirmation', href: '/resources/rate-confirmation-checklist' }],
  },
  'power-only': {
    sections: [
      {
        id: 'power-only-move-types', title: 'Power only dispatch for loaded and empty trailer moves',
        paragraphs: ['Tell us which trailer arrangements your tractor operation accepts. A loaded trailer move, empty reposition and live load job can have different release procedures and remaining obligations. We clarify the actual assignment before comparing its compensation with other power only freight.', 'The proposal should identify the trailer, pickup readiness, gate requirements and where responsibility ends under the arrangement. If the trailer is not ready when the tractor arrives, the next step depends on verified instructions from the responsible party. A listing category does not establish access to a trailer pool or permission to substitute equipment.'],
        table: { caption: 'Clarify the type of power only work', headers: ['Arrangement', 'Details that need their own review'], rows: [['Loaded trailer move', 'Correct trailer, release status, delivery and final handoff'], ['Empty trailer reposition', 'Pickup condition, destination, deadline and acceptance record'], ['Trailer used for a live load', 'Loading time, use terms and the required return process']] },
      },
      {
        id: 'tractor-next-availability', title: 'Make the next booking from the tractor’s final obligation',
        paragraphs: ['The cargo delivery can finish before the power only job is complete. A trailer return, yard check in or another required move may still occupy the tractor. We include the known remaining work when discussing the next load so a delivery time is not mistaken for full availability.', 'For example, a trailer that must return to a different yard can leave the tractor farther from the next pickup than the receiver address suggests. Ask whether the yard will be open, what release record is needed and how any changed return instructions will be confirmed. Review agreement and insurance questions with the appropriate carrier adviser.', `Power only dispatch is ${getDispatchRateLabel('power-only')} under our published schedule. Confirm the revenue base and included work before starting. The trailer handoff guide below provides a complete pickup to return worksheet and a mileage example you can use when comparing actual proposals.`],
      },
    ],
    faqs: [
      { question: 'Can power only dispatch include an empty trailer reposition?', answer: 'A suitable empty move can be reviewed within the agreed service scope. Confirm trailer identity, condition, release, destination, responsibility and compensation before approving it.' },
      { question: 'Can I book my next load immediately after the cargo delivery?', answer: 'Only after accounting for any remaining trailer obligations and the driver’s actual availability. A required return or release may determine when and where the tractor is ready again.' },
    ],
    related: [{ label: 'Power only trailer handoff checklist', href: '/resources/power-only-trailer-interchange-checklist' }, { label: 'Backhaul and reload dispatch', href: '/services/backhaul-dispatch' }],
  },
  'step-deck': {
    leadSections: [
      {
        id: 'how-step-deck-dispatch-works', title: 'How step deck dispatch works, step by step',
        paragraphs: ['Step deck dispatch starts with the trailer, because two deck lengths and two deck heights decide which freight can be proposed at all. Each load we book then follows the same steps, and you approve it before anything is confirmed.'],
        table: { caption: 'Step deck dispatch from trailer profile to delivery', headers: ['Step', 'What happens'], rows: [
          ['1. Trailer profile', 'You send the upper and lower deck lengths and heights, the scaled empty weight, any ramps or load levelers, and the chains, straps and tarps you carry.'],
          ['2. Scope and lanes', 'You tell us the commodities you accept, the states you run and whether you take permit loads. We confirm whether we can support the operation before you sign an agreement.'],
          ['3. Search and screening', 'We look for step deck and drop deck freight and ask for the dimensions and weight of each piece, how it loads, and the tarp and securement requirements.'],
          ['4. Your decision', 'You see the rate, every stop, known empty miles and requirements, then accept or decline. The carrier and driver decide how the load is secured.'],
          ['5. Booking and follow up', 'We confirm the rate confirmation, keep the broker updated through delivery and help with the paperwork for your invoice.'],
        ] },
        links: [{ label: 'How to find flatbed and step deck loads', href: '/resources/how-to-find-flatbed-loads' }],
      },
    ],
    sections: [
      {
        id: 'step-deck-loaded-height', title: 'Will it clear? Add the deck height to the freight height',
        paragraphs: [
          'The reason to send a step deck is height. The lower deck sits closer to the ground than a flatbed deck, so the same machine rides lower. Whether that is enough is a sum: the deck height, plus any dunnage under the freight, plus the freight height, compared with the height limit in every state on the route and the clearances along it.',
          `Height limits are set by the states, not by a federal rule. Most fall between 13 feet 6 inches and 14 feet, and particular roads have lower clearances. The example below uses ${feetAndInches(stepDeckExampleHeightLimit)}, the low end of that range, in place of a real route limit.`,
          `Take a made up machine ${stepDeckExampleFreightHeight} inches tall (${feetAndInches(stepDeckExampleFreightHeight)}). On a hypothetical flatbed deck ${stepDeckExampleFlatbedDeckHeight} inches off the ground, the load stands ${stepDeckExampleOnFlatbed} inches, or ${feetAndInches(stepDeckExampleOnFlatbed)}. That is over the limit by ${stepDeckExampleOnFlatbed - stepDeckExampleHeightLimit} inches. On a hypothetical lower deck ${stepDeckExampleLowerDeckHeight} inches off the ground, it stands ${stepDeckExampleOnLowerDeck} inches, or ${feetAndInches(stepDeckExampleOnLowerDeck)}, which is under by ${stepDeckExampleHeightLimit - stepDeckExampleOnLowerDeck} inches.`,
          `That margin is small: ${countWord(stepDeckExampleDunnage)} inches of dunnage under the machine would use all of it (${stepDeckExampleLowerDeckHeight} + ${stepDeckExampleDunnage} + ${stepDeckExampleFreightHeight} = ${stepDeckExampleOnDunnage} inches). So ask for the height of the freight as it will ride, measure your own decks, and measure the loaded height before leaving the shipper. These deck heights are invented for the arithmetic. They are not trailer specifications.`,
          `The lower deck only helps a piece that fits on it. On this made up trailer, a limit of ${feetAndInches(stepDeckExampleHeightLimit)} leaves ${stepDeckExampleRoomAboveLowerDeck} inches (${feetAndInches(stepDeckExampleRoomAboveLowerDeck)}) above the lower deck for freight and dunnage, and only along the length of that deck. A piece that has to sit on the upper deck gains nothing.`,
        ],
        table: { caption: `The same hypothetical machine on two decks, against a limit of ${feetAndInches(stepDeckExampleHeightLimit)}`, headers: ['Where the machine sits', 'Loaded height', 'Result'], rows: [
          ['Flatbed deck', `${stepDeckExampleFlatbedDeckHeight} + ${stepDeckExampleFreightHeight} = ${stepDeckExampleOnFlatbed} inches (${feetAndInches(stepDeckExampleOnFlatbed)})`, againstHeightLimit(stepDeckExampleOnFlatbed)],
          ['Step deck, lower deck', `${stepDeckExampleLowerDeckHeight} + ${stepDeckExampleFreightHeight} = ${stepDeckExampleOnLowerDeck} inches (${feetAndInches(stepDeckExampleOnLowerDeck)})`, againstHeightLimit(stepDeckExampleOnLowerDeck)],
          [`Lower deck with ${stepDeckExampleDunnage} inches of dunnage`, `${stepDeckExampleLowerDeckHeight} + ${stepDeckExampleDunnage} + ${stepDeckExampleFreightHeight} = ${stepDeckExampleOnDunnage} inches (${feetAndInches(stepDeckExampleOnDunnage)})`, againstHeightLimit(stepDeckExampleOnDunnage)],
        ] },
        links: [{ label: 'How to find flatbed and step deck loads: height, width and permit questions', href: '/resources/how-to-find-flatbed-loads' }],
      },
      {
        id: 'step-deck-width-and-weight', title: 'Width and weight: the other two checks before a load is called legal',
        paragraphs: [
          `Height is one of three checks. The federal width limit on the National Network is ${FEDERAL_WIDTH_LIMIT_INCHES} inches (8.5 feet), so ask for the widest point of the freight, not the width of its base. Wider freight needs oversize permits and may need escorts.`,
          `For weight, start with the gross figure. Federal rules generally cap weight on the Interstate system at ${pounds(FEDERAL_INTERSTATE_GROSS_LIMIT)} pounds gross, ${pounds(FEDERAL_TANDEM_AXLE_LIMIT)} pounds on a tandem axle group and ${pounds(FEDERAL_SINGLE_AXLE_LIMIT)} pounds on a single axle, and states can set other limits on their own roads. In a hypothetical case, a tractor and step deck that scale ${pounds(stepDeckExampleEmptyWeight)} pounds empty have ${pounds(stepDeckExamplePayload)} pounds left under that gross limit.`,
          'Gross weight is not the whole answer for one heavy piece. Where the machine sits on the deck decides how much of its weight each axle group carries, so a load can be legal on gross weight and still be over on one axle group. Ask for the weight of the heaviest piece and where it has to sit, and scale the loaded truck.',
          'A load that fails any of the three checks is a permit load. Permits and escorts are a separate cost and a separate decision, and they are not automatically included in dispatch. Tell us in your trailer profile whether you take permit loads at all.',
        ],
        table: { caption: 'Three checks before a step deck load is treated as legal', headers: ['Check', 'Compare'], rows: [
          ['Height', 'Deck height plus dunnage plus freight height, against each state limit and the clearances on the route'],
          ['Width', `The widest point of the freight, against ${FEDERAL_WIDTH_LIMIT_INCHES} inches`],
          ['Weight', 'Scaled gross and axle weights, against the limits for the roads on the route'],
        ] },
        links: [{ label: 'Open deck load preparation checklist', href: '/resources/flatbed-load-tarping-checklist' }],
      },
      {
        id: 'step-deck-dispatch-cost', title: 'Percentage or flat weekly fee for a step deck',
        paragraphs: [
          `${getEquipmentFeeStatement('step-deck')} The example below assumes a $2,000 agreed commission base. Your agreement states how tarp pay, stop pay and detention count toward that base.`,
          flatFeeComparison('step-deck', 'step deck'),
        ],
        table: feeExampleTable('step-deck'),
        links: [{ label: 'Truck dispatch fees: percentage and flat weekly pricing compared', href: '/resources/truck-dispatch-fees' }],
      },
      {
        id: 'step-deck-versus-flatbed', title: 'Step deck versus flatbed: compare the usable loading plan',
        paragraphs: ['When a shipment is described as either flatbed or step deck freight, ask what the cargo actually needs. A step deck has distinct deck areas, so the total trailer length does not describe one uninterrupted loading surface. Share the usable upper and lower deck dimensions and explain where the carrier expects each piece to sit.', 'A lower deck can change the loaded height calculation, but cargo fit still depends on the actual trailer, piece dimensions, loading method and route. We collect the information for carrier review instead of treating the equipment name as a promise that the shipment will fit.'],
        table: { caption: 'Questions when comparing an open deck equipment request', headers: ['Fit question', 'Information to provide'], rows: [['Usable length', 'The deck segment each piece needs, not only total trailer length'], ['Loaded height', 'Actual deck height, cargo dimensions and carrier reviewed route limits'], ['Loading method', 'Access, ramps or facility equipment and the intended placement']] },
      },
      {
        id: 'step-deck-piece-layout', title: 'Review multi piece freight before combining deck space',
        paragraphs: ['Suppose a load contains a long machine and several separate crates. Adding their lengths together does not establish that they fit a step deck. The carrier needs the dimensions and placement of each item, the loading order, access for unloading and a workable securement plan.', 'The same care applies when considering a partial load beside another shipment. Remaining space must be usable for the particular cargo, and the complete route and written terms must allow the combination. Tell your dispatcher about equipment such as ramps or load levelers without assuming their presence makes every arrangement acceptable.', `Our step deck dispatch fee is ${getDispatchRateLabel('step-deck')}, with service availability and specialized requirements reviewed before onboarding. Send a clear trailer profile, accepted commodities and preferred lanes. The flatbed load checklist can help organize the cargo questions, while the partial load guide covers the separate approval and stop order decisions.`],
      },
    ],
    faqs: [
      { question: 'Why do you need both deck lengths for step deck dispatch?', answer: 'Cargo must fit the usable segment where it will be placed. Total trailer length alone does not show the uninterrupted space, height or loading access available for a particular piece.' },
      { question: 'Can a step deck carry machinery and separate crates on the same load?', answer: 'That requires review of every piece, placement, loading and unloading access, securement, capacity and the written shipment terms. The carrier must approve the complete arrangement.' },
      { question: 'How do you find step deck loads?', answer: 'We start with a review of your trailer, the commodities you accept and your lanes. If we can support the operation, we search load boards and broker postings for step deck and drop deck freight that fits your deck profile, and screen each load for dimensions, loading method, tarps and securement before proposing it. You approve every load. Freight availability varies, so no lane or load count is guaranteed.' },
      { question: 'How tall can freight be on a step deck?', answer: `It depends on your lower deck height and the route. Add the deck height, any dunnage and the freight height, then compare the total with the height limit in each state on the route and the clearances along it. States set height limits, and most fall between 13 feet 6 inches and 14 feet. On a hypothetical lower deck ${stepDeckExampleLowerDeckHeight} inches off the ground, a limit of ${feetAndInches(stepDeckExampleHeightLimit)} leaves ${stepDeckExampleRoomAboveLowerDeck} inches (${feetAndInches(stepDeckExampleRoomAboveLowerDeck)}) for freight and dunnage.` },
      { question: 'How much weight can a step deck carry?', answer: `Subtract your scaled empty weight from the legal gross weight, then check the axle weights. Federal rules generally cap gross weight on the Interstate system at ${pounds(FEDERAL_INTERSTATE_GROSS_LIMIT)} pounds. A hypothetical tractor and step deck that scale ${pounds(stepDeckExampleEmptyWeight)} pounds empty have ${pounds(stepDeckExamplePayload)} pounds left under that limit. Where a heavy piece sits can still put one axle group over, so use your own scale tickets.` },
      { question: 'Is a step deck the same as a drop deck?', answer: 'Yes. Both names describe a trailer with a short upper deck over the fifth wheel and a longer, lower main deck. Brokers use either name in postings. A double drop or lowboy trailer is a different design with a still lower well, and we review that equipment separately.' },
      { question: 'Do step deck loads need tarps?', answer: 'It depends on the commodity and the shipper. We ask whether a tarp is required, which type and whether tarp pay is offered, so you can weigh it before you approve the load. Tarp terms belong on the rate confirmation. List the tarps you carry in your trailer profile.' },
      { question: 'Is a percentage fee or a flat weekly fee cheaper for a step deck?', answer: flatFeeAnswer('step-deck', 'step deck', 'truck') },
    ],
    related: [{ label: 'Open deck cargo and loading checklist', href: '/resources/flatbed-load-tarping-checklist' }, { label: 'Partial load planning and approval', href: '/resources/partial-truckload-vs-ltl' }, { label: 'Hotshot dispatch for smaller open deck loads', href: '/equipment/hotshot' }, { label: 'Truck dispatch fees compared', href: '/resources/truck-dispatch-fees' }],
  },
  hotshot: {
    leadSections: [
      {
        id: 'how-hotshot-dispatch-works', title: 'How hotshot dispatch works, step by step',
        paragraphs: ['Hotshot dispatch starts with the ratings on your truck and trailer, because they decide which loads can be proposed at all. Each load we book then follows the same steps, and you approve it before anything is confirmed.'],
        table: { caption: 'Hotshot dispatch from setup to delivery', headers: ['Step', 'What happens'], rows: [
          ['1. Setup profile', 'You send the truck and trailer ratings, scaled empty weight, deck length and type, securement gear and whether the driver holds a CDL.'],
          ['2. Availability', 'You tell us where the trailer is empty, when the driver is ready and the states or radius you will run.'],
          ['3. Search and screening', 'We look for full and partial open deck freight and check the commodity, dimensions, weight, loading method and securement against your profile.'],
          ['4. Your decision', 'You see the rate, every stop, known empty miles and requirements, then accept or decline.'],
          ['5. Booking and follow up', 'We confirm the rate confirmation, keep the broker updated through delivery and help with the paperwork for your invoice.'],
        ] },
        links: [{ label: 'Hotshot load planning checklist', href: '/resources/hotshot-load-planning-checklist' }],
      },
    ],
    sections: [
      {
        id: 'non-cdl-hotshot-dispatch', title: `Non CDL hotshot dispatch: where the ${pounds(CDL_RATING_THRESHOLD)} pound line sits`,
        paragraphs: [
          `Federal rules classify a combination as Group A when its gross combination weight rating is ${pounds(CDL_RATING_THRESHOLD)} pounds or more and the towed trailer’s rating is more than 10,000 pounds. Driving that combination requires a Class A CDL. The rule uses the rating or the actual weight, whichever is greater, so a light load on a heavier rated trailer does not make the setup non CDL.`,
          `In a hypothetical non CDL setup, a pickup rated ${pounds(hotshotExampleTruckRating)} pounds pulls a gooseneck rated ${pounds(hotshotExampleTrailerRating)} pounds. The ratings add up to ${pounds(hotshotExampleCombinedRating)} pounds, under the line. If the truck’s certification label shows a higher combination rating, that figure applies instead. The truck and trailer scale ${pounds(hotshotExampleEmpty)} pounds empty with driver, fuel and gear, which leaves ${pounds(hotshotExampleUnderCombinedRating)} pounds under the combined rating.`,
          `The trailer sets a lower limit in this example. It is rated ${pounds(hotshotExampleTrailerRating)} pounds and weighs ${pounds(hotshotExampleTrailerEmpty)} pounds empty, so it can carry no more than ${pounds(hotshotExampleTrailerCapacity)} pounds. Axle and tire ratings, and the weight the hitch puts on the truck, can lower the figure again. Use the lowest number.`,
          'Tell us whether the driver holds a CDL and send both rating labels with a scale ticket. We compare the posted weight of each load with the payload you give us before it is proposed. You remain responsible for your licence and operating obligations. For interstate commerce, FMCSA generally requires a USDOT number for vehicles or combinations rated 10,001 pounds or more, and for hire carriers need operating authority.',
        ],
        table: { caption: 'Non CDL hotshot checks before a load is proposed', headers: ['Check', 'Why it matters'], rows: [
          ['Truck and trailer ratings added together', `${pounds(CDL_RATING_THRESHOLD)} pounds or more with a trailer rated over 10,000 pounds is a Class A combination`],
          ['Scaled empty weight', 'What is left under the ratings is the most a load can weigh'],
          ['Trailer, axle and tire ratings', 'The lowest rating sets the real limit'],
          ['Weight on the posting and rate confirmation', 'A load that takes the actual weight past 26,000 pounds changes the licence requirement'],
        ] },
        links: [
          { label: 'How to find hotshot loads: ratings, licence and FMCSA references', href: '/resources/how-to-find-hotshot-loads' },
          { label: 'Dispatch support for new authorities', href: '/carriers/new-authorities' },
        ],
      },
      {
        id: 'hotshot-dispatch-cost', title: 'What hotshot dispatch costs',
        paragraphs: [
          `On a hypothetical $${pounds(hotshotExampleBillingBase)} agreed billing base, the ${getDispatchRateLabel('hotshot')} hotshot dispatch fee is $${pounds(hotshotExampleFee)}. The remaining $${pounds(hotshotExampleBillingBase - hotshotExampleFee)} is before fuel, maintenance, insurance and other operating expenses. Confirm how fuel surcharge and accessorials are treated in your written billing terms.`,
          flatFeeComparison('hotshot', 'truck'),
        ],
        table: feeExampleTable('hotshot'),
        links: [{ label: 'Truck dispatch fees: percentage and flat weekly pricing compared', href: '/resources/truck-dispatch-fees' }],
      },
      {
        id: 'hotshot-trip-choice', title: 'Compare a single hotshot load with a partial load sequence',
        paragraphs: ['A hotshot search can consider a single shipment or a proposed sequence of compatible partial loads. The useful comparison is the entire trip: confirmed compensation, all stops, known empty miles, loading work and delivery timing. A second piece is an option to evaluate, not automatic extra revenue.', 'We present the additional work with the load details so the carrier can decide whether the combination is worthwhile. The first shipment’s restrictions and appointments remain part of that decision. Space left on the trailer does not cancel an exclusive use requirement or make an extra stop fit the driver’s schedule.'],
        table: { caption: 'Compare two hotshot booking approaches', headers: ['Approach', 'Decision to make'], rows: [['One shipment', 'Does the full route and timing work on the confirmed compensation?'], ['Multiple partials', 'Do written permissions, cargo access, capacity and all appointments work together?'], ['Possible reload', 'Is the current trip acceptable while the return opportunity remains unconfirmed?']] },
      },
      {
        id: 'hotshot-small-fleet-coordination', title: 'Keep each hotshot truck and trailer combination distinct',
        paragraphs: ['If you operate more than one hotshot truck, send a separate profile and availability for each combination. Different trailers, gear, loading access and driver schedules can produce different load matches. A proposal approved for one setup should not be transferred to another without review.', 'For example, a truck change before pickup may alter available deck space or loading capability. Tell the desk early, confirm the revised specifications and obtain the necessary carrier and booking party approval. Keeping the load reference tied to the actual assigned equipment helps prevent a familiar trailer description from hiding an important change.', `Hotshot dispatch is ${getDispatchRateLabel('hotshot')} under the published fee schedule. Confirm the billing base, covered trucks and load approval contacts in the agreement. Our hotshot planning guide contains the detailed equipment worksheet; the service agreement checklist helps a multi truck operation assign responsibilities before the first search.`],
      },
    ],
    faqs: [
      { question: 'Can you review a full trip plan instead of only individual hotshot rates?', answer: 'Yes. Share the planned stops, confirmed loads, known empty miles and home time needs. Keep unbooked opportunities separate so the comparison does not assume revenue that is not confirmed.' },
      { question: 'Can I swap a different hotshot truck onto an approved load?', answer: 'Any equipment change needs a fresh fit and acceptance review. Update the actual truck and trailer details, driver availability and required approvals before relying on the original booking.' },
      { question: 'How do you find hotshot loads?', answer: 'We search load boards and broker postings for full and partial open deck freight that fits your deck, ratings, empty location and ready time, then screen each load before proposing it. You approve every load. Freight availability varies, so no lane or load count is guaranteed.' },
      { question: 'What makes a hotshot setup non CDL?', answer: `Its ratings. A combination needs a Class A CDL when its gross combination weight rating is ${pounds(CDL_RATING_THRESHOLD)} pounds or more and the trailer is rated over 10,000 pounds, and the rule uses the rating or the actual weight, whichever is greater. A non CDL setup stays under that line. Check the labels on your truck and trailer.` },
      { question: 'How much weight can a non CDL hotshot haul?', answer: `Whatever is left under the ratings after the scaled empty weight, and never more than the trailer’s own rating allows. In a hypothetical setup rated ${pounds(hotshotExampleCombinedRating)} pounds combined that scales ${pounds(hotshotExampleEmpty)} pounds empty, ${pounds(hotshotExampleUnderCombinedRating)} pounds is left under the combined rating, but a ${pounds(hotshotExampleTrailerRating)} pound trailer that weighs ${pounds(hotshotExampleTrailerEmpty)} pounds empty can carry no more than ${pounds(hotshotExampleTrailerCapacity)} pounds. Use your own labels and scale ticket.` },
      { question: 'Is a percentage fee or a flat weekly fee cheaper for a hotshot?', answer: flatFeeAnswer('hotshot', 'hotshot', 'truck') },
    ],
    related: [{ label: 'Hotshot load planning worksheet', href: '/resources/hotshot-load-planning-checklist' }, { label: 'Dispatch service agreement checklist', href: '/resources/truck-dispatch-service-agreement-checklist' }, { label: 'Dispatch support for new authorities', href: '/carriers/new-authorities' }, { label: 'Owner operator dispatch', href: '/carriers/owner-operators' }, { label: 'Step deck dispatch', href: '/equipment/step-deck' }, { label: 'Car hauler dispatch', href: '/equipment/car-hauler' }],
  },
  'cargo-van': {
    leadSections: [
      {
        id: 'how-cargo-van-dispatch-works', title: 'How cargo van dispatch works, from first call to delivery',
        paragraphs: ['Cargo van dispatch starts with a service review, because a small van, a short radius or local only work can narrow what we are able to search. The steps below show what you send, what we do and where you decide.'],
        table: { caption: 'Cargo van dispatch from service review to delivery', headers: ['Step', 'What happens'], rows: [
          ['1. Service review', 'You tell us where the van is based, how far you will travel and the work you accept. We confirm whether cargo van dispatch is a fit before any agreement is signed.'],
          ['2. Setup', 'You send your operating authority details where applicable, certificate of insurance, W-9 and van specifications, then sign the dispatch agreement. Setup is free.'],
          ['3. Search and screening', 'We look for shipments that fit your measured space and payload and check the ready time, handling and delivery deadline.'],
          ['4. Your approval', 'You accept or decline each proposal. Nothing is booked without your yes.'],
          ['5. Delivery and paperwork', 'We keep the broker updated and help organize the rate confirmation and proof of delivery. The broker pays you or your factoring company.'],
        ] },
        links: [{ label: 'Carrier onboarding checklist: documents to prepare', href: '/resources/carrier-onboarding-checklist' }],
      },
    ],
    sections: [
      {
        id: 'cargo-van-payload', title: 'Work out what your cargo van can carry',
        paragraphs: [
          `The payload figure on the door label covers people and cargo together, so subtract everything else that rides in the van before the freight. In a hypothetical van with a ${pounds(cargoVanExampleLabelPayload)} pound label payload, a ${cargoVanExampleDriver} pound driver, ${cargoVanExampleFittings} pounds of shelving and ${cargoVanExampleGear} pounds of straps, blankets and a hand truck leave ${pounds(cargoVanExampleFreightPayload)} pounds for freight.`,
          `A posting for ${pounds(cargoVanExamplePostingWeight)} pounds does not fit that van, however much floor is free. Send us the figure you have worked out for your own van. We compare it with the weight on each posting before a load is proposed.`,
          `Pallets add a second check. A standard pallet is ${PALLET_LONG_SIDE} by ${PALLET_SHORT_SIDE} inches, and it has to pass the door opening and sit between the wheel housings. The Sprinter van page works through the floor arithmetic for a longer van.`,
        ],
        links: [
          { label: 'Sprinter van dispatch: how many pallets fit', href: '/equipment/sprinter-van' },
          { label: 'How to find and screen cargo van loads', href: '/resources/how-to-find-cargo-van-loads' },
        ],
      },
      {
        id: 'cargo-van-licence-and-authority', title: 'Licence and registration for cargo van freight',
        paragraphs: [
          `A cargo van rated under ${pounds(CDL_RATING_THRESHOLD)} pounds does not need a CDL for its weight under federal rules. The exception is hazardous materials in amounts that need placards, which require a CDL in any vehicle.`,
          'FMCSA generally requires a USDOT number for interstate commerce when a vehicle is rated 10,001 pounds or more. Many cargo vans are rated below that, so check your door label. For hire interstate carriers also need operating authority, and many brokers require an MC number regardless of vehicle size.',
          'Rai Dispatch works under your authority and does not supply one. Brokers also set their own insurance and approval requirements, so have your certificate of insurance ready when you apply.',
        ],
        links: [
          { label: 'Dispatch support for new authorities', href: '/carriers/new-authorities' },
          { label: 'New authority broker approval: what brokers ask for', href: '/resources/new-authority-broker-approval' },
        ],
      },
      {
        id: 'small-van-freight-search', title: 'Cargo van load search for the space you can actually use',
        paragraphs: ['Small cargo van freight needs a more precise fit check than a general pallet count. Send the make and configuration, measured cargo area, narrow points, door openings and carrier confirmed available payload. Interior fittings and the vehicle’s actual setup can reduce usable space and capacity compared with a brochure example.', 'We ask how the shipment enters the van, how it is secured and how it will be removed at delivery. A tall package might fit the roof space but not the door opening; a pallet might fit on the floor but require equipment unavailable at the receiver. These are booking questions to resolve before a load is approved.'],
        table: { caption: 'Cargo van fit checks before discussing a booking', headers: ['Measure or clarify', 'Why it matters'], rows: [['Door opening and cargo shape', 'The piece must enter and leave the vehicle as planned'], ['Narrowest usable cargo space', 'Wheel wells, fittings and loading access can affect placement'], ['Available payload and handling', 'The actual vehicle and delivery method must suit the shipment']] },
      },
      {
        id: 'cargo-van-owner-operator-fit', title: 'Dispatch support for a cargo van owner operator',
        paragraphs: ['This service starts with an existing carrier operation and a vehicle available for suitable freight. Tell us where the van is based, the distance you are prepared to travel, accepted delivery work and whether overnight trips fit your plans. We review those details before confirming the support we can provide.', 'For an urgent small shipment, distinguish a ready pickup from a requested deadline. The van’s proximity alone does not show that the driver, equipment and receiving arrangements are ready. We coordinate the facts and bring the proposal back to you for approval; dispatch is not a driving job offer, vehicle lease or guaranteed courier route.', `${getEquipmentFeeStatement('cargo-van')} The example below assumes a $2,000 agreed commission base; it does not decide whether fuel surcharge, detention or other accessorials belong in that base. Your agreement controls the billing scope.`],
        table: feeExampleTable('cargo-van'),
      },
    ],
    faqs: [
      { question: 'Will cargo van dispatch provide a van or a driving job?', answer: 'No. Rai Dispatch provides agreed dispatch support for a carrier operation. It does not supply the vehicle, offer driver employment or promise a parcel delivery contract.' },
      { question: 'Do cargo vans and Sprinter vans have the same dispatch fee?', answer: `The published cargo van fee is ${getDispatchRateLabel('cargo-van')} and the Sprinter van fee is ${getDispatchRateLabel('sprinter-van')}. Confirm the equipment classification, service fit and billing base in the written agreement.` },
      { question: 'How do you find cargo van loads?', answer: 'We search load boards and broker postings for shipments that match your measured cargo space, payload, base area and travel radius, then screen each one before proposing it. You approve every load. Freight availability varies and a short radius narrows it further, so no route or load count is guaranteed.' },
      { question: 'What do I need to start cargo van dispatch?', answer: `Your operating authority details where applicable, a certificate of insurance, a W-9, your van specifications and a signed dispatch agreement. A factoring notice of assignment may also be needed. Setup is free, and the new carrier setup desk is open ${SETUP_DESK_HOURS}.` },
      { question: 'Do I need an MC number or a USDOT number for a cargo van?', answer: REGISTRATION_ANSWER },
      { question: 'Do I need a CDL to haul freight in a cargo van?', answer: `Not for its weight when the van is rated under ${pounds(CDL_RATING_THRESHOLD)} pounds. A CDL is required in any vehicle for hazardous materials in amounts that need placards. Check the rating on your door label.` },
      { question: 'Can I find my own cargo van loads while using a dispatcher?', answer: 'Yes. Tell your dispatcher which load you are reviewing before either of you books the van, then send the pickup and delivery times once you commit. Rai Dispatch charges its fee on loads it books for you.' },
    ],
    related: [{ label: 'Sprinter van service and pricing', href: '/equipment/sprinter-van' }, { label: 'What a truck dispatcher does', href: '/resources/what-does-a-truck-dispatcher-do' }, { label: 'Dispatch agreement review', href: '/resources/truck-dispatch-service-agreement-checklist' }, { label: 'Expedited dispatch support', href: '/services/expedited-dispatch' }, { label: 'Dispatch support for new authorities', href: '/carriers/new-authorities' }, { label: 'Owner operator dispatch', href: '/carriers/owner-operators' }],
  },
  'sprinter-van': {
    leadSections: [
      {
        id: 'how-sprinter-van-dispatch-works', title: 'How Sprinter van dispatch works, step by step',
        paragraphs: [`Every Sprinter van load we book follows the same five steps. You decide at step four, and nothing is booked until you accept it. The broker pays you or your factoring company, and Rai Dispatch bills its ${getDispatchRateLabel('sprinter-van')} fee on the agreed gross revenue of loads it books.`],
        table: { caption: 'Sprinter van dispatch from profile to delivery', headers: ['Step', 'What happens'], rows: [
          ['1. Van profile', 'You send the measured cargo area, door openings, available payload, home base and the radius you will run.'],
          ['2. Availability', 'You tell us where the van is empty and when the driver is ready. We search load boards and broker postings for shipments that fit the profile.'],
          ['3. Screening', 'We check piece count, dimensions, weight, pickup ready time, delivery deadline, handling and whether the rate is all in.'],
          ['4. Your decision', 'You see the rate, known miles and requirements, then accept or decline. There is no forced dispatch.'],
          ['5. Booking and follow up', 'We confirm the rate confirmation with the broker, pass on updates through delivery and help organize the proof of delivery for your invoice.'],
        ] },
        links: [
          { label: 'How to find and screen Sprinter van loads yourself', href: '/resources/how-to-find-cargo-van-loads' },
          { label: 'Expedited dispatch: ready times and delivery deadlines', href: '/services/expedited-dispatch' },
        ],
      },
    ],
    sections: [
      {
        id: 'sprinter-van-pallet-fit', title: 'How many pallets fit in a Sprinter van',
        paragraphs: [
          `Pallet count in a van comes from three measurements: the flat floor length, the clear width between the wheel housings and the door opening. Two standard ${PALLET_LONG_SIDE} by ${PALLET_SHORT_SIDE} inch pallets need ${PALLET_SHORT_SIDE * 2} inches side by side. If your cargo area is narrower than that, pallets ride in a single row.`,
          `Take a hypothetical van with ${sprinterExampleFloorLength} inches of flat floor and ${sprinterExampleWheelHousingWidth} inches between the wheel housings. A pallet fits with either side across the van. Turned so that each one takes ${PALLET_SHORT_SIDE} inches of floor, ${countWord(sprinterExamplePalletsTurned)} fit in ${sprinterExamplePalletsTurned * PALLET_SHORT_SIDE} inches. Loaded the long way, each takes ${PALLET_LONG_SIDE} inches and ${countWord(sprinterExamplePalletsLongWay)} fit in ${sprinterExamplePalletsLongWay * PALLET_LONG_SIDE} inches. A partition, shelving or a shorter body changes the answer, so measure your own van.`,
          `Floor positions are not payload. The payload figure on the door label covers the driver, any passenger, gear and cargo together. If the same hypothetical van has a label payload of ${pounds(sprinterExampleLabelPayload)} pounds, ${sprinterExampleDriverAndGear} pounds of driver and gear leave ${pounds(sprinterExampleFreightPayload)} pounds for freight. At ${sprinterExamplePalletWeight} pounds each, ${countWord(sprinterExamplePalletsTurned)} pallets weigh ${pounds(sprinterExamplePalletsTurned * sprinterExamplePalletWeight)} pounds. They fit on the floor and are still too heavy.`,
        ],
        table: { caption: 'Pallet fit checks for a Sprinter van', headers: ['Check', 'What to measure or ask'], rows: [
          ['Floor length', 'Flat floor from the partition or seats to the closed rear doors'],
          ['Width', 'Narrowest clear width between the wheel housings'],
          ['Door openings', 'Rear and side door width and height against the largest piece'],
          ['Weight', 'Shipment weight against the door label payload, less people and gear'],
          ['Loading', 'Forklift, dock or hand loading at each end, and whether a pallet can be set down turned'],
        ] },
      },
      {
        id: 'sprinter-van-licence-and-authority', title: 'Licence, USDOT number and authority for Sprinter van freight',
        paragraphs: [
          `Check the rating on your door label. Federal CDL rules start at a rating of ${pounds(CDL_RATING_THRESHOLD)} pounds for a single vehicle, so a van rated below that does not need a CDL for its weight. A CDL is required for any vehicle, whatever its size, that carries hazardous materials in amounts that need placards.`,
          'FMCSA generally requires a USDOT number for interstate commerce when a vehicle is rated 10,001 pounds or more. Many cargo vans are rated below that, but some larger vans are above it. For hire interstate carriers also need operating authority, and many brokers require an MC number regardless of vehicle size.',
          'We dispatch under your authority, so it needs to be active before the first search. If your authority is new, ask which broker requirements apply before counting on a load.',
        ],
        links: [
          { label: 'Van registration and authority checks, with FMCSA references', href: '/resources/how-to-find-cargo-van-loads' },
          { label: 'Dispatch support for new authorities', href: '/carriers/new-authorities' },
        ],
      },
      {
        id: 'sprinter-fee-example', title: 'A Sprinter van dispatch fee example',
        paragraphs: [
          `${getEquipmentFeeStatement('sprinter-van')} On an illustrative $2,000 agreed commission base, the fee is $${2_000 * getDispatchRate('sprinter-van') / 100}. This is a fee calculation, not a load offer or earnings forecast.`,
          'The revenue remaining after the dispatch fee is before fuel, insurance, maintenance and other operating costs. Confirm the treatment of fuel surcharge, detention, reimbursements and other accessorials in your written agreement; this example does not establish which items are included.',
          flatFeeComparison('sprinter-van', 'van'),
        ],
        table: feeExampleTable('sprinter-van'),
        links: [{ label: 'Truck dispatch fees: percentage and flat weekly pricing compared', href: '/resources/truck-dispatch-fees' }],
      },
    ],
    faqs: [
      { question: 'How do you find Sprinter van loads?', answer: 'We search load boards and broker postings for shipments that match your measured cargo area, payload, empty location and ready time, then screen each one before proposing it. You approve every load. Freight availability varies, so no lane or load count is guaranteed.' },
      { question: 'How many pallets fit in a Sprinter van?', answer: `It depends on the flat floor length and the width between the wheel housings. In a hypothetical van with ${sprinterExampleFloorLength} inches of floor and ${sprinterExampleWheelHousingWidth} inches between the wheel housings, ${countWord(sprinterExamplePalletsTurned)} standard ${PALLET_LONG_SIDE} by ${PALLET_SHORT_SIDE} inch pallets fit in a single row when each is turned to take ${PALLET_SHORT_SIDE} inches of floor, and ${countWord(sprinterExamplePalletsLongWay)} fit the long way. Measure your own van, and check the total weight against the door label payload less people and gear.` },
      { question: 'Do I need a CDL to drive a Sprinter van for freight?', answer: `Not for its weight when the van is rated under ${pounds(CDL_RATING_THRESHOLD)} pounds, which is where federal CDL rules start for a single vehicle. A CDL is required for any vehicle that carries hazardous materials in amounts that need placards. Check the rating on your door label.` },
      { question: 'Do I need a USDOT number or an MC number for a Sprinter van?', answer: REGISTRATION_ANSWER },
      { question: 'Is a percentage fee or a flat weekly fee cheaper for a Sprinter van?', answer: flatFeeAnswer('sprinter-van', 'Sprinter van', 'van') },
      { question: 'Can I find my own Sprinter van loads while using a dispatcher?', answer: 'Yes. Tell your dispatcher which load you are reviewing before either of you books the van. Once you commit, send the pickup and delivery times and your next estimated availability. Rai Dispatch charges its fee on loads it books for you.' },
    ],
    related: [{ label: `Cargo van dispatch: ${getDispatchRateLabel('cargo-van')}`, href: '/equipment/cargo-van' }, { label: 'Expedited dispatch support', href: '/services/expedited-dispatch' }, { label: 'Dispatch support for new authorities', href: '/carriers/new-authorities' }, { label: 'Truck dispatch fees compared', href: '/resources/truck-dispatch-fees' }],
  },
  conestoga: {
    sections: [
      {
        id: 'conestoga-versus-tarped-flatbed', title: 'Conestoga versus a tarped flatbed: confirm the requested access',
        paragraphs: ['A Conestoga uses a rolling tarp system, which makes the loaded cargo envelope and the opening process part of the freight review. An uncovered flatbed with separate tarps presents a different loading and protection arrangement. Ask why the shipment requests one configuration and what access the facilities need.', 'We clarify the loading method and provide the actual trailer information for the carrier and booking party to review. A broad “covered flatbed” description is not enough to substitute equipment. Confirm that the cargo, packaging and securement fit when the system is closed and that both facilities can work with the proposed arrangement.'],
        table: { caption: 'Compare the actual covered freight requirements', headers: ['Question', 'What to establish'], rows: [['Protection', 'The customer’s written cargo protection requirements'], ['Loading and unloading', 'Side, rear or overhead access and operator confirmed system compatibility'], ['Closed system fit', 'Clearance for the complete secured load and normal closure']] },
      },
      {
        id: 'conestoga-change-review', title: 'Keep the covered dimensions current through booking',
        paragraphs: ['A change to packaging, skids or a projecting component can affect whether the rolling cover closes even when the base footprint is unchanged. If the cargo information changes, send the revised dimensions and obtain carrier review before treating the shipment as the same load.', 'Consider a machine whose initial dimensions exclude a later added crate or protective frame. We ask for the complete prepared for shipment dimensions, not the earlier product specification. The carrier then checks the covered space, loading access and securement plan. Agreed changes to equipment or loading instructions belong with the final rate confirmation.', `Conestoga dispatch is ${getDispatchRateLabel('conestoga')} under the published equipment schedule, with the billing base agreed before service. Share your actual covered dimensions, accepted commodities and operating region. The open deck load checklist provides the cargo questions, while our lane planning guide helps compare a specialized outbound trip with the realistic next search area.`],
      },
    ],
    faqs: [
      { question: 'Should Conestoga cargo measurements include packaging and skids?', answer: 'Yes. Provide the complete shipment dimensions, including packaging and projecting parts, so the carrier can check the usable covered space, loading access and closure.' },
      { question: 'Can a broker replace a Conestoga request with a standard flatbed automatically?', answer: 'No. Any equipment substitution needs confirmation that the actual configuration meets the shipment’s protection and handling requirements, along with carrier and responsible party approval.' },
    ],
    related: [{ label: 'Open deck load and protection checklist', href: '/resources/flatbed-load-tarping-checklist' }, { label: 'Regional and OTR lane planning', href: '/resources/local-vs-regional-vs-otr-trucking' }],
  },
  'dump-truck': {
    leadSections: [
      {
        id: 'how-dump-truck-dispatch-works', title: 'How dump truck dispatch works, step by step',
        paragraphs: [`Dump truck work depends on the material, the sites and the region, so the review comes before the search. The decision at step four is always yours. Work you have arranged yourself with a contractor or plant stays yours: the ${getDispatchRateLabel('dump-truck')} fee applies to gross revenue on loads we book.`],
        table: { caption: 'Dump truck dispatch from review to invoice', headers: ['Step', 'What happens'], rows: [
          ['1. Equipment and material', 'You describe the body or trailer, axle configuration, legal payload and the materials you will and will not haul.'],
          ['2. Region review', 'You give the home yard, working hours and radius. We review whether there is work we can dispatch in that area before you sign an agreement.'],
          ['3. Offer screening', 'For each job we ask for the material, loading point, receiving site, rate basis, ticket process and expected waiting.'],
          ['4. Your decision', 'You accept or decline each job. The driver and the site operator decide whether access and unloading are safe.'],
          ['5. Tickets and follow up', 'We help keep scale tickets, time records and job references together so the invoice matches the work done.'],
        ] },
      },
    ],
    sections: [
      {
        id: 'dump-truck-payload-and-pay', title: 'Legal payload and per ton pay: do the arithmetic first',
        paragraphs: [
          `Per ton work pays on what the truck can legally carry, so start with weight. Federal rules generally cap weight on the Interstate system at ${pounds(FEDERAL_SINGLE_AXLE_LIMIT)} pounds on a single axle, ${pounds(FEDERAL_TANDEM_AXLE_LIMIT)} pounds on a tandem axle group and ${pounds(FEDERAL_INTERSTATE_GROSS_LIMIT)} pounds gross, and a bridge formula can set a lower figure for a short vehicle. States can set other limits on their own roads, so use the legal weight for your axle configuration on the roads you run.`,
          `A straight truck with one steer axle and one tandem shows why the rating plate is not the answer. On those axle limits it cannot gross more than ${pounds(dumpExampleLegalGross)} pounds on the Interstate system, and the bridge formula or a state rule may put the figure lower.`,
          `Then take your own numbers. In a hypothetical case, a legal gross of ${pounds(dumpExampleLegalGross)} pounds less a scaled empty weight of ${pounds(dumpExampleEmptyWeight)} pounds leaves ${pounds(dumpExamplePayload)} pounds, or ${dumpExampleTons} tons. At a made up rate of ${dollarsAndCents(dumpExampleTonRate)} per ton, that load pays ${dollarsAndCents(dumpExampleTons * dumpExampleTonRate)}. How many loads fit in a day depends on the loaded and empty cycle, not on this sum.`,
          `The dispatch fee follows the same arithmetic on every rate basis. On a hypothetical $${pounds(dumpExampleDayGross)} of gross revenue from loads we booked, the ${getDispatchRateLabel('dump-truck')} fee is $${dumpExampleDayFee}, whether the work paid by the ton, by the load or by the hour. These rates are invented to show the calculation. They are not market rates or offers.`,
        ],
        table: { caption: 'Put dump truck offers on the same basis before comparing', headers: ['Rate basis', 'Work out before you compare'], rows: [
          ['Per ton', 'Legal payload in tons times the rate, for each load in the cycle'],
          ['Per load', 'The rate against the full loaded and empty cycle time'],
          ['Hourly', 'Which hours count: start point, travel, waiting and any minimum'],
        ] },
        links: [{ label: 'Rate confirmation checklist: get the terms in writing', href: '/resources/rate-confirmation-checklist' }],
      },
      {
        id: 'dump-truck-licence-and-authority', title: 'Licence, USDOT number and authority for dump truck work',
        paragraphs: [
          `Check the rating plate. Under federal rules a single vehicle rated ${pounds(CDL_RATING_THRESHOLD)} pounds or more needs a Class B CDL. A tractor with a dump trailer is a combination, and it needs Class A when the combination is rated ${pounds(CDL_RATING_THRESHOLD)} pounds or more and the trailer is rated over 10,000 pounds.`,
          'For interstate commerce, FMCSA generally requires a USDOT number for vehicles rated 10,001 pounds or more, and for hire carriers need operating authority. Hauling that stays inside one state follows that state’s rules, and FMCSA notes that some states also require a USDOT number for commercial vehicles that never leave the state. Ask your state agency which registration and authority apply to the materials you haul.',
          'Rai Dispatch works under your authority and registration and does not supply them. Send the details that apply to your operation with your certificate of insurance, so we can review which work can be proposed.',
        ],
        links: [
          { label: 'Carrier onboarding checklist: documents to prepare', href: '/resources/carrier-onboarding-checklist' },
          { label: 'Owner operator dispatch', href: '/carriers/owner-operators' },
        ],
      },
      {
        id: 'dump-truck-dispatch-cost', title: 'Percentage or flat weekly fee for a dump truck',
        paragraphs: [
          `${getEquipmentFeeStatement('dump-truck')} The example below assumes a $2,000 agreed commission base. Your agreement states how the percentage applies to per ton, per load and hourly work.`,
          flatFeeComparison('dump-truck', 'truck'),
        ],
        table: feeExampleTable('dump-truck'),
        links: [{ label: 'Truck dispatch fees: percentage and flat weekly pricing compared', href: '/resources/truck-dispatch-fees' }],
      },
    ],
    faqs: [
      { question: 'How do you find dump truck loads?', answer: 'We start with a review of your equipment, materials and operating area. If we can support it, we look for posted dump truck and dump trailer work that fits and screen each job before proposing it. You approve every job. Availability depends on the region, and no project, route or load count is guaranteed.' },
      { question: 'Do I need a CDL to drive a dump truck?', answer: `Under federal rules, yes when the truck is rated ${pounds(CDL_RATING_THRESHOLD)} pounds or more. A single vehicle at that rating needs Class B. A combination at that rating with a trailer rated over 10,000 pounds needs Class A. Check the rating plates on your truck and trailer.` },
      { question: 'Do I need my own authority for dump truck dispatch?', answer: 'Yes, where your work requires it. We dispatch under the carrier’s own authority and registration. Interstate for hire work generally needs a USDOT number and operating authority. Work that stays in one state follows that state’s rules, so confirm what applies with your state agency.' },
      { question: `How is the ${getDispatchRateLabel('dump-truck')} fee worked out on per ton or hourly work?`, answer: `It is ${getDispatchRateLabel('dump-truck')} of the gross revenue on loads we book, whatever the rate basis. On a hypothetical $${pounds(dumpExampleDayGross)} of gross revenue the fee is $${dumpExampleDayFee}. Your agreement states which revenue is included.` },
      { question: 'Can I keep my own contractor work while using a dispatcher?', answer: 'Yes. Tell your dispatcher which days and jobs are already committed so the truck is not double booked. Rai Dispatch charges its fee on loads it books for you.' },
      { question: 'Is a percentage fee or a flat weekly fee cheaper for a dump truck?', answer: flatFeeAnswer('dump-truck', 'dump truck', 'truck') },
    ],
    related: [{ label: 'Owner operator dispatch', href: '/carriers/owner-operators' }, { label: 'Small fleet dispatch', href: '/carriers/small-fleets' }, { label: 'Rate confirmation checklist', href: '/resources/rate-confirmation-checklist' }, { label: 'Truck dispatch fees compared', href: '/resources/truck-dispatch-fees' }, { label: 'Local, regional and OTR trucking compared', href: '/resources/local-vs-regional-vs-otr-trucking' }],
  },
};
