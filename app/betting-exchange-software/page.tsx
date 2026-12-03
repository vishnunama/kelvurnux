import type { Metadata } from 'next';
import BettingExchangeClient from './BettingExchangeClient';
import { BETTING_EXCHANGE_FAQS } from './faqData';

export const metadata: Metadata = {
  title: {
    absolute: 'Betting Exchange Software & White Label P2P Platform | Kvaornux',
  },
  description:
    'Enterprise sports betting exchange software and white label betting exchange platform. Back & Lay order matching, atomic Lay-liability PAM, commission engine, and betting exchange API.',
  alternates: {
    canonical: 'https://kvaornux.com/betting-exchange-software',
  },
  openGraph: {
    title: 'Betting Exchange Software & White Label P2P Platform | Kvaornux',
    description:
      'Enterprise sports betting exchange software and white label betting exchange platform. Back & Lay order matching, atomic Lay-liability PAM, commission engine, and betting exchange API.',
    url: 'https://kvaornux.com/betting-exchange-software',
    siteName: 'Kvaornux',
    type: 'website',
    images: [
      {
        url: 'https://kvaornux.com/assets/features/sportsbook-integration-banner.webp',
        width: 1200,
        height: 630,
        alt: 'Sports Betting Exchange Software and White Label P2P Platform | Kvaornux',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Betting Exchange Software & White Label P2P Platform | Kvaornux',
    description:
      'Enterprise sports betting exchange software and white label betting exchange platform. Back & Lay order matching, atomic Lay-liability PAM, commission engine, and betting exchange API.',
    images: ['https://kvaornux.com/assets/features/sportsbook-integration-banner.webp'],
  },
};

export default function BettingExchangeSoftwarePage() {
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
        name: 'Solutions',
        item: 'https://kvaornux.com/solutions',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Betting Exchange Software',
        item: 'https://kvaornux.com/betting-exchange-software',
      },
    ],
  };

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': 'https://kvaornux.com/betting-exchange-software#service',
    name: 'Sports Betting Exchange Software & P2P Platform',
    serviceType: 'B2B Betting Exchange Software Provider & Order-Matching Engineering',
    description:
      'Enterprise sports betting exchange software, white label betting exchange, Back & Lay matching engine, liquidity bridging, commission settlement, and betting exchange API.',
    url: 'https://kvaornux.com/betting-exchange-software',
    provider: {
      '@type': 'Organization',
      '@id': 'https://kvaornux.com/#organization',
      name: 'Kvaornux',
      url: 'https://kvaornux.com/',
    },
    areaServed: 'Global',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Betting Exchange Software Packages',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'White Label Betting Exchange',
            description:
              'Branded white label sports betting exchange software with Back/Lay order book, commission rules, and payment gateways.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Turnkey Betting Exchange Platform',
            description:
              'Complete P2P exchange platform with atomic Lay-liability PAM, liquidity API bridging, and source-code options.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Custom Exchange & API Build',
            description:
              'Bespoke betting exchange software development with dedicated REST & WebSocket APIs and full IP handover.',
          },
        },
      ],
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: BETTING_EXCHANGE_FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <BettingExchangeClient />
    </>
  );
}
