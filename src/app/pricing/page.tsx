import PageBreadcrumbs from '@/components/PageBreadcrumbs';
import { pageMetadata, SITE_URL } from '@/lib/seo';
import { BUSINESS, EQUIPMENT_TYPES } from '@/lib/constants';
import { OTHER_EQUIPMENT_NOTICE, getEquipmentOfferDescription, DISPATCH_RATE_RANGE, getDispatchRateLabel } from '@/lib/dispatch-pricing';
import { ContentJsonLd } from '@/components/content/ContentDetail';
import PricingPageClient from './PricingPageClient';

export const metadata = pageMetadata(`Truck Dispatch Pricing | Box Trucks ${getDispatchRateLabel('box-truck')}`, `Box truck dispatch costs ${getDispatchRateLabel('box-truck')} of gross revenue on loads we book. Compare ${DISPATCH_RATE_RANGE} fees for all equipment, with free setup and a dedicated dispatcher.`, '/pricing');

export default function PricingPage() {
  return <>
    <ContentJsonLd data={{
      '@context': 'https://schema.org', '@type': 'OfferCatalog',
      '@id': `${SITE_URL}/pricing#dispatch-fees`, name: `${BUSINESS.name} dispatch fees by equipment`,
      url: `${SITE_URL}/pricing`,
      itemListElement: [
        ...EQUIPMENT_TYPES.map(equipment => ({
          '@type': 'Offer', name: `${equipment.name} dispatch`,
          url: `${SITE_URL}/equipment/${equipment.id}`,
          description: getEquipmentOfferDescription(equipment.id),
          seller: { '@id': `${SITE_URL}/#organization` },
          itemOffered: { '@type': 'Service', name: `${equipment.name} dispatch`, url: `${SITE_URL}/equipment/${equipment.id}` },
        })),
        {
          '@type': 'Offer', name: 'Other truck types, subject to written confirmation', url: `${SITE_URL}/pricing`,
          description: OTHER_EQUIPMENT_NOTICE,
          seller: { '@id': `${SITE_URL}/#organization` },
          itemOffered: { '@type': 'Service', name: 'Dispatch for approved unlisted equipment', url: `${SITE_URL}/pricing` },
        },
      ],
    }} />
    <PageBreadcrumbs label="Pricing" path="/pricing" />
    <PricingPageClient />
  </>;
}
