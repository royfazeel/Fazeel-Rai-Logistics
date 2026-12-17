import { DISPATCH_FEE_POLICY, DISPATCH_RATE_RANGE } from '@/lib/dispatch-pricing';
import { EQUIPMENT_TYPES } from '@/lib/constants';
import Link from 'next/link';
import { ArrowRight, MapPin } from 'lucide-react';
import { ContentBreadcrumbs, ContentCTA, ContentJsonLd } from '@/components/content/ContentDetail';
import { pageMetadata, SITE_URL } from '@/lib/seo';

export const metadata = pageMetadata('Nationwide Truck Dispatch | Lower 48 Service Areas', 'Truck dispatch support across the 48 contiguous states. Explore regional lane considerations for dry van, reefer, flatbed, box truck and power only carriers.', '/service-areas');

const regions = [
  { name: 'West Coast', states: 'California, Oregon, Washington', focus: 'Plan the full outbound and return cycle.', details: 'Clarify appointment timing, delivery access and the next realistic pickup before accepting a long westbound or eastbound trip. For refrigerated freight, confirm handling instructions and preparation time. Port related work has specific access and equipment requirements and needs a separate service review.', questions: ['Does the delivery time leave a workable reload window?', 'Does the carrier meet any facility specific access requirements?'], link: { label: 'Reefer dispatch considerations', href: '/equipment/reefer' } },
  { name: 'Mountain West & Southwest', states: 'Arizona, Colorado, Idaho, Montana, Nevada, New Mexico, Utah, Wyoming', focus: 'Allow for distance between practical pickup options.', details: 'Review empty miles, available fuel stops, weather and the actual truck route when considering a shipment. Mountain or remote delivery sites can change the time a trip needs. Carrier and driver route verification remains essential, particularly for open deck or dimension sensitive freight.', questions: ['How far is the next suitable pickup from delivery?', 'Have weather, terrain and vehicle restrictions been reviewed?'], link: { label: 'Route and lane planning', href: '/services/route-strategy' } },
  { name: 'Midwest & Great Plains', states: 'Illinois, Indiana, Iowa, Kansas, Michigan, Minnesota, Missouri, Nebraska, North Dakota, Ohio, South Dakota, Wisconsin', focus: 'Coordinate facilities, equipment and the next appointment.', details: 'A regional sequence can look efficient on a map but still fail if loading times or appointment windows conflict. Verify each facility’s instructions and leave room for realistic unloading. Equipment fit, seasonal conditions and the carrier’s home time plan should guide the search.', questions: ['Can both appointments be met with realistic loading time?', 'Does the next load fit the equipment that is actually available?'], link: { label: 'Dry van dispatch planning', href: '/equipment/dry-van' } },
  { name: 'South Central', states: 'Arkansas, Louisiana, Oklahoma, Texas', focus: 'Review site access and the work behind the rate.', details: 'Long distances within the region make pickup deadhead and destination planning important. Open deck or industrial site freight can have specific loading, securement and appointment needs. Confirm any specialized scope rather than treating all material or machinery loads alike.', questions: ['Are cargo dimensions and loading methods clear?', 'Are tarping, driver work and extra stops reflected in the terms?'], link: { label: 'Flatbed dispatch details', href: '/equipment/flatbed' } },
  { name: 'Southeast', states: 'Alabama, Florida, Georgia, Kentucky, Mississippi, North Carolina, South Carolina, Tennessee, Virginia, West Virginia', focus: 'Evaluate return options and delivery timing together.', details: 'Compare the loaded rate with the complete trip, especially when a destination takes the truck away from the next desired lane. Weather disruptions and time sensitive shipments can change a planned sequence. A potential backhaul should remain a planning assumption until booked.', questions: ['What is the plan if the expected backhaul is unavailable?', 'Do delivery and home time commitments leave enough flexibility?'], link: { label: 'Evaluate total trip rate per mile', href: '/resources/evaluate-freight-rate-per-mile' } },
  { name: 'Northeast & Mid Atlantic', states: 'Connecticut, Delaware, Maine, Maryland, Massachusetts, New Hampshire, New Jersey, New York, Pennsylvania, Rhode Island, Vermont, plus Washington, DC', focus: 'Account for access, tolls and appointment constraints.', details: 'Urban delivery windows, parking and facility access can matter as much as trip distance. Review toll assumptions and truck suitable routing. For box trucks, confirm dock height, liftgate needs and unloading responsibility instead of assuming a smaller truck can serve every address.', questions: ['Are truck access and unloading arrangements confirmed?', 'Have tolls and delivery window constraints been included?'], link: { label: 'Box truck dispatch requirements', href: '/equipment/box-truck' } },
];

export default function ServiceAreasPage() {
  return (
    <>
      <ContentJsonLd data={{ '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${SITE_URL}/service-areas#page`, name: 'Truck dispatch across the contiguous United States', url: `${SITE_URL}/service-areas`, about: { '@type': 'Service', name: 'Truck dispatch services', provider: { '@id': `${SITE_URL}/#organization` }, areaServed: { '@type': 'Place', name: '48 contiguous United States' } } }} />
      <section className="bg-navy-950 py-10 text-white sm:py-16">
        <div className="container-custom">
          <ContentBreadcrumbs dark items={[{ label: 'US service areas', href: '/service-areas' }]} />
          <p className="eyebrow">Nationwide dispatch. Your lane preferences.</p>
          <h1 className="max-w-4xl text-4xl leading-tight sm:text-6xl">Truck dispatch across the lower 48 states</h1>
          <p id="answer-block" className="mt-6 max-w-3xl text-lg leading-8 text-navy-200">Rai Dispatch provides remote box truck and dry van dispatch across the 48 contiguous states. Tell us where your truck will be empty, when it can load and where it needs to finish. We use those limits to search for local, regional or over-the-road freight you can approve.</p>
          <div className="mt-8 flex flex-wrap gap-4"><Link className="btn-primary" href="/contact">Discuss your lanes <ArrowRight size={18} aria-hidden="true" /></Link><Link className="btn-ghost-light" href="/equipment">Find your equipment type</Link></div>
        </div>
      </section>

      <section className="section-padding" aria-labelledby="coverage-heading">
        <div className="container-custom">
          <div className="grid gap-8 md:grid-cols-[1fr_320px]">
            <div><p className="eyebrow">Coverage that starts with a conversation</p><h2 id="coverage-heading" className="section-heading">A national service area is not a promise of a load in every ZIP code.</h2><p className="mt-5 max-w-3xl leading-8 text-navy-700">Location, equipment, broker requirements and freight availability determine which opportunities fit. Share your empty location, maximum pickup radius, preferred destinations and home time goal so we can assess a workable search. Local only or dedicated routes need a specific availability review.</p></div>
            <aside className="rounded-lg bg-surface-100 p-7"><p className="font-display text-5xl font-bold text-primary-600">{DISPATCH_RATE_RANGE}</p><p className="mt-3 leading-7 text-navy-700">Equipment based percentages of gross revenue on loads we book, with a dedicated dispatcher. Confirm your equipment category, billing base and service scope before you start.</p><p className="mt-3 text-sm leading-6 text-navy-700">{DISPATCH_FEE_POLICY}</p><Link href="/pricing" className="mt-5 inline-flex items-center gap-2 font-semibold text-primary-700 hover:underline">View pricing <ArrowRight size={17} aria-hidden="true" /></Link></aside>
          </div>
          <section aria-labelledby="lane-request-examples" className="mt-10 rounded-lg border border-surface-300 p-6 sm:p-8">
            <h2 id="lane-request-examples" className="text-3xl">What should I send for a regional load search?</h2>
            <p className="mt-3 max-w-3xl leading-7 text-navy-700">These example requests show how to describe your lane. Replace the locations, times and equipment limits with your own.</p>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <div>
                <h3 className="text-xl">Box truck returning home each evening</h3>
                <p className="mt-2 leading-7 text-navy-700">“Empty in Dallas, TX at 8 a.m. Central. I can pick up within 40 miles and need to be back in Dallas by 6 p.m. I have a liftgate and pallet jack. I accept curbside delivery.” Send your door opening and available payload so dispatch can check freight fit as well as the return trip.</p>
                <Link href="/resources/how-to-find-box-truck-loads" className="mt-3 inline-block font-semibold text-accent-800 underline">Use the box truck availability worksheet</Link>
              </div>
              <div>
                <h3 className="text-xl">Dry van finishing the week in a different city</h3>
                <p className="mt-2 leading-7 text-navy-700">“53-foot dry van unloading in Indianapolis, IN on Thursday. Expected release is noon Eastern. I need to finish near Atlanta, GA by Friday evening.” Mark the release as estimated. Ask for the pickup cutoff, delivery appointment and empty miles to your final destination before approving the load.</p>
                <Link href="/resources/how-to-find-dry-van-loads" className="mt-3 inline-block font-semibold text-accent-800 underline">Screen a dry van load and its next pickup</Link>
              </div>
            </div>
          </section>
          <nav aria-label="Jump to region" className="mt-10 flex flex-wrap gap-3">{regions.map((region, index) => <a key={region.name} href={`#region-${index}`} className="rounded-full border border-surface-300 px-4 py-2 text-sm text-navy-700 hover:border-primary-600 hover:text-primary-700">{region.name}</a>)}</nav>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {regions.map((region, index) => <section id={`region-${index}`} key={region.name} className="scroll-mt-28 rounded-lg border border-surface-300 p-7 sm:p-9">
              <MapPin className="mb-4 text-primary-600" size={26} aria-hidden="true" />
              <h2 className="text-3xl">{region.name}</h2><p className="mt-3 text-sm leading-6 text-navy-600">{region.states}</p>
              <h3 className="mt-6 text-xl">{region.focus}</h3><p className="mt-3 leading-7 text-navy-700">{region.details}</p>
              <ul className="mt-5 list-disc space-y-2 pl-5 text-sm leading-6 text-navy-700">{region.questions.map((question) => <li key={question}>{question}</li>)}</ul>
              <Link href={region.link.href} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent-800 hover:underline">{region.link.label}<ArrowRight size={16} aria-hidden="true" /></Link>
            </section>)}
          </div>
        </div>
      </section>

      <section className="bg-surface-50 py-14" aria-labelledby="area-faq-title">
        <div className="container-custom grid gap-10 md:grid-cols-[1fr_2fr]">
          <div><p className="eyebrow">Coverage questions</p><h2 id="area-faq-title" className="section-heading">Plan the lane before the load.</h2></div>
          <div className="space-y-7">
            <div><h3 className="text-2xl">Do you serve carriers based in any US state?</h3><p className="mt-3 leading-7 text-navy-700">We can discuss a carrier’s operation wherever its business is based. Our advertised road freight dispatch coverage is the 48 contiguous states. Alaska, Hawaii and cross border shipments require a separate service review and are not assumed to be included.</p></div>
            <div><h3 className="text-2xl">Can I request local or regional dispatch near me?</h3><p className="mt-3 leading-7 text-navy-700">Yes. Give us your base location, preferred radius and equipment. We coordinate dispatch remotely and confirm suitable local or regional opportunities for your equipment before you start.</p></div>
            <div><h3 className="text-2xl">Do you guarantee return loads or home time?</h3><p className="mt-3 leading-7 text-navy-700">We use your home time preferences when planning lanes, but freight availability and operating conditions can change. Return freight is only confirmed when a specific load has been approved and booked.</p></div>
            <div>
              <h3 className="text-2xl">Which truck types can you dispatch across the lower 48?</h3>
              <p className="mt-3 leading-7 text-navy-700">Box trucks are a core dispatch specialty. We review all {EQUIPMENT_TYPES.length} published truck and trailer categories below, with a dedicated dispatcher for each truck. Choose your equipment to see its load requirements and current fee. Suitable lanes depend on your actual equipment, carrier eligibility, schedule and available freight.</p>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {EQUIPMENT_TYPES.map(equipment => <li key={equipment.id}><Link href={`/equipment/${equipment.id}`} className="flex min-h-[48px] items-center justify-between gap-4 rounded-lg border border-surface-300 bg-white px-4 py-3 text-sm font-semibold text-accent-800 hover:border-primary-600 hover:underline"><span>{equipment.name} dispatch</span><span className="shrink-0 text-navy-900">{equipment.percentage}</span></Link></li>)}
              </ul>
              <p className="mt-4 text-sm leading-6 text-navy-700">These fees are percentages of gross revenue on loads we book. Cargo van and Sprinter van dispatch are separately listed services; confirm your vehicle category before onboarding. Carrier operating expenses and third party costs are separate from Rai Dispatch fees.</p>
              <Link href="/equipment" className="mt-3 inline-block font-semibold text-accent-800 hover:underline">Compare all equipment services</Link>
            </div>
          </div>
        </div>
      </section>
      <ContentCTA />
    </>
  );
}
