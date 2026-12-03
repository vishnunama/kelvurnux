import type { Metadata } from 'next';
import LicensingHubClient from './LicensingHubClient';

export const metadata: Metadata = {
  title: 'iGaming Licensing & Regulations Guide | Kvaornux',
  description:
    'Explore gaming licence requirements, costs, application steps, and iGaming licensing solutions for software readiness. Plan your casino or sportsbook architecture with Kvaornux.',
  alternates: {
    canonical: 'https://kvaornux.com/igaming-licensing',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  openGraph: {
    title: 'iGaming Licensing & Regulations | Kvaornux',
    description:
      'Explore gaming licence requirements, costs, application steps and official resources. Plan the software for your casino or sportsbook with Kvaornux.',
    url: 'https://kvaornux.com/igaming-licensing',
    siteName: 'Kvaornux',
    type: 'website',
    images: [
      {
        url: 'https://kvaornux.com/assets/og-image.webp',
        width: 1200,
        height: 630,
        alt: 'iGaming Licensing & Regulations | Kvaornux',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'iGaming Licensing & Regulations | Kvaornux',
    description:
      'Explore gaming licence requirements, costs, application steps and official resources. Plan the software for your casino or sportsbook with Kvaornux.',
    images: ['https://kvaornux.com/assets/og-image.webp'],
  },
};

export default function LicensingHubPage() {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://kvaornux.com/',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'iGaming Licensing & Regulations',
        item: 'https://kvaornux.com/igaming-licensing',
      },
    ],
  };

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'iGaming Licensing & Regulations Guide',
    url: 'https://kvaornux.com/igaming-licensing',
    description:
      'Explore gaming licence requirements, costs, application steps, and iGaming licensing solutions for software readiness across global jurisdictions.',
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <LicensingHubClient />
    </>
  );
}

