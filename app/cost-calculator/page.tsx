import type { Metadata } from 'next';
import CostCalculatorClient from './CostCalculatorClient';

export const metadata: Metadata = {
  title: {
    absolute: 'iGaming & Casino Software Cost Calculator | Kvaornux',
  },
  description:
    'Estimate the budget, architecture, and launch timeline for your White Label, Turnkey, Crypto, or Sweepstakes Casino & Sportsbook platform in 60 seconds.',
  alternates: {
    canonical: 'https://kvaornux.com/cost-calculator',
  },
  openGraph: {
    title: 'iGaming & Casino Software Cost Calculator | Kvaornux',
    description:
      'Estimate the budget, architecture, and launch timeline for your White Label, Turnkey, Crypto, or Sweepstakes Casino & Sportsbook platform in 60 seconds.',
    url: 'https://kvaornux.com/cost-calculator',
    siteName: 'Kvaornux',
    type: 'website',
    images: [
      {
        url: 'https://kvaornux.com/assets/og-image.webp',
        width: 1200,
        height: 630,
        alt: 'Kvaornux iGaming Cost & Launch Timeline Calculator',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'iGaming & Casino Software Cost Calculator | Kvaornux',
    description:
      'Calculate your casino or sportsbook launch cost and timeline in 4 simple steps.',
    images: ['https://kvaornux.com/assets/og-image.webp'],
  },
};

export default function CostCalculatorPage() {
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
        name: 'Cost Calculator',
        item: 'https://kvaornux.com/cost-calculator',
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <CostCalculatorClient />
    </>
  );
}
