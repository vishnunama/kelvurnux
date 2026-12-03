import type { Metadata } from 'next';
import CryptoSportsbookClient from './CryptoSportsbookClient';
import { CRYPTO_SPORTSBOOK_FAQS } from './faqData';

export const metadata: Metadata = {
  title: {
    absolute: 'Crypto Sportsbook Software & White Label Bitcoin Betting | Kvaornux',
  },
  description:
    'Enterprise crypto sportsbook software, Bitcoin sportsbook software, and white label crypto sportsbook platform. Live odds across 80+ sports, 8-decimal PAM wallets, and risk controls.',
  alternates: {
    canonical: 'https://kvaornux.com/crypto-sportsbook-software',
  },
  openGraph: {
    title: 'Crypto Sportsbook Software & White Label Bitcoin Betting | Kvaornux',
    description:
      'Enterprise crypto sportsbook software, Bitcoin sportsbook software, and white label crypto sportsbook platform. Live odds across 80+ sports, 8-decimal PAM wallets, and risk controls.',
    url: 'https://kvaornux.com/crypto-sportsbook-software',
    siteName: 'Kvaornux',
    type: 'website',
    images: [
      {
        url: 'https://kvaornux.com/assets/features/crypto-casino-sportsbook-banner.webp',
        width: 1200,
        height: 630,
        alt: 'Crypto Sportsbook Software and White Label Bitcoin Betting Platform | Kvaornux',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Crypto Sportsbook Software & White Label Bitcoin Betting | Kvaornux',
    description:
      'Enterprise crypto sportsbook software, Bitcoin sportsbook software, and white label crypto sportsbook platform. Live odds across 80+ sports, 8-decimal PAM wallets, and risk controls.',
    images: ['https://kvaornux.com/assets/features/crypto-casino-sportsbook-banner.webp'],
  },
};

export default function CryptoSportsbookSoftwarePage() {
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
        name: 'Crypto Sportsbook Software',
        item: 'https://kvaornux.com/crypto-sportsbook-software',
      },
    ],
  };

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': 'https://kvaornux.com/crypto-sportsbook-software#service',
    name: 'Crypto Sportsbook Software & White Label Bitcoin Betting Platform',
    serviceType: 'B2B Crypto Sportsbook Software & Blockchain Sports Betting Engineering',
    description:
      'Enterprise crypto sportsbook software, Bitcoin sportsbook software, white label crypto sportsbook platform, 8-decimal PAM wallets, and automated liability controls.',
    url: 'https://kvaornux.com/crypto-sportsbook-software',
    provider: {
      '@type': 'Organization',
      '@id': 'https://kvaornux.com/#organization',
      name: 'Kvaornux',
      url: 'https://kvaornux.com/',
    },
    areaServed: 'Global',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Crypto Sportsbook Software Packages',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'White Label Crypto Sportsbook',
            description:
              'Branded white label crypto sportsbook platform with 80+ sports, BTC/ETH/USDT cashier, and risk desk.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Turnkey Crypto Sportsbook & Casino',
            description:
              'Unified crypto sportsbook and 20,000+ game casino platform with 8-decimal PAM and source-code options.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Custom Blockchain Sportsbook',
            description:
              'Bespoke blockchain sports betting software with Web3 wallet auth and full Git repository handover.',
          },
        },
      ],
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: CRYPTO_SPORTSBOOK_FAQS.map((faq) => ({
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
      <CryptoSportsbookClient />
    </>
  );
}
