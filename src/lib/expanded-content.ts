import { DISPATCH_PRICING_SUMMARY, DISPATCH_RATE_RANGE, getDispatchRate, getDispatchRateLabel } from './dispatch-pricing';
import type { CarrierGuide, DispatchContent } from './dispatch-content';
import { ACTIVE_CARRIER_SUPPORT, SETUP_DESK_HOURS } from './constants';

export const ADDITIONAL_SERVICES: DispatchContent[] = [
  {
    slug: 'regional-dispatch',
    title: 'Regional truck dispatch services',
    metaTitle: `Regional Truck Dispatch Services | ${DISPATCH_RATE_RANGE} Fees`,
    description: `Regional truck dispatch with a dedicated dispatcher. Plan home time, pickup distance, reloads and appointments across the lower 48. Fees ${DISPATCH_RATE_RANGE} by equipment.`,
    eyebrow: 'Regional lanes · A workable weekly plan',
    intro: 'Regional dispatch starts with the area you want to run and the days you want to be available. Rai Dispatch helps owner operators and small fleets search freight within a practical region, review the full trip and approve loads that fit their equipment and schedule.',
    highlights: ['Home base and radius planning', 'Pickup and reload review', 'You approve the freight'],
    sections: [
      { id: 'define-region', title: 'Define your region in operating terms', paragraphs: ['A regional trucking plan is more useful when it names a home base, workable destinations and actual availability. Tell us the states you prefer, the cities or facilities you avoid, your maximum empty drive and whether overnight appointments fit your week. A map alone does not show those restrictions.', 'We use these details to narrow the load search. A carrier working within several neighboring states may have different needs from a driver who wants to return to the same city frequently. Discuss the difference before starting so the search reflects the work you are prepared to accept.'] },
      { id: 'weekly-plan', title: 'Plan the sequence, not just the first pickup', paragraphs: ['A short trip can still occupy several days when appointments, live unloading or a weekend intervene. We review when the truck should be empty, where it will be and whether the next pickup is practical. If a delivery changes, update the dispatch desk before the next load is booked.', 'For example, a Friday delivery near home may suit your week better than a higher paying trip that ends outside your preferred region. That decision belongs to you. We organize the load details and alternatives so the choice includes time and location as well as the posted rate.'], bullets: ['Start with the driver’s accurate available time.', 'Compare pickup deadhead and the likely next empty location.', 'Check appointment windows and handling requirements.', 'Set a clear latest return target when home time matters.'] },
      { id: 'equipment', title: 'Match regional freight to your equipment', paragraphs: ['A dry van, reefer, flatbed and box truck do not have the same loading needs. Share actual dimensions, payload, loading access and any handling limits. Regional box truck work may involve delivery access or liftgate requirements; reefer work adds temperature and appointment details; open deck freight requires careful dimension and equipment review.', 'We discuss load suitability and broker requirements before asking for approval. Regional coverage means remote dispatch support for suitable freight in the lower 48; it does not imply a local terminal, an established delivery contract or an available load in every city.'] },
      { id: 'start', title: 'Agree the support and fee before the first load', paragraphs: [`Dispatch fees range from ${DISPATCH_RATE_RANGE} of the agreed revenue base on loads we book, according to equipment type. Your dedicated dispatcher supports load search, rate discussions, booking coordination, broker communication and paperwork follow ups. Confirm the equipment rate, included tasks, invoice timing and cancellation terms in writing.`, 'Bring your current location, truck specifications, preferred states and schedule to the first conversation. We will review whether the service fits your operation and explain the next steps. You retain the decision to accept or decline each load.'] },
    ],
    checklistTitle: 'Your regional dispatch brief',
    checklist: ['Home base and preferred states', 'Pickup radius and destinations to avoid', 'Available days and home time target', 'Equipment dimensions and handling limits'],
    faqs: [
      { question: 'Can regional dispatch get me home every night?', answer: 'Daily home time depends on the actual load, appointments, distance and available freight. Tell us that requirement before onboarding so we can assess fit. It is not promised by a general regional dispatch plan.' },
      { question: 'Do you provide local truck dispatch near my location?', answer: 'Share your location, radius and equipment. We coordinate remotely and review whether the available service and freight fit local or regional work in your area.' },
      { question: 'Can I change my preferred region?', answer: 'Yes. Update your preferences and available dates before the next search. Existing bookings and their agreed obligations still need to be handled appropriately.' },
    ],
    related: [{ label: 'Compare local, regional and OTR plans', href: '/resources/local-vs-regional-vs-otr-trucking' }, { label: 'Nationwide service areas', href: '/service-areas' }, { label: 'OTR dispatch', href: '/services/otr-dispatch' }, { label: 'Box truck dispatch', href: '/equipment/box-truck' }, { label: 'Dry van dispatch for regional lanes', href: '/equipment/dry-van' }, { label: 'Dispatch pricing', href: '/pricing' }],
  },
  {
    slug: 'otr-dispatch', title: 'OTR and long haul truck dispatch services',
    metaTitle: `OTR & Long Haul Truck Dispatch | ${DISPATCH_RATE_RANGE} Fees`,
    description: `OTR dispatch across the lower 48 with a dedicated dispatcher. Review outbound loads, delivery windows, reloads and home time. Fees ${DISPATCH_RATE_RANGE} by equipment.`,
    eyebrow: 'Over the road dispatch · Plan the whole trip',
    intro: 'Over the road dispatch connects the load you can pick up today with the operation you want to run next week. Rai Dispatch supports long haul carriers with freight search, rate negotiation, broker communication and practical lane planning across the 48 contiguous states.',
    highlights: ['Outbound and reload planning', 'Long haul appointment coordination', 'Carrier controlled load approval'],
    sections: [
      { id: 'trip-plan', title: 'Start with the full time away from home', paragraphs: ['Tell us when the truck is empty, the regions you will run and the date you want to return. Include planned maintenance, time off and equipment restrictions. An OTR plan should reflect the driver’s real availability instead of filling a calendar with miles that cannot be completed.', 'The proposed trip needs enough time for pickup, travel, loading, unloading and the next appointment. Carriers and drivers remain responsible for safe operation and applicable requirements. We use accurate status updates from your operation to avoid arranging freight around outdated assumptions.'] },
      { id: 'outbound', title: 'Evaluate the destination before accepting the outbound load', paragraphs: ['The highest posted rate is not always the most suitable trip. Review the empty drive to pickup, loaded distance, expected delivery time and where the equipment will be available afterward. A destination outside your preferred network can create a costly reposition or an unwanted extension of the trip.', 'We help compare current options and discuss rates with the broker. Potential reloads are part of planning, but freight is only confirmed after the necessary approvals and booking. Treat an unbooked return load as an option to investigate, not as money already earned.'] },
      { id: 'communication', title: 'Keep long haul communication specific', paragraphs: ['On a multi day trip, a small schedule change can affect the next load. Report departure, arrival, loading and delivery changes through the agreed contact method. Clear updates give the dispatch desk time to ask about appointment changes or revise the next search.', 'Before pickup, confirm contact details, reference numbers, commodity information and any special instructions. Reefer temperature requirements, flatbed dimensions, power only trailer arrangements and dry van handling conditions all need their own review. The equipment name by itself does not establish that a load will fit.'], bullets: ['Confirm written pickup and delivery instructions.', 'Share changes in truck availability promptly.', 'Keep records supporting detention or other requests.', 'Review the next pickup only against the updated schedule.'] },
      { id: 'review', title: 'Review completed trips using consistent measures', paragraphs: ['A useful trip review includes total miles, empty miles, days committed, waiting time and documented expenses. Those measures help you decide whether to repeat a lane, change the pickup radius or shorten time away. Gross load pay by itself does not show the effect on your business.', `Our percentage dispatch fee is ${DISPATCH_RATE_RANGE} by equipment, with the exact rate, revenue base and scope agreed before service. Rai Dispatch provides ${ACTIVE_CARRIER_SUPPORT} through your assigned dispatcher and team coverage. New carrier setup desk hours are ${SETUP_DESK_HOURS}. Keep the active load contact and escalation details accessible before departure.`] },
    ],
    checklistTitle: 'Before planning an OTR run',
    checklist: ['Current empty location and available time', 'Preferred outbound regions and avoided lanes', 'Home time date and trip length preference', 'Equipment specifications and broker requirements'],
    faqs: [
      { question: 'Do you offer coast to coast truck dispatch?', answer: 'We support suitable long haul operations across the lower 48. Share your equipment and preferred lanes so we can review the service fit and current freight options.' },
      { question: 'Are backhauls or return loads guaranteed?', answer: 'No. We consider return options when planning, but availability, requirements and appointments change. A particular load must be approved and booked before it is treated as confirmed.' },
      { question: 'Can a small fleet use OTR dispatch support?', answer: 'Yes. Identify each truck, its availability and the people authorized to approve loads. We review the coordination needs and service scope with the fleet before onboarding.' },
    ],
    related: [{ label: 'Local, regional or OTR planning guide', href: '/resources/local-vs-regional-vs-otr-trucking' }, { label: 'Small fleet dispatch', href: '/carriers/small-fleets' }, { label: 'Backhaul and reload support', href: '/services/backhaul-dispatch' }, { label: 'Dry van dispatch', href: '/equipment/dry-van' }, { label: 'Reefer dispatch', href: '/equipment/reefer' }, { label: 'Evaluate a freight rate', href: '/resources/evaluate-freight-rate-per-mile' }],
  },
  {
    slug: 'dedicated-dispatcher', title: 'Dedicated truck dispatcher for owner operators and fleets',
    metaTitle: 'Dedicated Truck Dispatcher | Box Trucks & Small Fleets',
    description: `A dedicated dispatcher plus ${ACTIVE_CARRIER_SUPPORT}. Box trucks ${getDispatchRateLabel('box-truck')}; free setup and carrier approved loads.`,
    eyebrow: 'Your dispatch contact · A clear working relationship',
    intro: `Rai Dispatch provides a dedicated dispatcher for each truck to coordinate agreed load search, rate negotiation, bookings, broker communication and paperwork follow ups. We provide ${ACTIVE_CARRIER_SUPPORT} through assigned dispatchers and team backup coverage. Your assigned contact works from your equipment profile, available schedule and preferred lanes; you approve or decline each load. The service supports owner operators and small fleets, including box trucks, 26 foot straight trucks and 53 foot dry vans across the lower 48 states. A dedicated dispatcher and free setup are included in our percentage dispatch plan: ${getDispatchRateLabel('box-truck')} for box trucks and ${getDispatchRateLabel('dry-van')} for dry vans, with published percentages for other equipment types.`,
    highlights: ['Dedicated dispatcher for each truck', ACTIVE_CARRIER_SUPPORT, 'Free setup'],
    sections: [
      { id: 'working-profile', title: 'Start with the truck you actually operate', paragraphs: ['Your dispatcher needs the equipment, available payload, current location, preferred lanes, avoided destinations, home time needs and the people who can approve bookings. Identify which details are fixed and which change from trip to trip. Keep the profile current when a truck is replaced, a driver’s schedule changes or a handling restriction applies.', 'For a box truck, include interior measurements, door opening, loading access, liftgate capability and the delivery work your driver accepts. A 26 foot truck description alone does not establish whether a shipment fits. Tell your dispatcher when the truck will be empty and ready, rather than only giving the current delivery appointment.', 'For a dry van, include the trailer length, interior dimensions, door type and scaled empty weight, and say whether you accept live loads, drop and hook and driver assist. Tell your dispatcher whether you run regional or OTR lanes and when the truck needs to be home.'], links: [{ label: 'Box truck dispatch: load fit checks and fee', href: '/equipment/box-truck' }, { label: 'Dry van dispatch: 53 foot load fit and fee', href: '/equipment/dry-van' }] },
      { id: 'responsibilities', title: 'What your dedicated dispatcher handles', paragraphs: ['Agree the handoffs before the first load search. Your dispatcher coordinates the agreed administrative work, while your carrier supplies accurate operating information and makes the load decision. This gives the driver and carrier office one consistent record to work from.'], table: { caption: 'A practical division of dispatch work and carrier decisions', headers: ['Stage', 'Dispatcher coordinates', 'Carrier supplies or decides'], rows: [['Find suitable freight', 'Search and clarify cargo, appointments and booking requirements', 'Actual truck capabilities, available time and lane preferences'], ['Review a proposal', 'Present compensation, known miles, handling and unresolved questions', 'Approve or decline the complete load proposal'], ['After approval', 'Booking details, agreed broker updates and appointment follow ups', 'Actual truck status, driver instructions and operational decisions'], ['Close the load', 'Collect and organize agreed delivery and accessorial records', 'Signed records, expense evidence and the next available time']] } },
      { id: 'approval', title: 'Use an explicit load approval process', paragraphs: ['Agree how the proposed load will be presented and how you will approve it. A useful summary includes the route, dates, appointments, compensation, empty miles and important handling requirements. Clarify any missing details before giving the booking approval.', 'You keep control of the operation and can decline freight that does not fit. If several people work in the carrier’s office, identify the authorized decision maker so the desk does not receive conflicting instructions. A quick answer is helpful only when it is also a clear answer.'], bullets: ['Name the people authorized to approve loads.', 'Choose the communication channel for approval.', 'Review written terms and special requirements.', 'Tell the desk promptly when availability changes.'] },
      { id: 'updates', title: 'Set expectations for updates and escalation', paragraphs: ['Discuss when routine updates are expected, which issues need a call and who receives time sensitive changes. Loading delays, equipment problems and appointment conflicts are easier to address when the relevant information reaches the right contact promptly.', `Your dedicated dispatcher is your primary contact, with team backup providing ${ACTIVE_CARRIER_SUPPORT}. The coverage is shared across the team; it does not depend on one person working every hour. Confirm your primary contact, backup contact and escalation channel during onboarding. New carrier setup desk hours are ${SETUP_DESK_HOURS}.`] },
      { id: 'scope', title: 'Separate a dedicated dispatcher from dedicated freight', paragraphs: ['A dedicated dispatcher and a dedicated lane are different arrangements. The first concerns who supports your carrier operation. The second concerns a particular recurring freight commitment, which needs its own confirmed schedule, requirements and agreement.', `Our ${ACTIVE_CARRIER_SUPPORT} covers the agreed dispatch work and active load communication. It does not guarantee available freight, contracted lanes or a volume of loads at every hour. Percentage dispatch fees are ${DISPATCH_RATE_RANGE} by equipment. Review the service scope, billing base and support contact process before starting.`] },
    ],
    checklistTitle: 'Agree this with your dispatcher',
    checklist: ['Equipment and lane profile for each truck', 'Load approval contact and channel', '24/7 active carrier contact and team escalation process', 'Setup desk hours, backup contacts and fee terms'],
    faqs: [
      { question: 'Will I have a dedicated dispatcher for my box truck?', answer: `Yes. Rai Dispatch provides a dedicated dispatcher for each truck, including box trucks and 26 foot straight trucks. Your contact uses the truck’s actual dimensions, loading capabilities, lane preferences and availability when reviewing freight. Box truck dispatch is ${getDispatchRateLabel('box-truck')}, and you approve each load.` },
      { question: 'Will I have a dedicated dispatcher for my dry van?', answer: `Yes. Rai Dispatch provides a dedicated dispatcher for each truck, including 53 foot dry vans on regional or OTR lanes. Your contact works from your trailer profile, empty location, lane preferences and home time when reviewing freight. Dry van dispatch is ${getDispatchRateLabel('dry-van')}, and you approve each load.` },
      { question: 'Is a dedicated dispatcher an extra charge?', answer: `A dedicated dispatcher and free setup are included in Rai Dispatch’s published percentage dispatch plan. Box truck service is ${getDispatchRateLabel('box-truck')} and dry van service is ${getDispatchRateLabel('dry-van')}; the full equipment schedule is ${DISPATCH_RATE_RANGE}. Confirm the billing base and included tasks in the written agreement before starting.` },
      { question: 'Can a small fleet use this service for more than one truck?', answer: 'Yes. We provide a dedicated dispatcher for each truck. Keep each truck’s specifications, availability and load approvals separate, and identify who in your fleet can make booking decisions. Confirm the contacts and coverage arrangement during onboarding.' },
      { question: 'Does this include guaranteed dedicated lanes?', answer: 'No. Dedicated freight requires a separately confirmed arrangement. A dispatcher relationship alone does not establish recurring loads, a particular lane or a promised weekly gross.' },
      { question: 'How does 24/7 support work with a dedicated dispatcher?', answer: `Rai Dispatch provides ${ACTIVE_CARRIER_SUPPORT}. Your assigned dispatcher remains your primary contact, and team backup maintains coverage when that person is unavailable. Keep your primary, backup and escalation contact details accessible to the carrier office and driver.` },
      { question: 'Are new carrier setup hours also 24/7?', answer: `Our new carrier setup desk hours are ${SETUP_DESK_HOURS}. The separate active carrier service provides ${ACTIVE_CARRIER_SUPPORT} after onboarding under the agreed service scope.` },
    ],
    related: [{ label: 'Box truck dispatch services and equipment fit', href: '/equipment/box-truck' }, { label: 'Dry van dispatch services and trailer fit', href: '/equipment/dry-van' }, { label: 'Dispatch pricing by equipment', href: '/pricing' }, { label: 'Dispatch service agreement checklist', href: '/resources/truck-dispatch-service-agreement-checklist' }, { label: 'Box truck load search and availability worksheet', href: '/resources/how-to-find-box-truck-loads' }, { label: 'Small fleet dispatch support', href: '/carriers/small-fleets' }, { label: 'Contact Rai Dispatch', href: '/contact' }],
  },
  {
    "slug": "expedited-dispatch",
    "title": "Expedited truck dispatch support",
    "metaTitle": "Expedited Truck Dispatch | Time Sensitive Freight",
    "description": "Expedited dispatch support for suitable cargo vans, box trucks, hotshots and trucks. Review readiness, delivery deadlines and load instructions before booking.",
    "eyebrow": "Time sensitive freight · Confirm the details first",
    "intro": "An urgent shipment needs a truck that is genuinely ready, accurate dimensions and a delivery plan the carrier can complete. Rai Dispatch helps review expedited opportunities and coordinate the booking details for suitable equipment. Tell us the pickup location, available time and operating limits so urgency does not replace a proper load review.",
    "highlights": [
      "Pickup readiness checked",
      "Deadline and handling review",
      "Carrier approved expedited loads"
    ],
    "availability": `Rai Dispatch provides ${ACTIVE_CARRIER_SUPPORT}. Expedited freight remains subject to equipment fit, broker acceptance, availability and carrier approval. New carrier setup desk hours are ${SETUP_DESK_HOURS}.`,
    "sections": [
      {
        "id": "ready",
        "title": "Establish when the truck can actually load",
        "paragraphs": [
          "Give the dispatcher the truck's present location and the earliest realistic arrival at pickup. Include time to finish an existing delivery, prepare the equipment and reach the facility. An estimated empty time should be identified as an estimate and updated when circumstances change.",
          "Readiness also includes the driver, usable payload, door opening and loading equipment. A cargo van near the shipper may still be unsuitable for a tall pallet. A box truck may need a liftgate or dock compatible floor height. We collect these details before treating proximity as a reason to book."
        ]
      },
      {
        "id": "deadline",
        "title": "Translate an urgent request into a workable schedule",
        "paragraphs": [
          "Ask whether the pickup is ready now, whether the stated delivery time is an appointment or a deadline, and who can receive the freight. Clarify the time zone, check in process and any limits on early or late arrival. A message saying “ASAP” leaves too much unresolved.",
          "The carrier and driver must decide whether the trip fits their availability and safe operating limits. We coordinate the information and seek clarification when the schedule changes. Expedited dispatch does not authorize speeding, skipped rest or a delivery promise based only on map mileage."
        ],
        "bullets": [
          "Confirm freight readiness and pickup contact.",
          "Record the delivery time zone and receiving hours.",
          "Check driver availability and all planned stops.",
          "Agree the contact for changes during the trip."
        ]
      },
      {
        "id": "equipment",
        "title": "Choose equipment from the shipment requirements",
        "paragraphs": [
          "Time sensitive freight can call for a cargo or Sprinter van, box truck, hotshot combination or full size trailer. The correct choice depends on the cargo and instructions, not simply on which vehicle is smallest. Provide piece dimensions, total weight, stacking restrictions, loading method and any temperature or securement requirements.",
          "Clarify exclusive use instructions before considering other freight. If the load must travel alone or follow a specified sequence, spare cargo space is not permission to add a pickup. Special handling, high value cargo or other unusual requirements need a separate capability review."
        ]
      },
      {
        "id": "example",
        "title": "A hypothetical deadline review",
        "paragraphs": [
          "Suppose a box truck is expected to finish unloading at 10 AM and an urgent pickup is 50 miles away. Before agreeing to an 11 AM pickup, verify the actual release time, facility exit process, travel conditions and loading appointment. A delay at the first stop can invalidate the proposed schedule.",
          "We would seek a confirmed pickup window and present the revised details for carrier approval. If the timing does not work, the next step is to decline or discuss an alternative. This example describes a decision process, not a service time guarantee."
        ]
      },
      {
        "id": "scope",
        "title": "Confirm communication and the dispatch fee",
        "paragraphs": [
          "Identify who needs pickup, departure and delivery updates and how those updates should be sent. Keep the written instructions accessible to the driver. If a problem develops, report the actual status promptly so the responsible parties can decide what changes are possible.",
          `Rai Dispatch provides a dedicated dispatcher for the agreed work. Published fees: ${DISPATCH_PRICING_SUMMARY} Confirm the billing base, service scope and communication arrangements before booking.`
        ]
      }
    ],
    "checklistTitle": "Send a complete expedited load brief",
    "checklist": [
      "Actual empty location and earliest pickup readiness",
      "Cargo dimensions, weight and loading method",
      "Pickup window, delivery deadline and time zones",
      "Driver availability and agreed escalation contacts"
    ],
    "faqs": [
      {
        "question": "Does expedited dispatch mean 24/7 support?",
        "answer": `Yes. Rai Dispatch provides ${ACTIVE_CARRIER_SUPPORT}, with your assigned dispatcher and team backup coverage. Confirm your active load contact and escalation process during onboarding. New carrier setup desk hours are ${SETUP_DESK_HOURS}; live support does not guarantee available freight or delivery timing.`
      },
      {
        "question": "Can you guarantee same day delivery?",
        "answer": "No. A particular trip must be reviewed against freight readiness, distance, appointments, equipment and driver availability. Delivery commitments belong in the approved load terms."
      },
      {
        "question": "Is expedited freight only for cargo vans?",
        "answer": "No. Different shipments may require vans, box trucks, hotshots or larger trailers. Actual dimensions, payload and handling instructions determine suitability."
      }
    ],
    "related": [
      {
        "label": "Cargo van dispatch",
        "href": "/equipment/cargo-van"
      },
      {
        "label": "Box truck dispatch",
        "href": "/equipment/box-truck"
      },
      {
        "label": "Hotshot dispatch",
        "href": "/equipment/hotshot"
      },
      {
        "label": "Rate confirmation checklist",
        "href": "/resources/rate-confirmation-checklist"
      },
      {
        "label": "Dispatch pricing",
        "href": "/pricing"
      }
    ]
  },
  {
    "slug": "backhaul-dispatch",
    "title": "Backhaul and reload dispatch support",
    "metaTitle": "Backhaul & Return Load Dispatch Services",
    "description": "Plan backhauls, return loads and reloads with a dedicated dispatcher. Compare pickup distance, appointments and home time before approving the next shipment.",
    "eyebrow": "The next load · A practical return plan",
    "intro": "The end of one delivery is the starting point for the next load search. Rai Dispatch helps owner operators and fleets review backhaul and reload options around their actual empty location, available time and next destination. Your return plan can include home time or another working region, with each load approved separately.",
    "highlights": [
      "Return destination clarified",
      "Updated empty time planning",
      "Total trip comparisons"
    ],
    "sections": [
      {
        "id": "define-return",
        "title": "Tell us where the truck needs to be next",
        "paragraphs": [
          "A backhaul commonly describes freight on a return leg; a reload can take the truck toward a different destination. Specify whether your priority is returning to a home base, reaching a preferred market or continuing an OTR trip. These are different search objectives and may produce different options.",
          "Share the latest acceptable arrival date as well as the destination. A load headed toward home may still miss your schedule because of a delivery appointment or weekend closure. Identify firm commitments before considering a longer detour or another overnight stop."
        ]
      },
      {
        "id": "availability",
        "title": "Build the search from a reliable empty time",
        "paragraphs": [
          "The expected end of the current load needs to include unloading, document collection and any required equipment preparation. A reefer may need a washout; a power only tractor may have trailer return obligations; an open deck carrier may need time to remove and store securement equipment.",
          "We can discuss possible next loads while you are still under a shipment, but the availability estimate must stay current. Report delays promptly. A promising posting is not a confirmed booking, and an uncertain unload time should not be presented to the next broker as a firm commitment."
        ],
        "bullets": [
          "Identify the actual empty location.",
          "Allow for unloading and equipment preparation.",
          "Check obligations attached to the current trailer.",
          "Update the desk when the delivery schedule changes."
        ]
      },
      {
        "id": "compare",
        "title": "Compare the return load with the complete alternative",
        "paragraphs": [
          "Review the empty drive to pickup, the loaded route and any remaining miles to your destination. Add waiting, loading and delivery time. A backhaul that pays something is not automatically a better choice than another plan; extra time and costs can consume the benefit.",
          "For a hypothetical comparison, a truck has a 300 mile direct drive home. A proposed return load needs 70 empty miles, 250 loaded miles and another 100 miles after delivery. The freight option totals 420 miles, or 120 more than the direct drive. Compare the confirmed compensation against those extra miles, appointment time, dispatch fees and your own costs.",
          "That arithmetic does not determine profitability. A late delivery might also change home time or the next booked job. We organize the options so the carrier can make the decision with the known facts, while keeping unconfirmed opportunities separate."
        ]
      },
      {
        "id": "book",
        "title": "Review the reload as a new booking",
        "paragraphs": [
          "Do not skip equipment or broker checks just because a load is on the way back. Confirm commodity, dimensions, weight, loading access, appointments, payment terms and any restrictions. The carrier's approval of the outbound load does not approve a separate return shipment.",
          "Keep the confirmations and delivery documents for each load clearly identified. If the return trip involves a partial shipment, check co loading permission and the complete stop sequence. A change to one booking may require a fresh review of the others."
        ]
      },
      {
        "id": "scope",
        "title": "Agree the dispatch scope before the return search",
        "paragraphs": [
          "A dedicated dispatcher can support return load search, rate discussions, broker communication and booking coordination within the agreed service. Tell us if you booked the outbound load independently so responsibilities and the fee treatment are clear.",
          `Published dispatch fees are ${DISPATCH_RATE_RANGE} by equipment on loads we book, with the billing base agreed in writing. Backhaul planning does not guarantee freight, a particular rate or a return home date. Bring the current delivery details and destination to the discussion so we can review whether the service fits.`
        ]
      }
    ],
    "checklistTitle": "Your backhaul search brief",
    "checklist": [
      "Delivery location and realistic empty time",
      "Next destination and latest acceptable arrival",
      "Pickup radius, equipment limits and trailer obligations",
      "Carrier approval contact and written fee terms"
    ],
    "faqs": [
      {
        "question": "Are backhauls guaranteed?",
        "answer": "No. Suitable freight, broker approval, equipment and appointments must align. A return load is confirmed only after the required approvals and booking."
      },
      {
        "question": "Can I request a backhaul for an outbound load I booked myself?",
        "answer": "You can request a service fit review. Share the existing booking and clarify which work Rai Dispatch will handle and which dispatched loads are subject to the fee."
      },
      {
        "question": "Will any paying return load reduce my costs?",
        "answer": "Not necessarily. Compare the entire route, extra miles, waiting, handling requirements and fees against your actual alternatives before deciding."
      }
    ],
    "related": [
      {
        "label": "Review deadhead miles",
        "href": "/resources/reduce-deadhead-miles"
      },
      {
        "label": "OTR dispatch",
        "href": "/services/otr-dispatch"
      },
      {
        "label": "Rate per mile calculation",
        "href": "/resources/evaluate-freight-rate-per-mile"
      },
      {
        "label": "Partial load planning",
        "href": "/resources/partial-truckload-vs-ltl"
      },
      {
        "label": "Route and lane strategy",
        "href": "/services/route-strategy"
      },
      {
        "label": "Dry van dispatch and reload planning",
        "href": "/equipment/dry-van"
      }
    ]
  },
];

export const ADDITIONAL_GUIDES: CarrierGuide[] = [
  {
    slug: 'what-does-a-truck-dispatcher-do',
    title: 'What does a truck dispatcher do for an owner operator?',
    metaTitle: 'What Does a Truck Dispatcher Do? Carrier Guide',
    description: 'See how truck dispatch works from load search to delivery paperwork. Compare dispatcher tasks, carrier decisions, fees and a practical load approval example.',
    eyebrow: 'Carrier guide · From empty truck to completed load',
    published: '2026-10-30', readTime: '6 minute read',
    intro: 'A truck dispatcher supports the work around a carrier’s loads: searching suitable freight, discussing rates, coordinating bookings, communicating changes and organizing documents. The carrier supplies the truck, driver and operating information and decides which loads to accept. A useful dispatch arrangement makes each handoff clear before the first search.',
    highlights: ['A complete load workflow', 'Clear carrier approval', 'Tasks and fees explained'],
    sections: [
      {
        id: 'truck-profile', title: '1. Turn truck availability into a search brief',
        paragraphs: ['The starting point is an accurate truck profile. Your dispatcher needs the equipment dimensions and payload, current location, realistic empty time, preferred lanes, home time target and handling restrictions. These details turn “find me a load” into a search that can produce workable options.', 'For example, a box truck with no liftgate and a reefer ready after a washout need different searches. If the driver is delayed at the current receiver, update the available time before the next pickup is discussed. A dispatcher works from the information the carrier provides.'],
      },
      {
        id: 'search-review', title: '2. Search freight and check the complete trip',
        paragraphs: ['Load search can include approved load board access and the broker contacts used for your operation. A posted opportunity still needs review: is it available, does the equipment fit, will the broker accept the carrier, and can the appointments work? The dispatcher helps collect answers and presents suitable options.', 'Rate negotiation belongs alongside that review. The offered compensation should be considered with pickup deadhead, loaded miles, loading work, waiting and the destination. A higher posted rate may involve more time or empty miles, so the carrier needs the whole trip before deciding.'],
        table: { caption: 'Information a carrier needs before load approval', headers: ['Part of the proposal', 'What to confirm'], rows: [['Route and timing', 'Pickup and delivery locations, dates, appointments and time zones'], ['Equipment fit', 'Commodity, dimensions, weight, loading method and special instructions'], ['Trip economics', 'Agreed pay, known empty miles, loaded miles and extra work'], ['Carrier acceptance', 'Broker requirements, approval status and unresolved conditions']] },
      },
      {
        id: 'approval', title: '3. Obtain carrier approval and keep the written terms',
        paragraphs: ['At Rai Dispatch, you approve or decline the proposed load. Agree who can give that approval and how it is recorded. The dispatcher then coordinates the booking within the agreed scope and helps check that the written rate confirmation matches the approved details.', 'Suppose a dry van is available Tuesday afternoon, but a proposed pickup has a Tuesday morning appointment. The useful response is to clarify a later window before requesting approval. A good looking route and rate do not make the original timing possible. If the broker changes the window, review the revised delivery plan too.'],
      },
      {
        id: 'in-transit', title: '4. Keep appointments and status updates connected',
        paragraphs: ['After booking, the driver and carrier provide actual status while the dispatch desk handles the agreed broker communication and appointment follow ups. Keep pickup references, contacts and written instructions accessible. Report a delay with the current location, actual status and best available estimate.', `For a detention or other accessorial request, preserve the agreed terms, arrival and departure records, notices and receipts. The dispatcher can organize and follow up on the request; the responsible party decides approval under the load terms. Rai Dispatch provides ${ACTIVE_CARRIER_SUPPORT}; keep the agreed contact and escalation process accessible during the trip.`],
      },
      {
        id: 'close-load', title: '5. Close the paperwork and prepare the next search',
        paragraphs: ['A completed delivery still needs a signed record and any supporting documents sent through the carrier’s agreed billing or factoring process. Dispatch paperwork support can help collect and organize those records. Keep the load number, documents and outstanding requests together so the next person can follow the file.', 'Review the actual empty location and time before searching for the next load. If the truck needs cleaning, trailer return or maintenance, include that work in availability. Compare the planned trip with actual total miles and time so future searches use better information.'],
      },
      {
        id: 'scope-cost', title: 'What is included in a truck dispatch service?',
        paragraphs: [`Rai Dispatch’s support includes agreed load search, rate negotiation, booking coordination, broker communication, route planning and paperwork follow ups. A dedicated dispatcher and free setup are included. Published percentage fees are ${DISPATCH_RATE_RANGE} by equipment; the agreement confirms the billing base and detailed scope.`, 'Ask separately about subscriptions, insurance, permits, compliance management, accounting and other services. The carrier retains responsibility for its operation. FMCSA explains that the actual activities and relationships determine whether a dispatch service needs broker authority; the job title alone does not settle that question.'],
      },
    ],
    checklistTitle: 'Your first dispatch conversation',
    checklist: ['Truck specifications and current availability', 'Preferred lanes and home time needs', 'Authorized load approval contact', 'Written service scope, fee base and support hours'],
    faqs: [
      { question: 'Does a dispatcher find loads for owner operators?', answer: 'Load search is a core part of the agreed service. Each opportunity still depends on equipment fit, carrier and broker approval, timing and availability. Rai Dispatch presents loads for the carrier’s decision.' },
      { question: 'Can I reject a load offered by the dispatcher?', answer: 'Yes. At Rai Dispatch, the carrier approves or declines loads. Share the reason and any changed operating preferences so the next search reflects what you can accept.' },
      { question: 'Is truck dispatch the same as finding a driving job?', answer: 'No. This service supports a carrier operating its own equipment and authority as applicable. It does not provide employment, a truck, a driver or a dispatch training course.' },
      { question: 'Does dispatch take over carrier compliance and safety?', answer: 'No. The carrier and driver remain responsible for safe and lawful operation. Any additional administrative services must be specified separately in the agreement.' },
    ],
    related: [{ label: 'Truck dispatch services and scope', href: '/services' }, { label: 'Owner operator dispatch support', href: '/carriers/owner-operators' }, { label: 'Dispatch fees by equipment', href: '/resources/truck-dispatch-fees' }, { label: 'Prepare for carrier onboarding', href: '/resources/carrier-onboarding-checklist' }, { label: 'Truck dispatcher vs freight broker', href: '/resources/truck-dispatcher-vs-freight-broker' }],
    sources: [{ label: 'FMCSA: definitions of broker and bona fide agents', href: 'https://www.fmcsa.dot.gov/regulations/federal-register-documents/2023-13080' }],
  },
  {
    slug: 'how-to-find-box-truck-loads',
    title: 'How to find box truck loads that fit your operation',
    metaTitle: 'Find Box Truck Loads | 26 Foot & Straight Trucks',
    description: 'Find and evaluate box truck loads using actual dimensions, payload, loading access and trip costs. A practical search worksheet for straight truck carriers.',
    eyebrow: 'Carrier guide · Better box truck load searches',
    published: '2026-10-30', updated: '2026-12-17', readTime: '8 minute read',
    intro: 'Finding box truck loads starts with a precise equipment profile and a workable search area. A 26 foot box truck, a shorter straight truck and a liftgate equipped delivery truck can qualify for different work. Use this worksheet to narrow the search, ask better booking questions and compare a load with the cost of the whole trip.',
    highlights: ['Copyable truck availability brief', 'Load search and booking questions', 'Two offer cost comparison'],
    sections: [
      {
        id: 'equipment-sheet', title: 'Build a one page equipment sheet before searching',
        paragraphs: ['Record the actual interior dimensions, door opening, usable payload and loading capabilities. Keep the measurements in a form you can send to the dispatcher or broker. A description such as “26 foot box truck” does not establish the door height, pallet layout or weight you can carry.', 'Separate what the truck can do from the work the driver accepts. Liftgate capacity, pallet jack availability, dock compatibility, inside delivery and driver assistance all affect the booking. Confirm loading and unloading arrangements at both ends.'],
        table: { caption: 'Box truck load search worksheet', headers: ['Record this', 'Use it to check'], rows: [['Interior length × width × height', 'Whether each piece and the complete arrangement fit'], ['Door opening and access', 'Whether the freight can enter and be unloaded as planned'], ['Actual available payload', 'Whether the shipment weight fits this truck’s operating limits'], ['Liftgate, pallet jack and dock access', 'Whether the pickup and delivery methods are workable'], ['Current location and available time', 'Whether the truck can reach the pickup window'], ['Accepted delivery work', 'Whether driver assist, inside delivery or extra stops are agreed']] },
      },
      {
        id: 'availability-brief', title: 'Send a clear availability brief to your dispatcher',
        links: [{ label: 'See how Rai Dispatch matches straight trucks to loads', href: '/equipment/box-truck' }],
        paragraphs: ['Copy these fields into your agreed message channel and replace the blanks with current information. Keep the measured equipment sheet with the truck profile; use this shorter brief for each new search. It gives your dedicated dispatcher a specific starting point without resending your entire carrier packet.', 'State the time zone and whether readiness is confirmed or estimated. If unloading is still underway, mark the time as an estimate and update it when the truck is released. Keep private carrier documents in the submission process agreed with the team rather than attaching them to every load inquiry.'],
        table: { caption: 'Copyable box truck availability brief: complete for each truck', headers: ['Field', 'Text to complete'], rows: [['Truck and equipment', 'Truck ID: ___; box length/configuration: ___; equipment sheet last checked: ___'], ['Ready location and time', 'Empty ZIP: ___; ready date/time/time zone: ___; confirmed or estimated: ___'], ['Search area and destination', 'Pickup radius: ___; preferred destinations: ___; destinations to avoid: ___'], ['Schedule', 'Must be home by date/time: ___; overnight work accepted: ___'], ['Delivery work', 'Dock / liftgate / inside delivery accepted: ___; driver assist limits: ___'], ['Approval', 'Authorized carrier contact: ___; approval channel: ___; other load already under review: ___']] },
      },
      {
        id: 'search-sources', title: 'Use freight sources with the right equipment filters',
        paragraphs: ['A load board can provide a starting list of opportunities; existing broker relationships can provide another. Use the provider’s available straight truck or box truck equipment filters and confirm the actual shipment details with the posting party. Check whether your current insurance, authority history and equipment meet the broker’s requirements before assuming a listing is available to your carrier.', 'DAT publishes a box truck load board option, including information for 26 foot trucks. It is one example of a search tool, not a promise of loads in a particular area or a recommendation to purchase a subscription. Review the platform’s current terms, authorized access and costs for your operation.', 'If you use a dispatcher, agree which searches and calls they handle and how you share loads you find independently. Keep one current truck calendar so an attractive second posting does not create a conflicting booking.'],
      },
      {
        id: 'load-questions', title: 'Ask these questions before treating a load as a match',
        paragraphs: ['Ask for piece dimensions as well as pallet count and total weight. Two shipments with the same number of pallets can have different heights, overhang, stacking restrictions and handling needs. An empty space calculation also needs a workable loading plan.', 'Confirm whether the job is dock to dock, requires a liftgate, includes residential or inside delivery, or has additional stops. Clarify appointment windows, receiving hours, who unloads and what happens if delivery access differs from the instructions.'],
        bullets: ['What are the dimensions and weight of every handling unit?', 'Is stacking permitted, and is the load exclusive use?', 'How will the freight be loaded and unloaded at each stop?', 'What driver labor, equipment and access are required?', 'Are the pickup, delivery and rate details confirmed in writing?'],
      },
      {
        id: 'trip-example', title: 'Compare two box truck offers on the same basis',
        paragraphs: ['Suppose two hypothetical offers each pay $900 for 300 loaded miles. Both advertise $3.00 per loaded mile, but Offer A has 75 empty miles to pickup and Offer B has 150. Offer B also includes two additional delivery stops. The identical headline rate leaves out differences that matter to the carrier.', `At Rai Dispatch’s ${getDispatchRateLabel('box-truck')} box truck fee on an agreed $900 billing base, the dispatch charge is $${900 * getDispatchRate('box-truck') / 100} and $${900 - 900 * getDispatchRate('box-truck') / 100} remains before operating expenses. Divide that amount by the known miles for each offer rather than using the loaded miles alone.`],
        table: { caption: 'Illustrative offers, not live freight rates or earnings forecasts', headers: ['Comparison', 'Offer A', 'Offer B'], rows: [['Example agreed pay / billing base', '$900', '$900'], ['Loaded miles', '300', '300'], ['Empty miles to pickup', '75', '150'], ['Known trip miles', '375', '450'], ['Gross per known trip mile', '$2.40', '$2.00'], [`Dispatch charge at ${getDispatchRateLabel('box-truck')}`, `$${900 * getDispatchRate('box-truck') / 100}`, `$${900 * getDispatchRate('box-truck') / 100}`], ['After dispatch fee per known mile, before expenses', `$${((900 - 900 * getDispatchRate('box-truck') / 100) / 375).toFixed(2)}`, `$${((900 - 900 * getDispatchRate('box-truck') / 100) / 450).toFixed(2)}`], ['Delivery work', 'One delivery; loading method to confirm', 'Three deliveries; stop sequence and work to confirm']] },
      },
      {
        id: 'proposal-decision', title: 'Turn the offer into a complete approval decision',
        paragraphs: ['Offer A has fewer known miles in this example, but neither offer is ready for approval from those numbers alone. Obtain exact pickup and delivery locations, appointment dates and time zones, piece dimensions, weight, loading method, driver work and written compensation. Check carrier acceptance and identify any unresolved condition.', 'Add the likely time committed and any required miles after the final delivery. Offer B might finish closer to home; Offer A might leave the truck in a location that adds a long empty return. Record those differences before deciding. Fuel, maintenance, insurance, driver pay and other costs still come out of the amount remaining after the dispatch fee.'],
        bullets: ['Proceed to carrier approval when equipment fit, appointments, responsibilities and written terms are clear.', 'Pause and clarify when a delivery method, additional stop, broker requirement or available time is unresolved.', 'Decline or ask for revised terms when the confirmed trip conflicts with the truck’s capabilities, schedule or cost limits.'],
      },
      {
        id: 'work-type', title: 'Decide whether local, regional or OTR work fits',
        paragraphs: ['Start with the days the truck can work and when it must return. Local delivery can involve multiple stops and handling requirements; regional or over the road work can involve longer trips and time away. A load that is physically suitable may still conflict with the schedule you want.', 'For a new authority, broker acceptance can limit the search even with a complete equipment sheet. Keep the carrier packet current and ask about requirements before investing time in a load. A dispatcher can support the search and booking review, while each broker makes its own acceptance decision.'],
      },
    ],
    checklistTitle: 'Before your next box truck search',
    checklist: ['Measured cargo space, door opening and payload', 'Loading equipment and driver assist preferences', 'Empty location, pickup radius and available dates', 'Complete trip costs, carrier approval and written load terms'],
    faqs: [
      { question: 'How do I pick up a box truck load once it is booked?', answer: 'Before leaving for pickup, match the shipper address, appointment, time zone and pickup reference to the written rate confirmation. Ask where straight trucks check in and whether you need a dock or a liftgate. If the pallet count, weight or delivery instructions differ at the dock, contact the broker through your verified booking contact and resolve the change before loading.' },
      { question: 'Can I find loads for a 26 foot box truck?', answer: 'You can search for suitable freight using box truck or straight truck tools and broker contacts. Actual dimensions, payload, loading access, broker acceptance and timing determine whether a particular load fits.' },
      { question: 'Does every box truck load need a liftgate?', answer: 'No. The pickup and delivery arrangements determine what is needed. Confirm the loading method at each stop and provide the actual capabilities of your equipment.' },
      { question: 'Are local delivery routes guaranteed with box truck dispatch?', answer: 'No. Share the service area, schedule and delivery work you accept for a fit review. A recurring route or dedicated contract needs its own confirmed terms.' },
      { question: 'What does Rai Dispatch charge for box truck dispatch?', answer: `The published box truck dispatch fee is ${getDispatchRateLabel('box-truck')} of the agreed revenue base on loads we book, with a dedicated dispatcher and free setup. Review the billing base and service scope before starting.` },
    ],
    related: [{ label: 'Box truck and straight truck dispatch', href: '/equipment/box-truck' }, { label: 'Dedicated dispatcher for your box truck', href: '/services/dedicated-dispatcher' }, { label: 'New authority broker approval', href: '/resources/new-authority-broker-approval' }, { label: 'Load boards and dispatch services', href: '/resources/load-board-vs-dispatch-service' }, { label: 'How to find dry van loads', href: '/resources/how-to-find-dry-van-loads' }, { label: 'Local, regional or OTR comparison', href: '/resources/local-vs-regional-vs-otr-trucking' }, { label: 'Box truck dispatch pricing', href: '/pricing' }],
    sources: [{ label: 'DAT: box truck load board information', href: 'https://www.dat.com/solutions/box-truck-load-board' }, { label: 'DAT: 26 foot box truck load search', href: 'https://www.dat.com/solutions/26ft-box-truck-loads' }],
  },
  {
    slug: 'local-vs-regional-vs-otr-trucking',
    title: 'Local, regional or OTR trucking: choose a workable dispatch plan',
    metaTitle: 'Local vs Regional vs OTR Trucking',
    description: 'Compare local, regional and OTR trucking by home time, appointments, total miles and reload planning. Build a useful lane brief for your dispatcher.',
    eyebrow: 'Carrier guide · Your lanes and your schedule',
    published: '2026-10-30', readTime: '5 minute read',
    intro: 'The useful difference between local, regional and over the road trucking is how each trip fits your operation. Start with home time, equipment, working days and costs, then assess the actual freight. The label on a load does not confirm a return time or decide whether the trip is worth accepting.',
    highlights: ['Compare time as well as mileage', 'Create a lane search brief', 'Keep return plans realistic'],
    sections: [
      {
        id: 'compare', title: 'Use the labels as a starting conversation',
        paragraphs: ['For dispatch planning, local work describes trips within a practical area around a base; regional work covers an agreed operating region; OTR refers to over the road trips that can take the truck farther away for longer. Providers and carriers may use these terms differently. Agree the actual locations, dates and limits instead of relying on a universal mileage cutoff.', 'A local label does not necessarily mean a quick delivery, and a regional load does not promise daily home time. Loading appointments, stops, unloading and the final drive back can determine when the truck finishes.'],
        table: { caption: 'Questions to compare operating patterns', headers: ['Plan', 'Main planning question', 'Details to check'], rows: [['Local', 'Can the complete job fit the working day?', 'Stops, handling, facility access, waiting and return drive'], ['Regional', 'Can this sequence stay within the preferred area and schedule?', 'Pickup radius, delivery dates, reload options and home time deadline'], ['OTR / long haul', 'Does the full trip fit the time away and next destination?', 'Appointments, days committed, preparation and return or onward plans']] },
      },
      {
        id: 'home-time', title: 'Set home time before searching the map',
        paragraphs: ['State the latest acceptable return date and location, and identify which parts are flexible. “Home Friday” could mean available by Friday morning or arriving late that night. Clarifying that difference can prevent an unsuitable Thursday pickup from reaching the approval stage.', 'Then define the available days, overnight preferences, acceptable appointment windows and destinations to avoid. A smaller search area may reduce available options. Discuss that tradeoff explicitly while keeping firm scheduling needs visible.'],
      },
      {
        id: 'time-example', title: 'Count the day, not just the road miles',
        paragraphs: ['As a hypothetical example, a short round trip job might involve three hours of driving, two hours for loading and unloading, and one hour of waiting. That is six hours committed before any additional preparation or delay. The mileage alone would not show the full demand on the day.', 'For a multi day trip, write down the expected pickup, delivery, next available time and known return obligations. Compare each option using the same measures: confirmed compensation, total miles, days or hours committed, dispatch fees and your own expenses. These calculations help compare options; they do not predict profit or replace the driver’s assessment of a safe schedule.'],
      },
      {
        id: 'equipment', title: 'Match the plan to the equipment and work',
        paragraphs: ['For box trucks, a nearby delivery may require a liftgate, inside service or multiple stops. For reefers, washout time and receiving appointments can affect the next available day. Flatbed or step deck work may add loading site access, tarping and securement considerations. These details belong in the planning conversation even when the route looks straightforward.', 'Power only carriers also need to include trailer pickup, return or reposition obligations. An apparent end of day delivery may leave additional equipment work. Send the dispatcher a current equipment profile and explain the tasks or destinations your operation does not accept.'],
      },
      {
        id: 'return', title: 'Keep possible reloads separate from confirmed loads',
        paragraphs: ['Review the destination and the next search area before accepting the outbound load. A potential backhaul can inform planning, but it should stay marked as unconfirmed until the booking is approved. Decide whether the outbound trip remains acceptable if the hoped for reload is unavailable.', 'If returning home by a fixed time is essential, include a workable alternative in the discussion. The carrier decides how much uncertainty it can accept. Tell the dispatcher when the current delivery changes so the next search uses a realistic empty time.'],
      },
      {
        id: 'brief', title: 'Send a clear lane brief to your dispatcher',
        paragraphs: ['A useful brief is specific enough to guide the next call: “Box truck, empty near my home base Monday morning; regional trips only; available through Thursday; must return by Friday noon; no inside delivery.” Add measurements, payload and the actual cities or states. Update the brief whenever the truck, driver or schedule changes.', `Rai Dispatch coordinates remotely for suitable operations across the lower 48, with published dispatch fees of ${DISPATCH_RATE_RANGE} by equipment. Discuss the lane plan and service fit before onboarding. Local availability, a recurring lane and a dedicated freight contract each need confirmation for the actual operation.`],
      },
    ],
    checklistTitle: 'Your lane planning brief',
    checklist: ['Home base and firm return deadline', 'Available days, overnight limits and appointment preferences', 'Equipment capabilities, accepted work and pickup radius', 'Known next destination and alternatives if a reload is unavailable'],
    faqs: [
      { question: 'What is the difference between regional and OTR dispatch?', answer: 'Regional dispatch searches within the operating area and schedule agreed with the carrier. OTR dispatch supports longer trips and wider destinations. In either case, specify the actual lanes, available days and return needs.' },
      { question: 'Can regional trucking keep me home every night?', answer: 'That depends on the actual route, appointments, loading, unloading and return drive. State daily home time as a requirement before discussing service fit; it is not implied by the regional label.' },
      { question: 'Is OTR always more profitable than local work?', answer: 'No. Compare confirmed revenue with total miles, time committed, fees and your own operating expenses. A larger gross amount can come with more costs and time away.' },
      { question: 'Do I need a dispatcher with an office near my truck?', answer: 'Remote dispatch can support the agreed search and communication work. Evaluate equipment knowledge, availability, communication and service scope. Rai Dispatch’s nationwide coverage does not imply a local office in every area.' },
    ],
    related: [{ label: 'Regional dispatch services', href: '/services/regional-dispatch' }, { label: 'OTR and long haul dispatch', href: '/services/otr-dispatch' }, { label: 'Backhaul and return load support', href: '/services/backhaul-dispatch' }, { label: 'Compare freight rates per mile', href: '/resources/evaluate-freight-rate-per-mile' }, { label: 'Nationwide service coverage', href: '/service-areas' }, { label: 'Dry van dispatch for regional and OTR lanes', href: '/equipment/dry-van' }, { label: 'Box truck dispatch for local and regional work', href: '/equipment/box-truck' }],
  },
  {
    "slug": "load-board-vs-dispatch-service",
    "title": "Load board vs. dispatch service: what does each do?",
    "metaTitle": "Load Board vs Dispatch Service | Carrier Guide",
    "description": "Understand the difference between a load board and dispatch support. Compare search tools, booking work, account access and costs without confusing listings with loads.",
    "eyebrow": "Carrier guide · Tools and the work behind them",
    "published": "2026-09-28",
    "updated": "2026-10-30",
    "readTime": "5 minute read",
    "intro": "A load board is a tool for finding freight opportunities. A dispatch service performs agreed work around searching, reviewing, arranging and following up on loads. Carriers can use both. The important comparison is who will do each task, what information they need and what the carrier will pay for the complete arrangement.",
    "highlights": [
      "Separate tools from service",
      "Clarify account access",
      "Compare the whole workflow"
    ],
    "sections": [
      {
        "id": "different-jobs",
        "title": "A listing starts a review; it does not finish a booking",
        "paragraphs": [
          "A posted load may help identify an origin, destination, equipment type and contact. The carrier still needs current availability, complete shipment instructions, broker acceptance and agreed terms. Posted information can change, and a listing that looks suitable may already be covered.",
          "A dispatcher can help make calls, clarify missing details, organize rate discussions and present the load for carrier approval. That work is separate from providing a search interface. Ask which tasks the service includes rather than assuming that access to more listings completes the dispatch process."
        ],
        "table": {
          "caption": "Separate the tool from the operating task",
          "headers": [
            "Stage",
            "Useful tool function",
            "Work still to assign"
          ],
          "rows": [
            [
              "Search",
              "Filter freight by location and equipment",
              "Keep truck availability and search limits accurate"
            ],
            [
              "Review",
              "Display available listing details",
              "Confirm cargo, appointments and carrier eligibility"
            ],
            [
              "Booking",
              "Support the platform's booking process where offered",
              "Approve terms and keep the final documents"
            ],
            [
              "After pickup",
              "Provide available communication features",
              "Report changes and follow up on delivery paperwork"
            ]
          ]
        }
      },
      {
        "id": "access",
        "title": "Agree authorized access before sharing work",
        "paragraphs": [
          "Each load board provider sets its own account and access rules. Ask who owns the subscription, who pays any seat or user charges, and how an authorized dispatcher will be added. Keep control of the carrier's account and use the provider's supported process instead of sharing a personal password.",
          "For example, DAT's published dispatcher information describes access through a seat purchased by the carrier. Check the provider's current requirements for your particular account. This is a source example, not a statement that Rai Dispatch supplies a DAT account, represents DAT or includes a subscription in its fee."
        ]
      },
      {
        "id": "costs",
        "title": "Compare the actual combination of costs",
        "paragraphs": [
          "List subscriptions, dispatch charges and the internal work that remains. A carrier may still need to approve loads, provide truck updates, review costs and maintain records after hiring dispatch support. A tool fee and a service fee should be evaluated against what each actually provides.",
          "In a hypothetical week, an owner operator already pays for a load board account but spends office time clarifying appointments and chasing documents. Buying another account may expand the available tools; it does not assign those follow up tasks to anyone. The decision is whether a different tool, an internal process change or outside support addresses the real gap."
        ]
      },
      {
        "id": "handoff",
        "title": "Create one approval and communication process",
        "paragraphs": [
          "Tell the dispatcher which sources and existing broker relationships belong in the search. Identify any freight you book directly and update the truck's availability before another person pursues a load for the same time. Conflicting bookings can arise when several people work from different calendars.",
          "Agree who can approve a load, where written confirmation is stored and who tells the driver about changes. Keep independently booked freight clearly identified so the dispatch agreement's fee treatment is applied consistently. More people searching is useful only when they share a reliable operating picture."
        ]
      },
      {
        "id": "evaluate",
        "title": "Judge the workflow using completed work",
        "paragraphs": [
          "Review whether proposed loads fit the equipment, information arrives in time and signed documents reach the right recipient. Track waiting, total miles and administrative effort with the same method from week to week. Do not treat gross revenue alone as proof that a particular tool or service is working.",
          `Rai Dispatch offers dedicated dispatch support under a written scope, with published equipment fees of ${DISPATCH_RATE_RANGE}. Before starting, ask what access arrangements, communication tasks and costs apply to your operation. Neither a subscription nor a dispatch agreement guarantees a load, broker approval or a particular income.`
        ]
      }
    ],
    "checklistTitle": "Ask before combining a load board and dispatcher",
    "checklist": [
      "Who owns and pays for the approved account access?",
      "Which search, booking and follow up tasks are included?",
      "How are direct bookings and truck availability shared?",
      "Who approves loads and receives the final documents?"
    ],
    "faqs": [
      {
        "question": "Can I use a load board and a dispatcher together?",
        "answer": "Yes, subject to the platform's access rules and your dispatch agreement. Agree authorized access, account charges, task ownership and carrier approval before the search begins."
      },
      {
        "question": "Does a dispatch fee automatically include load board access?",
        "answer": "No. Ask for the actual service scope and any separate subscription or seat charges in writing. An advertised dispatch percentage alone does not establish what a third party platform includes."
      },
      {
        "question": "Will a load board approve me for every broker's freight?",
        "answer": "No. Platform access and broker acceptance are separate decisions. The carrier and each shipment still need to meet the applicable requirements."
      }
    ],
    "related": [
      {
        "label": "Self dispatch vs paid support",
        "href": "/resources/self-dispatch-vs-dispatch-service"
      },
      {
        "label": "Load search and booking",
        "href": "/services/load-booking"
      },
      {
        "label": "How to find dry van loads",
        "href": "/resources/how-to-find-dry-van-loads"
      },
      {
        "label": "How to find box truck loads",
        "href": "/resources/how-to-find-box-truck-loads"
      },
      {
        "label": "Dedicated dispatcher",
        "href": "/services/dedicated-dispatcher"
      },
      {
        "label": "Published dispatch fees",
        "href": "/pricing"
      }
    ],
    "sources": [
      {
        "label": "DAT: dispatcher load board access and carrier seats",
        "href": "https://www.dat.com/solutions/dispatch-load-board"
      }
    ]
  },
  {
    "slug": "new-authority-broker-approval",
    "title": "New authority broker approval: a practical review checklist",
    "metaTitle": "New Authority Broker Approval | Carrier Checklist",
    "description": "Prepare for broker review as a new trucking authority. Separate operating status, carrier documents and shipment eligibility, with practical follow up questions.",
    "eyebrow": "Carrier guide · Before your first broker approval",
    "published": "2026-09-28",
    "updated": "2026-09-28",
    "readTime": "5 minute read",
    "intro": "A carrier can complete dispatch onboarding and still need approval from the broker offering a load. For a new authority, the useful next step is to identify what the broker is reviewing and which details remain unresolved. This checklist helps you organize that conversation without relying on a universal waiting period or a promised first load.",
    "highlights": [
      "Identify the review stage",
      "Ask specific eligibility questions",
      "Track unresolved requirements"
    ],
    "sections": [
      {
        "id": "three-stages",
        "title": "Separate operating readiness, broker review and the load",
        "paragraphs": [
          "FMCSA registration requirements depend on the operation. Confirm the applicable registration, authority and insurance status through the official process before planning freight around an application or number alone. Dispatch onboarding does not create operating authority or replace the carrier's responsibilities.",
          "A broker then applies its own onboarding requirements. Approval for a carrier account can still be followed by requirements for a particular shipment, equipment type or business unit. J.B. Hunt's published onboarding information, for example, distinguishes basic carrier requirements from additional requirements for certain loads. Its policy is an example, not a universal rule or a Rai Dispatch affiliation."
        ],
        "table": {
          "caption": "Keep the decisions separate",
          "headers": [
            "Question",
            "Who can clarify it"
          ],
          "rows": [
            [
              "Is the operation ready and appropriately registered?",
              "The carrier and relevant official registration resources"
            ],
            [
              "Has this broker approved this carrier?",
              "The broker's verified carrier onboarding contact"
            ],
            [
              "Is this truck eligible for this shipment?",
              "The load contact and the carrier reviewing the actual requirements"
            ]
          ]
        }
      },
      {
        "id": "packet",
        "title": "Resolve inconsistent information before resubmitting",
        "paragraphs": [
          "Check the legal business name, relevant USDOT and MC details, contact information, W-9 and insurance documents for consistency. Ask your insurance provider to supply or correct certificates through its normal process. Do not edit a certificate or describe another business's operating history as your own.",
          "Record what was submitted, when it was sent and the verified recipient. If the reviewer asks for a missing item, send the requested document through the agreed channel and note the follow up date. Repeatedly sending an unchanged packet is less useful than identifying the specific incomplete requirement."
        ]
      },
      {
        "id": "authority-age-questions",
        "title": "Ask what the authority age requirement actually means",
        "paragraphs": [
          "If a broker refers to authority history, ask which date and status it evaluates and whether the rule applies to all its freight or only the load being discussed. Do not assume a statement from a forum, another carrier or an old screenshot describes current requirements.",
          "Useful questions include whether the review is pending or declined, whether a document needs correction, and whether another review is possible later. Request a clear answer from the broker's onboarding contact. A dispatcher can help organize the follow up but cannot override the broker's decision."
        ],
        "bullets": [
          "Which requirement is currently unmet?",
          "Is the issue carrier wide or shipment specific?",
          "What information can resolve a pending review?",
          "When, if appropriate, should the carrier ask again?"
        ]
      },
      {
        "id": "example",
        "title": "A hypothetical approval delay",
        "paragraphs": [
          "Suppose a new dry van carrier is told that its packet is incomplete. The carrier initially assumes the problem is authority age, but the reviewer identifies an outdated insurance certificate. The next action is to arrange the current document and confirm receipt, not to wait an arbitrary number of days.",
          "In a different case, the broker may confirm a history requirement that the carrier does not yet meet. The correct response is to record that limitation and review other suitable opportunities honestly. Neither outcome can be inferred from the words “new authority” alone."
        ]
      },
      {
        "id": "plan",
        "title": "Plan the first load without counting on an approval date",
        "paragraphs": [
          "Keep the truck's availability, pickup radius and destination preferences realistic while the review continues. An available load may disappear before approval is complete. Avoid treating a tentative opportunity as a booked shipment or building the week's spending around unconfirmed freight.",
          "Once accepted for a load, review its written terms, equipment fit, appointments and payment process separately. Rai Dispatch can assess new authority service fit and coordinate agreed dispatch work, but cannot guarantee approval, a first day booking or access to any named broker's freight."
        ]
      }
    ],
    "checklistTitle": "Keep an approval follow up record",
    "checklist": [
      "Broker's verified onboarding contact",
      "Submitted documents and submission date",
      "Exact missing requirement or review status",
      "Next action, responsible person and follow up date"
    ],
    "faqs": [
      {
        "question": "Is every new authority required to wait 30, 60 or 90 days?",
        "answer": "Do not apply one waiting period to every broker or shipment. Ask the broker for its current requirements and the details relevant to your carrier. A dispatch service cannot promise to bypass them."
      },
      {
        "question": "Does an MC number guarantee broker approval?",
        "answer": "No. Applicable operating status, broker onboarding and shipment eligibility are separate matters. Confirm each through the appropriate official or broker contact."
      },
      {
        "question": "Can Rai Dispatch guarantee new authority loads?",
        "answer": "No. We can review readiness and suitable opportunities. Freight availability, equipment fit, broker acceptance and carrier approval determine whether a load can be booked."
      }
    ],
    "related": [
      {
        "label": "Dispatch support for new authorities",
        "href": "/carriers/new-authorities"
      },
      {
        "label": "Box truck dispatch for new authorities",
        "href": "/equipment/box-truck"
      },
      {
        "label": "Carrier onboarding checklist",
        "href": "/resources/carrier-onboarding-checklist"
      },
      {
        "label": "Rate confirmation checklist",
        "href": "/resources/rate-confirmation-checklist"
      },
      {
        "label": "Broker communication",
        "href": "/services/broker-communication"
      }
    ],
    "sources": [
      {
        "label": "FMCSA: getting started with registration",
        "href": "https://www.fmcsa.dot.gov/registration/getting-started"
      },
      {
        "label": "J.B. Hunt: carrier requirements and onboarding",
        "href": "https://www.jbhunt.com/our-company/resources/carrier/requirements-and-onboarding"
      }
    ]
  },
  {
    "slug": "rate-confirmation-checklist",
    "title": "Rate confirmation checklist: review the load before booking",
    "metaTitle": "Truck Rate Confirmation Checklist | Before Booking",
    "description": "Review rate confirmations for pay, appointments, cargo, accessorial terms and document instructions. A practical carrier checklist with a worked example.",
    "eyebrow": "Carrier guide · The details behind the rate",
    "published": "2026-09-28",
    "updated": "2026-09-28",
    "readTime": "5 minute read",
    "intro": "A rate confirmation, often called a ratecon, records important terms for a brokered shipment. Review it with the related agreement and load instructions before committing the truck. A clear rate does not resolve a wrong appointment, unsuitable cargo or an unclear payment process. Use this checklist to find questions that need an answer.",
    "highlights": [
      "Match the parties and shipment",
      "Review the full pay and work",
      "Keep approved changes in writing"
    ],
    "sections": [
      {
        "id": "identity",
        "title": "Match the carrier, broker and load references",
        "paragraphs": [
          "Confirm that the document names your actual carrier business and the intended contracting party. Check the load number, pickup references and contact details against the conversation that led to the offer. A familiar looking logo alone does not verify the sender or the load.",
          "If a company name, email address or payment instruction unexpectedly changes, verify it through a previously established or independently verified contact. Keep the final version where the authorized carrier contact and driver can find the relevant instructions. Avoid relying on screenshots that omit additional pages or terms."
        ]
      },
      {
        "id": "money",
        "title": "Read the total compensation and its components",
        "paragraphs": [
          "Identify the agreed total and clarify whether the quoted amount includes fuel surcharge, stops, tarping, driver assist or another required task. Check for document submission requirements, payment timing and any proposed deductions. Ask which agreement controls if the documents appear inconsistent.",
          "Keep an expected accessorial request separate from approved compensation. Detention, layover, truck ordered not used and lumper reimbursement can have specific notice, approval and evidence requirements. Clarify those steps before the event rather than assuming a standard amount will be paid afterward."
        ],
        "table": {
          "caption": "Questions to resolve before approval",
          "headers": [
            "Review area",
            "Question"
          ],
          "rows": [
            [
              "Compensation",
              "Does the written total match the agreed work?"
            ],
            [
              "Appointments",
              "Are the dates, local times and stop sequence clear?"
            ],
            [
              "Cargo",
              "Do dimensions, weight and handling fit the truck?"
            ],
            [
              "Extra work",
              "What approval and evidence does each request need?"
            ],
            [
              "Documents",
              "Where and when must signed records be submitted?"
            ]
          ]
        }
      },
      {
        "id": "schedule",
        "title": "Check every stop against the actual truck",
        "paragraphs": [
          "Read complete pickup and delivery addresses, appointment dates, time zones, check in references and contact instructions. Distinguish an appointment from facility opening hours. Include time for the drive to pickup, loading, travel and unloading when deciding whether the schedule is workable.",
          "Check commodity, piece dimensions, weight, equipment type and loading method. Review temperature instructions, tarps, liftgate needs, driver labor, exclusive use conditions or other restrictions when relevant. A generic description such as “pallets” is not enough if the dimensions or handling determine whether the freight fits."
        ]
      },
      {
        "id": "example",
        "title": "A hypothetical mismatch worth resolving",
        "paragraphs": [
          "Imagine the phone discussion describes a $1,800 dry van shipment with one delivery on Friday. The confirmation shows the same total but adds a second delivery on Monday. Matching pay does not make these offers equivalent: the extra stop and weekend commitment change the work and availability.",
          "Pause the approval, ask the broker to clarify the intended plan and request corrected written terms if necessary. Then reassess the entire trip and obtain carrier approval. This example illustrates document review; it is not a suggested freight rate or a promise of compensation."
        ]
      },
      {
        "id": "changes",
        "title": "Keep an understandable record when plans change",
        "paragraphs": [
          "Save the approved version and any subsequent written changes with the load's records. Identify what changed, who approved it and which driver instructions need updating. If a call changes a material detail, ask for written confirmation so the office and driver do not work from different versions.",
          "After delivery, pair the signed delivery record and approved receipts with the correct shipment reference. Follow the agreed submission process and keep a copy. Rai Dispatch can help organize rate confirmations and follow ups, while the carrier retains its load decision and should seek clarification on terms it does not understand."
        ]
      }
    ],
    "checklistTitle": "Before the truck is committed",
    "checklist": [
      "Correct parties, references and final document version",
      "Agreed compensation and accessorial process",
      "Workable appointments and complete equipment requirements",
      "Carrier approval and document submission instructions"
    ],
    "faqs": [
      {
        "question": "Is a rate confirmation the same as a bill of lading?",
        "answer": "No. The rate confirmation records agreed commercial and shipment terms; a bill of lading is a separate shipment document. Keep the relevant documents together and check their load references and instructions for consistency."
      },
      {
        "question": "What if the posted load and rate confirmation disagree?",
        "answer": "Ask the responsible broker contact to clarify the discrepancy before approval. Keep corrected written terms and reassess any change to compensation, cargo, stops or schedule."
      },
      {
        "question": "Are detention and other extra charges automatically included?",
        "answer": "No. Read the actual load terms and related agreement. Approval, notice and evidence requirements can differ, so do not treat an expected request as approved pay."
      }
    ],
    "related": [
      {
        "label": "Load booking process",
        "href": "/services/load-booking"
      },
      {
        "label": "Detention and accessorial documentation",
        "href": "/resources/detention-layover-tonu-documentation"
      },
      {
        "label": "Evaluate the whole freight rate",
        "href": "/resources/evaluate-freight-rate-per-mile"
      },
      {
        "label": "Paperwork support",
        "href": "/services/paperwork-support"
      },
      {
        "label": "Dry van load search and screening guide",
        "href": "/resources/how-to-find-dry-van-loads"
      }
    ],
    "sources": [
      {
        "label": "DAT OnBoard: rate confirmation overview",
        "href": "https://onboard.support.dat.com/industry-information-dcebe53e/protecting-your-business-d17423bd/rate-confirmation-also-known-as-ratecon-9b1ed1fd"
      }
    ]
  },
  {
    "slug": "partial-truckload-vs-ltl",
    "title": "Partial truckload vs. LTL: a carrier's load planning guide",
    "metaTitle": "Partial Truckload vs LTL | Carrier Dispatch Guide",
    "description": "Understand partial truckload, LTL and exclusive use freight. Review usable space, co loading terms, delivery sequence and trip costs before accepting partial loads.",
    "eyebrow": "Carrier guide · More than spare trailer space",
    "published": "2026-09-28",
    "updated": "2026-09-28",
    "readTime": "5 minute read",
    "intro": "Partial truckload and less than truckload freight can both use less than a full trailer, but the operating arrangements may be different. For an owner operator reviewing a partial load, the useful question is whether the cargo, written terms and combined schedule work on the actual truck. Empty space alone does not answer that question.",
    "highlights": [
      "Understand the service arrangement",
      "Check usable space and permissions",
      "Evaluate the combined route"
    ],
    "sections": [
      {
        "id": "definitions",
        "title": "Read the service terms behind the equipment listing",
        "paragraphs": [
          "Partial truckload commonly refers to a shipment using only part of the truck's capacity. Conventional LTL services commonly consolidate smaller shipments through a carrier network that can include terminals and transfers. A load described informally as “LTL” on a posting still needs its actual handling and routing requirements explained.",
          "Full truckload or exclusive use terms may reserve the equipment even when the shipment does not physically fill it. Do not assume pallet count or unused deck length gives permission to add freight. Ask whether the shipment can share the vehicle, whether transfers are permitted and what delivery commitments apply."
        ],
        "table": {
          "caption": "Questions behind common freight descriptions",
          "headers": [
            "Description",
            "What the carrier needs to clarify"
          ],
          "rows": [
            [
              "Full truckload / exclusive use",
              "Is all equipment capacity reserved, regardless of actual space used?"
            ],
            [
              "Partial truckload",
              "What space, payload and loading access must remain available?"
            ],
            [
              "LTL related work",
              "Is this a direct movement, terminal move or another defined network task?"
            ]
          ]
        }
      },
      {
        "id": "space",
        "title": "Measure usable capacity rather than counting empty feet",
        "paragraphs": [
          "Record each piece's dimensions, weight and orientation along with its loading access. Check whether it can be stacked and whether access to another shipment must remain clear. Space that exists geometrically may not be usable once securement, unloading access or cargo separation is considered.",
          "The carrier needs to confirm payload, axle loading, safe securement and equipment suitability for the complete combination. Do not combine incompatible cargo merely because the total advertised weight looks acceptable. Resolve commodity, temperature, contamination or handling concerns with the responsible parties before booking."
        ]
      },
      {
        "id": "sequence",
        "title": "Test the pickup and delivery order",
        "paragraphs": [
          "Plot all proposed stops in order and include appointments, receiving hours and time to load or unload. A later pickup can block access to cargo that must deliver first. An early closure at one receiver can turn a short detour into an overnight delay for the whole trip.",
          "Confirm that every relevant booking permits the proposed arrangement. Present the full route to the carrier for approval, not just the additional load in isolation. If one appointment changes, review its effect on the remaining commitments before agreeing to the change."
        ]
      },
      {
        "id": "example",
        "title": "A hypothetical two shipment comparison",
        "paragraphs": [
          "Suppose a trailer already has an approved partial shipment occupying the rear loading area. Another offer needs the remaining floor space but must deliver first. If the first shipment prevents unloading the second without moving cargo, the apparent spare capacity may be unusable for that plan.",
          "Even if access can be resolved, compare added pickup miles, delivery miles, stops, waiting, handling and fees with the extra confirmed pay. The combination can be rejected because of terms, access or schedule even when the arithmetic initially looks attractive. This is a planning example, not a revenue estimate."
        ]
      },
      {
        "id": "records",
        "title": "Keep each shipment's instructions and documents separate",
        "paragraphs": [
          "Give each booking a clear load reference and retain its rate confirmation, cargo instructions, pickup documents and delivery record. Track any approved change against the shipment it affects. Drivers should be able to identify which freight belongs at each stop without relying on memory.",
          "Rai Dispatch can review suitable partial load opportunities within the agreed carrier dispatch scope. We do not present this as a shipper facing LTL network or promise that two shipments can always be combined. Discuss equipment, written permissions and the complete schedule before treating a partial as suitable work."
        ]
      }
    ],
    "checklistTitle": "Before accepting a partial load",
    "checklist": [
      "Dimensions, weight, orientation and unloading access",
      "Exclusive use or co loading terms in writing",
      "Compatible cargo and carrier approved loading plan",
      "Complete stop sequence, appointments and costs"
    ],
    "faqs": [
      {
        "question": "Can I add another load whenever the trailer has room?",
        "answer": "No. Check the existing agreement, cargo compatibility, usable capacity, loading access and all appointments. Spare space does not override exclusive use or other shipment restrictions."
      },
      {
        "question": "Are partial truckload and LTL interchangeable terms?",
        "answer": "Not reliably. They can describe different service arrangements. Ask how the specific freight is handled, whether transfers are involved and what operating commitments the carrier is accepting."
      },
      {
        "question": "Does Rai Dispatch provide LTL shipping quotes to shippers?",
        "answer": "Our service is carrier dispatch support, including review of suitable partial load opportunities. It is not offered as a shipper facing LTL shipping network."
      }
    ],
    "related": [
      {
        "label": "Load booking and partial load review",
        "href": "/services/load-booking"
      },
      {
        "label": "Rate confirmation checklist",
        "href": "/resources/rate-confirmation-checklist"
      },
      {
        "label": "Backhaul and reload support",
        "href": "/services/backhaul-dispatch"
      },
      {
        "label": "Box truck dispatch",
        "href": "/equipment/box-truck"
      },
      {
        "label": "Dry van dispatch",
        "href": "/equipment/dry-van"
      },
      {
        "label": "Step deck dispatch",
        "href": "/equipment/step-deck"
      }
    ],
    "sources": [
      {
        "label": "Truckstop: partial truckload and LTL overview",
        "href": "https://truckstop.com/blog/partial-vs-ltl-freight/"
      }
    ]
  },
  {
    slug: 'self-dispatch-vs-dispatch-service', title: 'Self dispatch or a truck dispatch service?',
    metaTitle: 'Self Dispatch vs Truck Dispatch Service',
    description: 'Compare self dispatching with paid truck dispatch support. Review time, load approval, broker communication and the full fee before choosing a workflow.',
    eyebrow: 'Carrier guide · Choosing your workflow', published: '2026-09-24', updated: '2026-10-31', readTime: '5 minute read',
    intro: 'Self dispatch and outside dispatch support both require an informed carrier decision. The useful question is which tasks you want to handle yourself, which tasks you can delegate clearly and how the cost fits the work your operation actually runs.',
    highlights: ['Compare time and scope', 'Keep load approval clear', 'Review a complete trip'],
    sections: [
      { id: 'work-list', title: 'List the work before comparing the price', paragraphs: ['Start with a typical load: search available freight, contact the broker, review the route and requirements, discuss the rate, approve booking, complete required paperwork and coordinate updates. After delivery, the signed records still need to reach the appropriate party.', 'When self dispatching, the carrier performs or assigns those tasks internally. With outside dispatch support, the written agreement identifies which tasks the service handles. A percentage quote is only comparable when the included work is clear.'], table: { caption: 'Questions for comparing dispatch workflows', headers: ['Decision', 'Self dispatch', 'Dispatch service'], rows: [['Load search', 'Who on your team has time to search?', 'What equipment and lanes will the desk cover?'], ['Load approval', 'Who makes the booking decision?', 'How does the carrier approve each proposal?'], ['Communication', 'Who handles broker calls and updates?', 'Who is the contact and when is the desk open?'], ['Cost review', 'What tools and staff time do you use?', 'What fee base and included scope are agreed?']] } },
      { id: 'time', title: 'Consider when the work needs to happen', paragraphs: ['Dispatch tasks do not arrive evenly through the day. A load may need a prompt response while paperwork from another delivery is still outstanding. Review whether your current office coverage can handle those overlaps without distracting the driver from safe operation.', 'A service can take on agreed administrative work, but it still needs accurate truck status and timely approvals. If the carrier cannot supply those details, delegating the search alone will not solve the coordination problem.'] },
      { id: 'cost', title: 'Compare total support cost with your own records', paragraphs: [`Use the same load revenue and service scope when comparing Rai Dispatch’s percentage service with internal administration. For a dry van example, the ${getDispatchRateLabel('dry-van')} dispatch fee on a $2,000 agreed billing base is $${2000 * getDispatchRate('dry-van') / 100}. Use the published rate for your equipment when comparing other truck types. Whether the expense is worthwhile depends on the work provided and your own circumstances.`, 'Account for tools and staff time you would still use under either approach. Revenue after dispatch fees is not profit; fuel, maintenance, insurance and other expenses remain. Avoid assuming that hiring a dispatcher automatically raises rates or removes every administrative task.'] },
      { id: 'handover', title: 'Make a clean handover if you change the workflow', paragraphs: ['Before switching, identify which loads are already booked, who will handle remaining updates and where the delivery documents should go. Review any existing cancellation or notice terms. Do not create overlapping instructions for the same truck or load.', 'Agree the new approval process, desk hours, contact details and fee terms before the next search. Then review completed trips using consistent measures such as total miles, waiting, paperwork turnaround and fit with your schedule. Those observations give you a better basis for judging the arrangement than a headline revenue promise.'] },
    ],
    checklistTitle: 'Questions for your comparison',
    checklist: ['Which tasks need outside help?', 'Who can approve loads and supply updates?', 'What tools and costs remain either way?', 'How will existing bookings be handed over?'],
    faqs: [
      { question: 'Is self dispatch always cheaper?', answer: 'There is no dispatch service fee, but tools, time and internal staffing can still have a cost. Compare the actual work and expenses for your operation rather than only the advertised percentage.' },
      { question: 'Do I lose control when I hire a dispatcher?', answer: 'The approval process should keep the carrier’s responsibilities clear. With Rai Dispatch, you approve or decline loads and retain control of your operation.' },
      { question: 'Can I keep finding some of my own loads?', answer: 'Discuss that arrangement before signing. Agree which loads the service handles, how availability is shared and when fees apply so the truck does not receive conflicting bookings.' },
    ],
    related: [{ label: 'Owner operator support', href: '/carriers/owner-operators' }, { label: 'Dispatch fees explained', href: '/resources/truck-dispatch-fees' }, { label: 'Load boards and dispatch support', href: '/resources/load-board-vs-dispatch-service' }, { label: 'Dedicated dispatcher workflow', href: '/services/dedicated-dispatcher' }, { label: 'Find and screen dry van loads yourself', href: '/resources/how-to-find-dry-van-loads' }],
  },
  {
    slug: 'truck-dispatcher-vs-freight-broker', title: 'Truck dispatcher vs. freight broker: questions for carriers',
    metaTitle: 'Truck Dispatcher vs Freight Broker',
    description: 'Understand the carrier facing difference between dispatch support and freight brokerage, with practical questions about scope, approval and payment terms.',
    eyebrow: 'Carrier guide · Know who does what', published: '2026-09-24', updated: '2026-10-30', readTime: '5 minute read',
    intro: 'Before you sign a service agreement or accept a load, identify who is providing each service and who is responsible for the shipment. A dispatcher contact, a broker contact and the motor carrier can be involved in the same load while performing different work.',
    highlights: ['Identify each party', 'Read the written scope', 'Verify the transportation entity'],
    sections: [
      { id: 'roles', title: 'Start with the role in the transaction', paragraphs: ['FMCSA describes a motor carrier as the entity operating commercial vehicles to transport goods or passengers, and a broker as an intermediary arranging transportation. A carrier’s dispatch support can include searching freight, discussing rates, coordinating bookings and communicating load details under the agreed service relationship.', 'Rai Dispatch offers carrier dispatch support. It does not present this service as a motor carrier or freight brokerage. You should be able to identify the carrier performing the transportation and the relevant broker or other contracting party on the load paperwork.'] },
      { id: 'agreement', title: 'Ask who your service provider represents', paragraphs: ['Ask for the legal business name on the dispatch agreement, a clear list of services and the named contact. Confirm who gives booking approval and how that approval is recorded. A job title or website description does not replace the terms of the actual working arrangement.', 'For each load, distinguish your dispatch agreement from the transportation documents. The dispatch fee, the load compensation and any factoring arrangement are separate subjects to understand. Keep copies of the agreements and ask for clarification when the names or instructions do not match.'], bullets: ['Who is the carrier performing the move?', 'Who is the counterparty on the load agreement?', 'Who can approve a booking for the carrier?', 'What work does the dispatch fee cover?'] },
      { id: 'payment', title: 'Keep payment and document instructions clear', paragraphs: ['Confirm the dispatch invoice basis, the load payment terms and the destination for signed delivery records. If the carrier uses a factoring company, follow the process agreed with that provider. A dispatcher’s involvement does not by itself establish broker payment, credit approval or collection terms.', 'Treat changed payment instructions as a reason to verify the request through an established contact. Make sure the carrier office and driver know where to send documents and which person can authorize changes. Clear records help avoid confusion between service fees and freight charges.'] },
      { id: 'verify', title: 'Use official guidance for authority questions', paragraphs: ['FMCSA’s guidance explains that the activities and relationships of a dispatch service matter when determining whether broker authority is required. The label “dispatcher” alone does not decide that question. Review the current official guidance and obtain qualified advice for the particular arrangement when necessary.', 'For the transportation entities involved in your loads, use the relevant official registration and insurance resources and confirm information directly where needed. A generic website badge or a third party claim should not replace checking the actual entity named in the transaction.'] },
      { id: 'next-step', title: 'Choose support with a clear scope', paragraphs: ['If your need is help with freight search, rate discussions, appointments and paperwork, describe those tasks during the first dispatch conversation. If your need is a separate transportation contract or another specialized service, identify that requirement explicitly instead of assuming it is included.', `Rai Dispatch’s percentage plan is ${DISPATCH_RATE_RANGE} by equipment, with the exact fee and scope agreed before service. You approve the loads. Use the questions in this guide to understand the relationship before relying on a provider’s general claims.`] },
    ],
    checklistTitle: 'Keep these details on file',
    checklist: ['Provider and carrier legal names', 'Dispatch scope and written fee terms', 'Load approval contacts', 'Load payment and document instructions'],
    faqs: [
      { question: 'Is a truck dispatcher automatically a freight broker?', answer: 'No single job label establishes the legal role. FMCSA guidance addresses the activities and relationships that determine whether broker authority is needed. Review the actual arrangement and the official guidance.' },
      { question: 'Does a dispatcher transport the load?', answer: 'The motor carrier performs the transportation. Rai Dispatch provides dispatch support and does not supply the carrier’s truck, driver or operating authority.' },
      { question: 'Does dispatch support guarantee a broker will pay?', answer: 'No. Load payment obligations and terms belong to the relevant agreements. Review the transportation entity, written terms and any factoring requirements before accepting a load.' },
    ],
    related: [{ label: 'Choose a truck dispatcher', href: '/resources/how-to-choose-a-truck-dispatcher' }, { label: 'New authority broker approval', href: '/resources/new-authority-broker-approval' }, { label: 'Broker communication support', href: '/services/broker-communication' }, { label: 'About Rai Dispatch', href: '/about' }],
    sources: [{ label: 'FMCSA: motor carrier, broker and freight forwarder definitions', href: 'https://www.fmcsa.dot.gov/faq/what-are-definitions-motor-carrier-broker-and-freight-forwarder-authorities' }, { label: 'FMCSA: final guidance on brokers, bona fide agents and dispatch services', href: 'https://www.fmcsa.dot.gov/regulations/federal-register-documents/2023-13080' }],
  },
  {
    slug: 'reduce-deadhead-miles', title: 'How to review and reduce deadhead miles',
    metaTitle: 'Reduce Deadhead Miles With Better Load Planning',
    description: 'Review pickup distance, reload timing and total trip miles before booking freight. A practical deadhead planning checklist for owner operators and fleets.',
    eyebrow: 'Carrier guide · Empty mile decisions', published: '2026-09-24', readTime: '5 minute read',
    intro: 'Deadhead is the empty travel between useful work. The goal is not simply the shortest possible pickup drive: it is a trip that fits the equipment, schedule and complete operating plan. A consistent review helps you see where empty miles come from and which choices are worth changing.',
    highlights: ['Measure empty travel consistently', 'Compare time and total miles', 'Review reload options early'],
    sections: [
      { id: 'measure', title: 'Separate pickup, repositioning and homeward miles', paragraphs: ['Record empty miles to the first pickup, any reposition between loads and empty travel connected with returning home or fulfilling equipment obligations. Use the same categories when comparing weeks so a change in your measurement does not look like a change in performance.', 'As an arithmetic example, 100 empty miles and 900 loaded miles produce 1,000 total miles, of which 10% are empty. This describes the trip; it does not establish whether the load is profitable. You still need compensation, costs, time and the next destination to evaluate the decision.'] },
      { id: 'radius', title: 'Use a pickup radius as a starting point', paragraphs: ['A maximum pickup radius can keep a search focused, but the closest load may have a difficult appointment, unsuitable handling requirements or an unwanted destination. Compare the whole trip before rejecting every load beyond a fixed distance or accepting the first load nearby.', 'Discuss what would justify a longer empty drive for your operation. The answer can depend on confirmed compensation, schedule fit, equipment requirements and where the trip finishes. Any exception should be a deliberate carrier decision rather than a hurried reaction to a posted rate.'] },
      { id: 'reload', title: 'Review the reload area before delivery', paragraphs: ['The destination influences the next search. Tell your dispatcher when the truck is likely to be empty and update that estimate when loading or delivery changes. Looking at the next area early can help identify an unsuitable appointment or a reposition that belongs in the original trip comparison.', 'Do not count a potential reload as confirmed work. Broker requirements, truck availability and appointments still need to align before booking. For power only work, include trailer return instructions; for other equipment, include any preparation or handling requirement that affects the next pickup.'] },
      { id: 'compare', title: 'Compare alternatives with the same assumptions', paragraphs: ['Suppose one option requires a shorter empty drive but a day of waiting, while another requires more miles and an earlier confirmed appointment. A useful comparison includes both the mileage and the time committed. The preferred option depends on your actual costs, schedule and accepted terms.', 'Write down the known loaded and empty miles, appointment times, compensation and relevant costs for each candidate. Label uncertain items clearly. This prevents an attractive hypothetical reload from being compared as though it were already booked.'], bullets: ['Use total trip miles, including known return obligations.', 'Include loading, waiting and unloading time.', 'Separate confirmed loads from possible opportunities.', 'Keep the carrier’s home time and equipment limits in the comparison.'] },
      { id: 'review', title: 'Use completed trips to improve the next search', paragraphs: ['After the trip, compare the planned empty miles with what actually happened. Was the difference caused by a changed appointment, a missed detail, a revised home time decision or unavailable freight? The answer suggests a specific change to the next search.', 'Rai Dispatch helps organize lane preferences and load information. The carrier remains responsible for evaluating the business decision, and dispatch support cannot eliminate empty miles or guarantee return freight. Review the pattern over comparable trips instead of judging the process from one unusual load.'] },
    ],
    checklistTitle: 'Before accepting the next load',
    checklist: ['Known pickup and return deadhead', 'Realistic empty time after delivery', 'Destination and next search area', 'Confirmed pay, appointments and equipment fit'],
    faqs: [
      { question: 'Can a dispatch service eliminate deadhead?', answer: 'No. Empty miles can be necessary and freight availability changes. Dispatch support can help organize the information and search criteria used to evaluate them.' },
      { question: 'Is the closest load always the best option?', answer: 'No. Appointment timing, compensation, handling requirements, destination and the following day can matter as much as pickup distance.' },
      { question: 'Should I count the empty drive home?', answer: 'Include it when evaluating the complete trip or week, using a consistent method. Separating homeward miles from pickup deadhead can help explain why the total changed.' },
    ],
    related: [{ label: 'Route and lane strategy', href: '/services/route-strategy' }, { label: 'Backhaul and reload support', href: '/services/backhaul-dispatch' }, { label: 'Regional dispatch', href: '/services/regional-dispatch' }, { label: 'OTR dispatch', href: '/services/otr-dispatch' }, { label: 'Rate per mile calculation', href: '/resources/evaluate-freight-rate-per-mile' }, { label: 'Dry van dispatch and reload planning', href: '/equipment/dry-van' }],
  },
];
