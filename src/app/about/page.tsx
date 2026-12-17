import PageBreadcrumbs from '@/components/PageBreadcrumbs';
import { ContentJsonLd } from '@/components/content/ContentDetail';
import { pageMetadata, SITE_URL } from '@/lib/seo';
import AboutPageClient from './AboutPageClient';

export const metadata = pageMetadata('About Our Truck Dispatch Team', 'Meet Rai Dispatch: dedicated truck dispatchers, box truck specialists and 24/7 live support for active carriers across the lower 48 states.', "/about");

export default function AboutPage() {
  return (
    <>
      <ContentJsonLd data={{
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        '@id': `${SITE_URL}/about#webpage`,
        url: `${SITE_URL}/about`,
        name: 'About Rai Dispatch',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        mainEntity: { '@id': `${SITE_URL}/#organization` },
      }} />
      <PageBreadcrumbs label="About" path="/about" />
      <AboutPageClient />
    </>
  );
}
