import PageBreadcrumbs from '@/components/PageBreadcrumbs';
import { ContentJsonLd } from '@/components/content/ContentDetail';
import { pageMetadata, SITE_URL } from '@/lib/seo';
import ContactPageClient from './ContactPageClient';

export const metadata = pageMetadata('Contact a Truck Dispatcher', 'Discuss your equipment, preferred lanes and dispatch needs with Rai Dispatch. Call (213) 371-6155 or request a free setup consultation.', "/contact");

export default function ContactPage() {
  return (
    <>
      <ContentJsonLd data={{
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        '@id': `${SITE_URL}/contact#webpage`,
        url: `${SITE_URL}/contact`,
        name: 'Contact Rai Dispatch',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        mainEntity: { '@id': `${SITE_URL}/#organization` },
      }} />
      <PageBreadcrumbs label="Contact" path="/contact" />
      <ContactPageClient />
    </>
  );
}
