import type { CarrierGuide } from './dispatch-content';
import { DISPATCH_FEE_POLICY, DISPATCH_RATE_RANGE, NO_FORCED_DISPATCH_SENTENCE, CARRIER_AUTHORITY_SENTENCE, getDispatchRate, getDispatchRateLabel } from './dispatch-pricing';

// December 16, 2026: load search guides for the equipment types that had a commercial
// page but no "how to find loads" guide, plus two dispatch decision guides. Each answers a
// distinct carrier question and links back to the one commercial page for that equipment.
// No city or state pages, synonym pages or unverified claims.

const PUBLISHED = '2026-12-16';
const money = (value: number) => `$${value.toLocaleString('en-US', { minimumFractionDigits: value % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;
const feeOn = (equipment: Parameters<typeof getDispatchRate>[0], revenue: number) => revenue * (getDispatchRate(equipment) ?? 0) / 100;

const SOURCE_SECUREMENT = { label: 'FMCSA: cargo securement rules', href: 'https://www.fmcsa.dot.gov/regulations/cargo-securement/cargo-securement-rules' };
const SOURCE_USDOT = { label: 'FMCSA: do I need a USDOT number?', href: 'https://www.fmcsa.dot.gov/registration/do-i-need-usdot-number' };

export const KEYWORD_GUIDES: CarrierGuide[] = [
  {
    slug: 'how-to-find-reefer-loads',
    title: 'How to find reefer loads that fit your unit and schedule',
    metaTitle: 'How to Find Reefer Loads for Owner Operators',
    description: 'Find and screen refrigerated loads: reefer unit profile, temperature instructions, appointments, washouts and whole trip pay. A guide for owner operators.',
    eyebrow: 'Carrier guide · Better reefer load searches',
    published: PUBLISHED, readTime: '8 minute read',
    intro: 'Owner operators find reefer loads through load boards, broker relationships, produce and protein shippers and dispatch services. Refrigerated freight adds questions a dry van search never asks: the set temperature, the unit mode, the pre-cool, the washout and a tighter appointment window. Use this guide to build a reefer profile, know where refrigerated freight is offered and screen each load the same way before you approve it.',
    highlights: ['Reefer unit and trailer profile', 'Temperature instructions in writing', 'Seasonal lanes and whole trip pay'],
    sections: [
      {
        id: 'reefer-profile', title: 'Build a reefer profile before you search',
        paragraphs: ['Record the trailer’s interior dimensions, door type, floor and wall condition, and the refrigeration unit’s make, model, hours and service history. Note whether the unit can run in continuous and cycle (start and stop) modes, whether the trailer has air chutes, and whether you can run a multi temperature load. Keep the last washout receipt and the unit’s download capability, because shippers and brokers increasingly ask for both.', 'Weigh the empty tractor and trailer with fuel for both the truck and the reefer unit. Refrigerated trailers and units weigh more than a dry van, so your available payload is lower. Produce and beverage loads can be heavy; compare the shipment weight with your scaled capacity before you call on a posting.'],
        table: { caption: 'Reefer profile for load searches', headers: ['Record this', 'Use it to check'], rows: [['Unit make, model, hours and last service', 'Whether the unit can hold the required temperature for the trip length'], ['Continuous and cycle mode capability', 'Whether you can follow the shipper’s written mode instruction'], ['Interior dimensions, chutes and floor', 'Pallet fit and air flow around the load'], ['Scaled empty weight with fuel', 'Remaining payload for heavy produce or beverage loads'], ['Washout receipts and trailer condition', 'Whether the trailer meets food shipper sanitation requests'], ['Temperature download or tracking', 'Whether you can supply the temperature record a receiver requests']] },
      },
      {
        id: 'load-sources', title: 'Where refrigerated freight is offered',
        paragraphs: ['Load boards carry a large share of spot reefer freight, with filters for reefer equipment, origin, destination and weight. Brokers that specialize in produce, meat, dairy or frozen food often prefer carriers they have already approved, so broker relationships matter more in reefer than in many other segments.', 'Reefer freight is seasonal. Produce volume moves with harvests in different regions through the year, and holiday food demand changes outbound volume from distribution centers. Ask your broker contacts which lanes are active this month instead of assuming last season’s lanes still pay. Direct shipper contracts usually need a written agreement, consistent capacity and a strong service record.'],
      },
      {
        id: 'temperature-instructions', title: 'Get the temperature instructions in writing',
        paragraphs: ['The rate confirmation or bill of lading should state the set temperature, the unit mode and any pre-cool requirement. If the posting only says “reefer”, ask before you book. A frozen load at minus 10°F and a produce load at 34°F continuous are different jobs, and the driver needs the exact instruction from the shipper.', 'FDA’s sanitary transportation rule applies to shippers, loaders, carriers and receivers of food moved by motor vehicle. Under it, carriers must use vehicles that are cleanable and able to hold the needed temperature, keep adequate temperature control, and follow the responsibilities agreed with the shipper. Ask what the shipper’s written procedures require from the carrier, including pre-cooling and records.', 'Many receivers check product temperature on arrival. Keep the unit running as instructed, record the set point and readings the shipper requires, and note on the bill of lading if product loaded at a temperature different from the set point. The carrier and driver are responsible for following the instructions; a dispatcher can make sure the questions are asked before the load is booked.'],
        bullets: ['Set temperature and continuous or cycle mode', 'Pre-cool requirement and how long before loading', 'Washout or sanitation certificate needed?', 'Temperature recording or download at delivery?', 'Seal requirements and who may open the trailer'],
      },
      {
        id: 'appointments', title: 'Plan around tighter appointments',
        paragraphs: ['Refrigerated distribution centers and grocery receivers often run strict appointment windows, and some reject late arrivals until the next day. Before you book, compare the pickup time, the drive and the hours of service the driver has available. A load that only works with no traffic and no wait is not a workable plan.', 'Ask how long loading usually takes at the shipper. Produce sheds can load slowly in peak season. Confirm detention terms, lumper payment and how the receipt is handled, and record in and out times at both ends.'],
      },
      {
        id: 'trip-example', title: 'Compare reefer offers on the whole trip',
        paragraphs: [`Suppose a hypothetical produce load pays $3,000 for 1,000 loaded miles with 80 empty miles to pickup. At Rai Dispatch’s ${getDispatchRateLabel('reefer')} reefer fee on an agreed $3,000 billing base, the dispatch charge is ${money(feeOn('reefer', 3000))}, leaving ${money(3000 - feeOn('reefer', 3000))} before operating costs. Over 1,080 known miles that is about ${money(Math.round((3000 - feeOn('reefer', 3000)) / 1080 * 100) / 100)} per mile before fuel, reefer fuel, tolls and other expenses.`, 'Add the reefer unit’s fuel, any washout cost and the likely wait at the shed. Then look at where the truck will be empty: a high paying load into a region with little outbound refrigerated freight can cost more in empty miles than it earned. These figures are illustrative, not quoted rates or an income forecast.'],
      },
      {
        id: 'dispatch-support', title: 'When a reefer dispatcher helps',
        paragraphs: [`A reefer dispatcher can search refrigerated freight, ask the temperature and appointment questions, negotiate with brokers and follow up on paperwork while you drive. Rai Dispatch’s published reefer fee is ${getDispatchRateLabel('reefer')} of gross revenue on loads we book, with a dedicated dispatcher. ${NO_FORCED_DISPATCH_SENTENCE} No load volume or weekly revenue is guaranteed.`],
      },
    ],
    checklistTitle: 'Before your next reefer search',
    checklist: ['Unit service record, modes and scaled payload', 'Washout receipts and temperature download ready', 'Written set point, mode and pre-cool for every load', 'Appointment, detention, lumper and reload plan'],
    faqs: [
      { question: 'Where do owner operators find reefer loads?', answer: 'Mostly on load boards and through brokers that specialize in produce, protein, dairy and frozen food. Direct shipper freight takes a written agreement and consistent capacity. Volume changes with the season and the region.' },
      { question: 'What temperature instructions should a reefer load include?', answer: 'The set temperature, continuous or cycle mode, any pre-cool requirement and any temperature records the receiver needs. Get them in writing on the rate confirmation or bill of lading before the truck is committed.' },
      { question: 'Do reefer carriers have food safety obligations?', answer: 'Yes. FDA’s sanitary transportation rule covers carriers of food by motor vehicle, including suitable and cleanable equipment, adequate temperature control and the responsibilities agreed with the shipper. Follow the shipper’s written procedures.' },
      { question: 'What does Rai Dispatch charge for reefer dispatch?', answer: `The published reefer dispatch fee is ${getDispatchRateLabel('reefer')} of the agreed revenue base on loads we book, with a dedicated dispatcher. ${DISPATCH_FEE_POLICY}` },
    ],
    related: [{ label: 'Reefer dispatch services', href: '/equipment/reefer' }, { label: 'Reefer load temperature checklist', href: '/resources/reefer-load-temperature-checklist' }, { label: 'Reduce deadhead between loads', href: '/resources/reduce-deadhead-miles' }, { label: 'Detention and layover documentation', href: '/resources/detention-layover-tonu-documentation' }, { label: 'How to find dry van loads', href: '/resources/how-to-find-dry-van-loads' }, { label: 'Compare your reefer load costs', href: '/tools/load-profit-calculator?equipment=reefer' }],
    sources: [{ label: 'FDA: sanitary transportation of human and animal food', href: 'https://www.fda.gov/food/food-safety-modernization-act-fsma/fsma-final-rule-sanitary-transportation-human-and-animal-food' }],
  },
  {
    slug: 'how-to-find-flatbed-loads',
    title: 'How to find flatbed and step deck loads that fit your deck',
    metaTitle: 'How to Find Flatbed & Step Deck Loads',
    description: 'Find and screen flatbed and step deck loads: deck profile, dimensions, tarps, securement, permits and whole trip pay. A guide for owner operators.',
    eyebrow: 'Carrier guide · Better open deck load searches',
    published: PUBLISHED, readTime: '8 minute read',
    intro: 'Flatbed and step deck carriers find loads through load boards, brokers that specialize in building materials, steel, lumber and machinery, and dispatch services. Open deck freight depends on details a posting often leaves out: exact dimensions, how it loads, whether it needs tarps and how it must be secured. This guide shows how to search with a clear deck profile and screen each load before approving it.',
    highlights: ['Deck, tarp and securement profile', 'Legal width and oversize questions', 'Step deck height advantage'],
    sections: [
      {
        id: 'deck-profile', title: 'Build an open deck profile before you search',
        paragraphs: ['Record the deck length and type (flatbed, step deck or Conestoga), the upper and lower deck lengths and heights for a step deck, the scaled empty weight and the securement gear you carry: number of straps, chains and binders, edge protectors, dunnage and tarp sizes. Many steel and lumber loads require specific tarps, such as 4, 6 or 8 foot drop tarps, so list exactly what is on the truck.', 'A step deck’s lower deck lets taller freight stay within height limits that a flatbed would exceed. Ask the posting party for the freight height and add the deck height; height limits are set by states, commonly around 13 feet 6 inches, and a route can have lower clearances.'],
        table: { caption: 'Open deck profile for load searches', headers: ['Record this', 'Use it to check'], rows: [['Deck type and lengths', 'Whether the freight fits the deck and the upper or lower deck'], ['Deck heights', 'Total loaded height against state limits and route clearances'], ['Straps, chains, binders and edge protection', 'Whether you can meet the securement the load requires'], ['Tarp types and sizes', 'Whether you can meet the tarp request without buying gear'], ['Scaled empty weight', 'Remaining payload for steel, lumber or machinery']] },
      },
      {
        id: 'load-sources', title: 'Where flatbed freight is offered',
        paragraphs: ['Load boards carry a large volume of flatbed and step deck freight. Brokers that specialize in steel, lumber, building materials, construction equipment and machinery often keep a list of approved open deck carriers and call them directly. Flatbed demand follows construction and manufacturing activity, so spring and summer usually look different from winter in northern states.', 'Direct freight from building suppliers, steel service centers or equipment dealers takes a written agreement and dependable capacity. If you use a dispatch service, agree which brokers and boards it searches, and keep one calendar for the truck.'],
      },
      {
        id: 'screening', title: 'Screen every open deck posting',
        paragraphs: ['Ask for the commodity, piece count, dimensions and weight of the largest piece, how it loads (crane, forklift from the side or rear), whether it needs tarps and what kind, and how it must be secured. Ask whether the driver must help load, and whether there are multiple pick or drop stops.', 'The federal width limit on the National Network is 102 inches (8.5 feet). Freight wider than the deck, or a load that exceeds state height, length or weight limits, needs oversize or overweight permits and may need escorts. Permits are a separate cost and decision; do not book a load as legal until the dimensions have been checked against the route.'],
        bullets: ['Commodity, piece count, dimensions and heaviest piece?', 'Crane or forklift, side or rear loading?', 'Tarp required, which type and who supplies it?', 'Securement requirements stated by the shipper?', 'Any width, height or weight that needs a permit?', 'Tarp pay, stop pay and detention terms in writing?'],
      },
      {
        id: 'securement', title: 'Know the securement rules that apply',
        paragraphs: ['FMCSA’s cargo securement rules set general requirements for all cargo and specific rules for commodities such as logs, dressed lumber, metal coils, concrete pipe, heavy machinery and large boulders. The number of tiedowns depends on the article’s length and weight, and the working load limits of the tiedowns must meet the rules.', 'The driver must inspect cargo and securement before driving and re-check it within the first 50 miles and at intervals during the trip, unless an exception applies. This summary helps you ask the right questions; the carrier and driver decide how a specific load is secured.'],
      },
      {
        id: 'trip-example', title: 'Compare flatbed offers on the whole trip',
        paragraphs: [`Suppose a hypothetical steel load pays $2,400 for 700 loaded miles with tarps required and 60 empty miles to pickup. At Rai Dispatch’s ${getDispatchRateLabel('flatbed')} flatbed fee on an agreed $2,400 billing base, the dispatch charge is ${money(feeOn('flatbed', 2400))}, leaving ${money(2400 - feeOn('flatbed', 2400))} before operating costs, about ${money(Math.round((2400 - feeOn('flatbed', 2400)) / 760 * 100) / 100)} per known mile. Tarping time, any tarp pay and the reload options at the destination belong in the same comparison.`, `Step deck loads are compared the same way; the published step deck fee is ${getDispatchRateLabel('step-deck')}. These figures are illustrative, not quoted rates or earnings forecasts.`],
      },
      {
        id: 'dispatch-support', title: 'When a flatbed dispatcher helps',
        paragraphs: [`A flatbed dispatcher can search open deck freight, ask for dimensions, tarp and securement details before you commit, negotiate tarp and stop pay and follow up on paperwork. Rai Dispatch’s published fees are ${getDispatchRateLabel('flatbed')} for flatbed, ${getDispatchRateLabel('step-deck')} for step deck and ${getDispatchRateLabel('conestoga')} for Conestoga, with a dedicated dispatcher. ${NO_FORCED_DISPATCH_SENTENCE}`],
      },
    ],
    checklistTitle: 'Before your next flatbed search',
    checklist: ['Deck lengths, heights and scaled payload', 'Straps, chains, edge protection and tarps listed', 'Dimensions, loading method and tarp terms in writing', 'Permit check for any oversize or overweight piece'],
    faqs: [
      { question: 'Where do owner operators find flatbed loads?', answer: 'On load boards and through brokers that specialize in steel, lumber, building materials and machinery. Direct freight from suppliers takes a written agreement and dependable capacity. Volume follows construction and manufacturing activity.' },
      { question: 'What is the legal width for a flatbed load?', answer: 'The federal width limit on the National Network is 102 inches, or 8.5 feet. Wider freight needs oversize permits and may need escorts. Height, length and weight limits also apply and vary by state and route.' },
      { question: 'When should I use a step deck instead of a flatbed?', answer: 'When the freight is too tall to stay within height limits on a flatbed. The lower deck of a step deck sits closer to the ground, which leaves more room for tall machinery or equipment. Check the total loaded height against the route.' },
      { question: 'What does Rai Dispatch charge for flatbed and step deck dispatch?', answer: `The published fees are ${getDispatchRateLabel('flatbed')} for flatbed and ${getDispatchRateLabel('step-deck')} for step deck, on the agreed revenue base for loads we book. ${DISPATCH_FEE_POLICY}` },
    ],
    related: [{ label: 'Flatbed dispatch services', href: '/equipment/flatbed' }, { label: 'Step deck dispatch services', href: '/equipment/step-deck' }, { label: 'Conestoga dispatch services', href: '/equipment/conestoga' }, { label: 'Flatbed load and tarping checklist', href: '/resources/flatbed-load-tarping-checklist' }, { label: 'How to find hotshot loads', href: '/resources/how-to-find-hotshot-loads' }, { label: 'Compare your flatbed load costs', href: '/tools/load-profit-calculator?equipment=flatbed' }],
    sources: [SOURCE_SECUREMENT, { label: 'eCFR: 23 CFR 658.15, vehicle width', href: 'https://www.ecfr.gov/current/title-23/chapter-I/subchapter-G/part-658/section-658.15' }],
  },
  {
    slug: 'how-to-find-hotshot-loads',
    title: 'How to find hotshot loads for CDL and non CDL setups',
    metaTitle: 'How to Find Hotshot Loads: CDL & Non CDL',
    description: 'Find and screen hotshot loads: truck and trailer ratings, CDL thresholds, partial loads, securement and whole trip pay. A guide for hotshot owner operators.',
    eyebrow: 'Carrier guide · Better hotshot load searches',
    published: PUBLISHED, readTime: '8 minute read',
    intro: 'Hotshot owner operators find loads through load boards, brokers that move partial and expedited open deck freight, oilfield and construction customers, and dispatch services. The search starts with the weight ratings of your truck and trailer, because they decide whether you need a CDL and how much freight you can legally carry. This guide covers the setup, where hotshot freight is offered and how to screen each load.',
    highlights: ['Ratings and CDL threshold', 'Partial and expedited freight', 'Whole trip pay per mile'],
    sections: [
      {
        id: 'ratings', title: 'Start with your ratings and license',
        paragraphs: ['Federal rules classify a combination as Group A when its gross combination weight rating is 26,001 pounds or more and the towed trailer’s rating is more than 10,000 pounds. Driving that combination requires a Class A CDL. Many non CDL hotshot setups keep the combined rating under 26,001 pounds, which limits the freight they can carry. Check the ratings on the door and trailer labels, not the actual weight of a given load.', 'For interstate commerce, FMCSA generally requires a USDOT number for vehicles or combinations rated 10,001 pounds or more, and for hire carriers need operating authority. Weigh the empty truck and trailer on a certified scale so you know your real payload before searching.'],
        table: { caption: 'Hotshot setup checks', headers: ['Check', 'Why it matters'], rows: [['Truck GVWR and trailer GVWR', 'Together they decide whether the combination is Group A (CDL)'], ['Scaled empty weight', 'Real payload under the ratings'], ['Deck length and type (gooseneck, bumper pull, dovetail)', 'Which freight fits and how it loads'], ['Straps, chains, binders and tarps', 'Whether you can meet the securement request'], ['USDOT number and operating authority', 'Whether brokers can approve you for interstate loads']] },
      },
      {
        id: 'load-sources', title: 'Where hotshot freight is offered',
        paragraphs: ['Load boards list hotshot and partial flatbed freight, often under flatbed or partial filters. Brokers that move construction equipment, oilfield parts, agricultural equipment and expedited machinery parts call approved hotshot carriers directly. Local equipment dealers and contractors can become repeat customers once you have a service record.', 'Hotshot freight is often a partial load or a time critical delivery. Ask whether the load can share the deck with another shipment, and whether the delivery time is firm.'],
      },
      {
        id: 'screening', title: 'Screen every hotshot posting',
        paragraphs: ['Ask for the commodity, dimensions, weight, loading method and securement requirements, and compare the weight with your payload under the ratings, not under what the truck can physically pull. A load that pushes the combination over 26,000 pounds rating changes the license requirement; a load over the trailer’s rating is not legal on that trailer.', 'Confirm pickup and delivery times, whether the driver loads or tarps, and whether the rate is all in. Get the agreed terms in writing before the truck moves.'],
        bullets: ['Weight and dimensions within your payload and deck?', 'Loading method and who secures the freight?', 'Partial load or exclusive use of the deck?', 'Firm delivery time and any expedite terms?', 'Rate, stop pay and detention confirmed in writing?'],
      },
      {
        id: 'trip-example', title: 'Compare hotshot offers on the whole trip',
        paragraphs: [`Suppose a hypothetical hotshot load pays $1,200 for 450 loaded miles with 40 empty miles to pickup. At Rai Dispatch’s ${getDispatchRateLabel('hotshot')} hotshot fee on an agreed $1,200 billing base, the dispatch charge is ${money(feeOn('hotshot', 1200))}, leaving ${money(1200 - feeOn('hotshot', 1200))} before fuel and other costs, about ${money(Math.round((1200 - feeOn('hotshot', 1200)) / 490 * 100) / 100)} per known mile. A second partial load on the same route can change the math, but only count it once it is booked. These figures are illustrative, not quoted rates.`],
      },
      {
        id: 'dispatch-support', title: 'When a hotshot dispatcher helps',
        paragraphs: [`A hotshot dispatcher can search partial and expedited open deck freight, check weight and dimensions against your ratings before you commit and negotiate with brokers. Rai Dispatch’s published hotshot fee is ${getDispatchRateLabel('hotshot')} of gross revenue on loads we book, for CDL and non CDL setups, with a dedicated dispatcher. ${NO_FORCED_DISPATCH_SENTENCE}`],
      },
    ],
    checklistTitle: 'Before your next hotshot search',
    checklist: ['Truck and trailer ratings and license class', 'Scaled payload and deck dimensions', 'Securement gear and tarps', 'Written terms for every partial or expedited load'],
    faqs: [
      { question: 'Do I need a CDL for hotshot trucking?', answer: 'You need a Class A CDL when the combination’s gross combination weight rating is 26,001 pounds or more and the trailer’s rating is over 10,000 pounds. Many non CDL setups keep the combined rating under 26,001 pounds. Check the ratings on the labels.' },
      { question: 'Where do hotshot owner operators find loads?', answer: 'On load boards under hotshot, partial or flatbed filters, and through brokers that move construction, oilfield, agricultural and expedited freight. Equipment dealers and contractors can become direct customers.' },
      { question: 'Do I need a USDOT number for hotshot?', answer: 'For interstate commerce, FMCSA generally requires a USDOT number when the vehicle or combination is rated 10,001 pounds or more. For hire carriers also need operating authority. Check FMCSA’s registration guidance for your operation.' },
      { question: 'What does Rai Dispatch charge for hotshot dispatch?', answer: `The published hotshot dispatch fee is ${getDispatchRateLabel('hotshot')} of the agreed revenue base on loads we book. ${DISPATCH_FEE_POLICY}` },
    ],
    related: [{ label: 'Hotshot dispatch services', href: '/equipment/hotshot' }, { label: 'Hotshot load planning checklist', href: '/resources/hotshot-load-planning-checklist' }, { label: 'How to find flatbed loads', href: '/resources/how-to-find-flatbed-loads' }, { label: 'Expedited dispatch support', href: '/services/expedited-dispatch' }, { label: 'Partial truckload vs LTL', href: '/resources/partial-truckload-vs-ltl' }, { label: 'Compare your hotshot load costs', href: '/tools/load-profit-calculator?equipment=hotshot' }],
    sources: [{ label: 'eCFR: 49 CFR 383.91, commercial vehicle groups', href: 'https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-383/subpart-F/section-383.91' }, SOURCE_USDOT, SOURCE_SECUREMENT],
  },
  {
    slug: 'how-to-find-power-only-loads',
    title: 'How to find power only loads and trailer pool freight',
    metaTitle: 'How to Find Power Only Loads',
    description: 'Find and screen power only loads: tractor setup, trailer interchange, drop and hook, trailer pools and whole trip pay. A practical guide for owner operators.',
    eyebrow: 'Carrier guide · Better power only load searches',
    published: PUBLISHED, readTime: '7 minute read',
    intro: 'Power only means your tractor pulls a trailer owned by a shipper, broker or leasing company. Owner operators find power only loads through load boards, broker programs with trailer pools, and dispatch services. The trailer is not yours, so the search adds questions about the interchange agreement, trailer condition and where the trailer must be returned.',
    highlights: ['Tractor and insurance setup', 'Trailer interchange terms', 'Return and reload planning'],
    sections: [
      {
        id: 'setup', title: 'Set up the tractor and insurance first',
        paragraphs: ['Record your tractor’s fifth wheel height and type, air and electrical connections and any restrictions. Ask your insurance agent about trailer interchange coverage and non owned trailer physical damage coverage, because many power only programs require it before the first load. Keep the certificate ready for broker approval.', 'Some brokers run power only programs where approved carriers pull their pool trailers between drop yards and customers. Each program sets its own authority age, insurance and equipment rules.'],
      },
      {
        id: 'load-sources', title: 'Where power only freight is offered',
        paragraphs: ['Load boards include power only postings, often marked as drop and hook or preloaded trailers. Large brokers and retailers run trailer pool programs and offer loads directly to approved carriers. Trailer leasing and relocation companies also post repositioning moves, which can help with an empty leg but usually pay less.', 'Because the trailer belongs to someone else, ask where the trailer must end up. A return requirement can add empty miles that the posting rate does not show.'],
      },
      {
        id: 'screening', title: 'Screen every power only load',
        paragraphs: ['Ask who owns the trailer, where it is picked up and dropped, whether it is preloaded, sealed and ready, and whether the driver must return the trailer or can drop it at the receiver. Inspect the trailer before leaving and record its number, condition, tire and light defects and the seal number. Report defects before you sign for it.', 'Read the interchange agreement: who pays for trailer repairs, tolls and late returns, and what happens if the trailer is not ready at pickup. Get the rate, any trailer return terms and detention in writing.'],
        bullets: ['Trailer owner, number and pickup location?', 'Preloaded and sealed, or live load?', 'Return requirement and drop location?', 'Interchange agreement and insurance requirement?', 'Detention for a trailer that is not ready?'],
      },
      {
        id: 'trip-example', title: 'Compare power only offers on the whole trip',
        paragraphs: [`Suppose a hypothetical preloaded power only load pays $1,500 for 550 loaded miles, but the empty trailer must return 120 miles to a drop yard. At Rai Dispatch’s ${getDispatchRateLabel('power-only')} power only fee on an agreed $1,500 billing base, the dispatch charge is ${money(feeOn('power-only', 1500))}, leaving ${money(1500 - feeOn('power-only', 1500))} before costs. Count the 120 return miles in the trip; over 670 known miles that is about ${money(Math.round((1500 - feeOn('power-only', 1500)) / 670 * 100) / 100)} per mile before expenses. These figures are illustrative, not quoted rates.`],
      },
      {
        id: 'dispatch-support', title: 'When a power only dispatcher helps',
        paragraphs: [`A power only dispatcher can search drop and hook and trailer pool freight, check interchange and return terms before you commit and plan the next load from the drop location. Rai Dispatch’s published power only fee is ${getDispatchRateLabel('power-only')} of gross revenue on loads we book, with a dedicated dispatcher. ${NO_FORCED_DISPATCH_SENTENCE}`],
      },
    ],
    checklistTitle: 'Before your next power only search',
    checklist: ['Tractor connections and fifth wheel details', 'Trailer interchange and non owned trailer coverage', 'Trailer inspection and seal record', 'Return location counted in the trip miles'],
    faqs: [
      { question: 'What is a power only load?', answer: 'A load where your tractor pulls a trailer owned by the shipper, broker or a leasing company. You supply the tractor and driver; the trailer is usually preloaded or waiting at a drop yard.' },
      { question: 'What insurance do I need for power only?', answer: 'Many programs require trailer interchange coverage or non owned trailer physical damage coverage in addition to your standard policies. Ask your insurance agent and the broker what their program requires before the first load.' },
      { question: 'Where do owner operators find power only loads?', answer: 'On load boards under power only or drop and hook filters, through broker and retailer trailer pool programs, and through dispatch services. Each program sets its own approval rules.' },
      { question: 'What does Rai Dispatch charge for power only dispatch?', answer: `The published power only dispatch fee is ${getDispatchRateLabel('power-only')} of the agreed revenue base on loads we book. ${DISPATCH_FEE_POLICY}` },
    ],
    related: [{ label: 'Power only dispatch services', href: '/equipment/power-only' }, { label: 'Power only trailer interchange checklist', href: '/resources/power-only-trailer-interchange-checklist' }, { label: 'Reduce deadhead miles', href: '/resources/reduce-deadhead-miles' }, { label: 'How to find dry van loads', href: '/resources/how-to-find-dry-van-loads' }, { label: 'Compare your power only load costs', href: '/tools/load-profit-calculator?equipment=power-only' }],
  },
  {
    slug: 'how-to-find-cargo-van-loads',
    title: 'How to find cargo van and Sprinter van loads',
    metaTitle: 'How to Find Cargo Van & Sprinter Van Loads',
    description: 'Find and screen cargo van and Sprinter van loads: payload, door openings, registration, expedited freight and whole trip pay. A guide for van owner operators.',
    eyebrow: 'Carrier guide · Better van load searches',
    published: PUBLISHED, readTime: '7 minute read',
    intro: 'Cargo van and Sprinter van owner operators find loads through expedited load boards, broker and courier networks, local businesses and dispatch services. Van freight is small but often time critical, and it pays by the trip rather than by the pallet. The search starts with your real payload and door openings, then each load is screened for timing, handling and whole trip pay.',
    highlights: ['Payload and door profile', 'Expedited and courier networks', 'Registration and authority checks'],
    sections: [
      {
        id: 'van-profile', title: 'Build a van profile before you search',
        paragraphs: ['Record the cargo area length, width between wheel wells, height, side and rear door openings and the payload from the door label after your own weight and gear. A Sprinter style high roof van and a standard cargo van carry different freight, so be exact. List straps, blankets, a hand truck or pallet jack if you carry them.', 'Many expedited brokers ask for photos of the empty cargo area and proof of insurance with cargo coverage. Have them ready before you apply.'],
        table: { caption: 'Van profile for load searches', headers: ['Record this', 'Use it to check'], rows: [['Cargo length, width and height', 'Whether boxes or pallets fit'], ['Door openings', 'Whether the freight can be loaded at all'], ['Payload after your weight and gear', 'Whether the shipment weight fits'], ['Straps, blankets, hand truck', 'Whether you can handle and protect the freight'], ['Insurance and cargo coverage', 'Whether expedited brokers can approve you']] },
      },
      {
        id: 'registration', title: 'Check registration and authority',
        paragraphs: ['FMCSA generally requires a USDOT number for interstate commerce when a vehicle is rated 10,001 pounds or more. Many cargo vans are rated below that, but some larger vans are above it, so check your door label. For hire interstate carriers also need operating authority, and many brokers require an MC number regardless of vehicle size. Check FMCSA’s registration guidance for your setup.'],
      },
      {
        id: 'load-sources', title: 'Where van freight is offered',
        paragraphs: ['Expedited load boards and broker networks post small, time sensitive shipments such as auto parts, medical supplies and machine parts. Courier and last mile networks offer local and regional routes. Local manufacturers, print shops and parts distributors can become direct customers.', 'Van loads are often booked quickly. A dispatcher or a ready approval process helps you respond while the load is still available.'],
      },
      {
        id: 'screening', title: 'Screen every van load',
        paragraphs: ['Ask for the piece count, dimensions, weight, pickup ready time and delivery deadline, and whether the delivery is direct with no other stops. Confirm whether the driver must load and unload, whether signature or photo proof of delivery is required, and whether the rate is all in.', 'Long expedited runs can return empty. Look at the market at the destination before accepting a high rate one way.'],
      },
      {
        id: 'trip-example', title: 'Compare van offers on the whole trip',
        paragraphs: [`Suppose a hypothetical expedited cargo van load pays $900 for 500 miles. At Rai Dispatch’s ${getDispatchRateLabel('cargo-van')} cargo van fee on an agreed $900 billing base, the dispatch charge is ${money(feeOn('cargo-van', 900))}, leaving ${money(900 - feeOn('cargo-van', 900))} before fuel and other costs. The same load on a Sprinter van at the ${getDispatchRateLabel('sprinter-van')} Sprinter fee would carry a ${money(feeOn('sprinter-van', 900))} charge. Add any empty miles home in the comparison. These figures are illustrative, not quoted rates.`],
      },
      {
        id: 'dispatch-support', title: 'When a van dispatcher helps',
        paragraphs: [`A van dispatcher can watch expedited boards, apply to broker networks, respond fast and plan the return trip. Rai Dispatch’s published fees are ${getDispatchRateLabel('cargo-van')} for cargo vans and ${getDispatchRateLabel('sprinter-van')} for Sprinter vans, with a dedicated dispatcher. ${NO_FORCED_DISPATCH_SENTENCE}`],
      },
    ],
    checklistTitle: 'Before your next van search',
    checklist: ['Cargo dimensions, doors and payload measured', 'Registration and authority checked', 'Insurance with cargo coverage on file', 'Return trip counted in the trip miles'],
    faqs: [
      { question: 'Where do cargo van owner operators find loads?', answer: 'On expedited load boards, through broker and courier networks, and from local businesses that ship parts and small freight. Approval requirements differ by network.' },
      { question: 'Do I need an MC number for a cargo van?', answer: 'For hire interstate carriers need operating authority, and many brokers require an MC number whatever the vehicle size. A USDOT number is generally required for interstate commerce at 10,001 pounds rating or more. Check FMCSA’s guidance for your setup.' },
      { question: 'Is a Sprinter van dispatched differently from a cargo van?', answer: `The search is similar, but a high roof Sprinter can carry taller and heavier freight. Rai Dispatch publishes separate fees: ${getDispatchRateLabel('sprinter-van')} for Sprinter vans and ${getDispatchRateLabel('cargo-van')} for cargo vans.` },
      { question: 'What does Rai Dispatch charge for van dispatch?', answer: `${getDispatchRateLabel('cargo-van')} for cargo vans and ${getDispatchRateLabel('sprinter-van')} for Sprinter vans, on the agreed revenue base for loads we book. ${DISPATCH_FEE_POLICY}` },
    ],
    related: [{ label: 'Cargo van dispatch services', href: '/equipment/cargo-van' }, { label: 'Sprinter van dispatch services', href: '/equipment/sprinter-van' }, { label: 'Expedited dispatch support', href: '/services/expedited-dispatch' }, { label: 'How to find box truck loads', href: '/resources/how-to-find-box-truck-loads' }, { label: 'Compare your cargo van load costs', href: '/tools/load-profit-calculator?equipment=cargo-van' }],
    sources: [SOURCE_USDOT],
  },
  {
    slug: 'semi-truck-dispatch-for-owner-operators',
    title: 'Semi truck dispatch for owner operators: how it works',
    metaTitle: 'Semi Truck Dispatch for Owner Operators',
    description: `How semi truck dispatch works for owner operators: what a dispatcher does, which trailers, what to prepare and what it costs (${DISPATCH_RATE_RANGE} by equipment).`,
    eyebrow: 'Carrier guide · Semi truck dispatch',
    published: PUBLISHED, readTime: '6 minute read',
    intro: 'Semi truck dispatch means a dispatcher finds and books freight for your tractor and trailer while you drive. For an owner operator with one semi truck, the dispatcher handles the load search, broker calls, rate negotiation, appointments and paperwork, and you approve every load. This guide explains how it works, which trailers it covers and what to prepare.',
    highlights: ['What the dispatcher does', 'Trailers covered and fees', 'What to prepare'],
    sections: [
      {
        id: 'what-it-covers', title: 'What a semi truck dispatcher does',
        paragraphs: ['A dispatcher searches load boards and broker contacts for freight that fits your trailer, lanes and schedule, negotiates the rate, sets up the broker paperwork, books the loads you approve, tracks appointments and follows up on rate confirmations, bills of lading and proof of delivery.', `${CARRIER_AUTHORITY_SENTENCE} ${NO_FORCED_DISPATCH_SENTENCE}`],
      },
      {
        id: 'trailers', title: 'Trailers and fees',
        paragraphs: ['Rai Dispatch publishes a fee for each equipment type. For a semi tractor, the most common setups are:'],
        table: { caption: 'Published dispatch fees for semi truck setups', headers: ['Setup', 'Published fee'], rows: [['Dry van', getDispatchRateLabel('dry-van')], ['Reefer', getDispatchRateLabel('reefer')], ['Flatbed', getDispatchRateLabel('flatbed')], ['Step deck', getDispatchRateLabel('step-deck')], ['Conestoga', getDispatchRateLabel('conestoga')], ['Power only (tractor only)', getDispatchRateLabel('power-only')], ['RGN or lowboy', getDispatchRateLabel('rgn-lowboy')], ['Car hauler', getDispatchRateLabel('car-hauler')], ['Tanker', getDispatchRateLabel('tanker')]] },
      },
      {
        id: 'prepare', title: 'What to prepare',
        paragraphs: ['Have your MC and USDOT numbers, certificate of insurance, W-9 and, if you factor, your notice of assignment ready. Give the dispatcher your trailer specifications, scaled payload, home base, preferred lanes, home time and the rate per mile you need to cover your costs.'],
        bullets: ['MC and USDOT numbers', 'Certificate of insurance and W-9', 'Trailer specifications and scaled payload', 'Home base, lanes and home time', 'Your minimum rate per mile'],
      },
      {
        id: 'choose', title: 'How to choose a semi truck dispatcher',
        paragraphs: ['Ask for the fee in writing, what it is charged on, and whether there are setup, monthly or other fees. Ask who your dispatcher is, how load approval works and how you can end the agreement. Avoid any service that books loads without your approval, asks to receive freight payments, or promises a weekly income.'],
      },
    ],
    checklistTitle: 'Before you start semi truck dispatch',
    checklist: ['Authority, insurance and W-9 ready', 'Trailer specs and payload recorded', 'Lanes, home time and minimum rate set', 'Fee and approval process confirmed in writing'],
    faqs: [
      { question: 'How much does semi truck dispatch cost?', answer: `Rai Dispatch charges ${DISPATCH_RATE_RANGE} of gross revenue by equipment on loads we book; most semi setups are ${getDispatchRateLabel('dry-van')} or ${getDispatchRateLabel('reefer')}. ${DISPATCH_FEE_POLICY}` },
      { question: 'Can I get a dispatcher for one semi truck?', answer: 'Yes. A single owner operator semi truck can have its own dedicated dispatcher. You approve every load and keep your own authority.' },
      { question: 'Does a semi truck dispatcher use my authority?', answer: CARRIER_AUTHORITY_SENTENCE },
    ],
    related: [{ label: 'Owner operator dispatch', href: '/carriers/owner-operators' }, { label: 'Dry van dispatch services', href: '/equipment/dry-van' }, { label: 'Reefer dispatch services', href: '/equipment/reefer' }, { label: 'Flatbed dispatch services', href: '/equipment/flatbed' }, { label: 'How to choose a truck dispatcher', href: '/resources/how-to-choose-a-truck-dispatcher' }, { label: 'Dispatch fees by equipment', href: '/pricing' }],
  },
  {
    slug: 'independent-truck-dispatcher-vs-dispatch-company',
    title: 'Independent truck dispatcher or dispatch company: how to choose',
    metaTitle: 'Independent Dispatcher vs Dispatch Company',
    description: 'Compare an independent truck dispatcher with a dispatch company: coverage, backup, fees, contracts and questions to ask before you sign.',
    eyebrow: 'Carrier guide · Choose dispatch support',
    published: PUBLISHED, readTime: '6 minute read',
    intro: 'Owner operators can hire an independent truck dispatcher, usually one person working on their own, or a dispatch company with several dispatchers. Both can do good work. The difference is mostly about coverage when your dispatcher is unavailable, how the work is documented and what the agreement says. This guide compares the two and lists the questions to ask either one.',
    highlights: ['Coverage and backup', 'Fees and contracts', 'Questions to ask'],
    sections: [
      {
        id: 'compare', title: 'How the two compare',
        paragraphs: ['The table compares typical arrangements. Individual dispatchers and companies vary, so check the actual terms.'],
        table: { caption: 'Typical differences, not rules', headers: ['Question', 'Independent dispatcher', 'Dispatch company'], rows: [['Who you work with', 'One person', 'A dedicated dispatcher plus a team'], ['Coverage when the dispatcher is off', 'Depends on the person', 'Usually a backup dispatcher or support line'], ['Fee structure', 'Percentage or flat weekly fee, varies', 'Percentage or flat fee, varies'], ['Written agreement', 'Varies', 'Usually a standard agreement'], ['Business registration', 'Check it', 'Check it']] },
      },
      {
        id: 'questions-to-ask', title: 'Questions to ask either one',
        bullets: ['What is the fee, what is it charged on and are there other fees?', 'Who approves each load, and how?', 'Who covers nights, weekends and the dispatcher’s days off?', 'Do you ever receive freight payments? (The answer should be no.)', 'How do I end the agreement, and what happens to booked loads?', 'Can I speak with current carriers?'],
        paragraphs: ['Check the business name, contact details and agreement before sharing carrier documents or load board access.'],
      },
      {
        id: 'rai', title: 'How Rai Dispatch works',
        paragraphs: [`Rai Dispatch is a dispatch company: each truck gets a dedicated dispatcher, and active carriers get 24/7 live dispatch support. Fees are ${DISPATCH_RATE_RANGE} of gross by equipment on loads we book. ${DISPATCH_FEE_POLICY} ${CARRIER_AUTHORITY_SENTENCE}`],
      },
    ],
    checklistTitle: 'Before you hire a dispatcher',
    checklist: ['Fee and billing base in writing', 'Load approval process agreed', 'Backup coverage confirmed', 'Cancellation and handover terms read'],
    faqs: [
      { question: 'Is an independent dispatcher cheaper than a dispatch company?', answer: 'Not necessarily. Fees vary for both. Compare the percentage or flat fee, what it is charged on and the services included, not the type of provider.' },
      { question: 'What should a truck dispatcher never do?', answer: 'Book loads without your approval, collect freight payments meant for you, or promise a guaranteed weekly income. Your agreement should make the approval process and payment flow clear.' },
    ],
    related: [{ label: 'How to choose a truck dispatcher', href: '/resources/how-to-choose-a-truck-dispatcher' }, { label: 'Dispatch agreement checklist', href: '/resources/truck-dispatch-service-agreement-checklist' }, { label: 'Dedicated dispatcher service', href: '/services/dedicated-dispatcher' }, { label: 'Self dispatch vs dispatch service', href: '/resources/self-dispatch-vs-dispatch-service' }, { label: 'Truck dispatch fees', href: '/resources/truck-dispatch-fees' }],
  },
];
