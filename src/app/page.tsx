import { DISPATCH_RATE_RANGE } from '@/lib/dispatch-pricing';
import { HOME_HERO_IMAGE, pageMetadata, SITE_URL } from '@/lib/seo';
import { BUSINESS, SERVICES } from '@/lib/constants';
import { equipmentOfferCatalog } from '@/lib/equipment-schema';
import { HERO_IMAGES } from '@/lib/hero-images';
import { Coverage } from '@/components/home/Coverage';
import { Dispatcher } from '@/components/home/Dispatcher';
import { BackToTop, PointerGlow } from '@/components/home/Effects';
import { EquipmentExplorer } from '@/components/home/EquipmentExplorer';
import { Faq } from '@/components/home/Faq';
import { FinalCta } from '@/components/home/FinalCta';
import { Focus } from '@/components/home/Focus';
import { dataFont, heavyDisplayFont } from '@/components/home/fonts';
import { Hero } from '@/components/home/Hero';
import { HomeFooter } from '@/components/home/HomeFooter';
import { Manifesto } from '@/components/home/Manifesto';
import { Marquee } from '@/components/home/Marquee';
import { MobileBar } from '@/components/home/MobileBar';
import { Pricing } from '@/components/home/Pricing';
import { Process } from '@/components/home/Process';
import { Resources } from '@/components/home/Resources';
import { Services } from '@/components/home/Services';
import { StraightTalk } from '@/components/home/StraightTalk';

export const metadata = pageMetadata(`Truck Dispatch Services USA | ${DISPATCH_RATE_RANGE} Fees`, `Dedicated truck dispatch across the lower 48. Box truck specialists, 24/7 live support for active carriers, free setup and ${DISPATCH_RATE_RANGE} fees by equipment.`, '/');

export default function HomePage() {
  const service = {
    '@type': 'Service',
    '@id': `${SITE_URL}/#dispatch-service`, name: 'Truck dispatch services',
    serviceType: 'Truck Dispatch', url: SITE_URL, description: BUSINESS.description,
    provider: { '@id': `${SITE_URL}/#organization` },
    areaServed: { '@type': 'Place', name: '48 contiguous United States' },
    hasOfferCatalog: {
      '@type': 'OfferCatalog', name: 'Truck dispatch support',
      itemListElement: [equipmentOfferCatalog(), ...SERVICES.map(item => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', '@id': `${SITE_URL}/services/${item.id}#service`, name: item.title, url: `${SITE_URL}/services/${item.id}` } }))],
    },
  };
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage', '@id': `${SITE_URL}/#webpage`, url: SITE_URL,
        name: 'Rai Dispatch: Truck Dispatch Services USA', inLanguage: 'en-US',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        mainEntity: { '@id': `${SITE_URL}/#dispatch-service` },
        primaryImageOfPage: `${SITE_URL}${HOME_HERO_IMAGE}`,
      },
      service,
    ],
  };
  return <>
    {Object.values(HERO_IMAGES).map(image => (
      <link key={image.media} rel="preload" as="image" type="image/avif" href={image.avifSrc}
        imageSrcSet={image.avifSrcSet} imageSizes="100vw" media={image.media} fetchPriority="high" />
    ))}
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
    {/*
      The homepage has its own look (src/components/home): `rh-root` and
      `rh-scope` switch on its styles in globals.css, and the negative margin
      runs the hero up behind the header. Its header is chosen in
      src/components/Header.tsx; the site footer and contact bar stand aside
      for it in layout.tsx.
    */}
    <div className={`rh-root rh-scope -mt-20 overflow-x-clip bg-ink text-paper ${dataFont.variable} ${heavyDisplayFont.variable}`}>
      {/* Opening curtain: the mark, a loading rule, then it lifts off the page */}
      <div aria-hidden="true" className="rh-intro">
        <div className="rh-intro-inner">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {/* The curtain is hidden from assistive technology, so this name is never announced.
              It is there because Bing Webmaster Tools reports an empty alt as a missing one. */}
          <img src="/brand/rai-dispatch-logo-dark.svg" alt="Rai Dispatch" width={1330} height={200} className="h-10 w-auto sm:h-12" />
          <span className="rh-intro-line" />
        </div>
      </div>
      {/*
        Each section after the statement has rounded top corners, like a sheet
        laid on the desk. The wrapper behind it carries the colour of the
        section above, so that colour shows through the corners.
      */}
      <Hero />
      <Marquee />
      <Manifesto />
      <div className="bg-ink-2"><Focus /></div>
      <div className="bg-paper-2"><Services /></div>
      <div className="bg-paper"><EquipmentExplorer /></div>
      <div className="bg-ink"><Coverage /></div>
      <div className="bg-paper"><Process /></div>
      <div className="bg-ink-2"><StraightTalk /></div>
      <div className="bg-paper"><Pricing /></div>
      <div className="bg-ink"><Dispatcher /></div>
      <div className="bg-paper-2"><Resources /></div>
      <div className="bg-paper"><Faq /></div>
      <div className="bg-paper-2"><FinalCta /></div>
      <HomeFooter />
      <MobileBar />
      <BackToTop />
      <PointerGlow />
    </div>
  </>;
}
