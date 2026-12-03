import type { Metadata } from 'next';
import CasinoAppDevelopmentClient from './CasinoAppDevelopmentClient';
import { CASINO_APP_FAQS } from './faqData';

export const metadata: Metadata = {
  title: {
    absolute: 'Casino App Development & Mobile Casino Software | Kvaornux',
  },
  description:
    'Enterprise casino app development company for iOS, Android, and PWA. Online casino app development, sweepstakes casino mobile apps, biometric cashiers, and 20,000+ games.',
  alternates: {
    canonical: 'https://kvaornux.com/casino-app-development',
  },
  openGraph: {
    title: 'Casino App Development & Mobile Casino Software | Kvaornux',
    description:
      'Enterprise casino app development company for iOS, Android, and PWA. Online casino app development, sweepstakes casino mobile apps, biometric cashiers, and 20,000+ games.',
    url: 'https://kvaornux.com/casino-app-development',
    siteName: 'Kvaornux',
    type: 'website',
    images: [
      {
        url: 'https://kvaornux.com/assets/features/custom-igaming-platform-design-interface.webp',
        width: 1200,
        height: 630,
        alt: 'Casino App Development and Mobile Casino Software | Kvaornux',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Casino App Development & Mobile Casino Software | Kvaornux',
    description:
      'Enterprise casino app development company for iOS, Android, and PWA. Online casino app development, sweepstakes casino mobile apps, biometric cashiers, and 20,000+ games.',
    images: ['https://kvaornux.com/assets/features/custom-igaming-platform-design-interface.webp'],
  },
};

export default function CasinoAppDevelopmentPage() {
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
        name: 'Casino App Development',
        item: 'https://kvaornux.com/casino-app-development',
      },
    ],
  };

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': 'https://kvaornux.com/casino-app-development#service',
    name: 'Casino App Development & Mobile Casino Software',
    serviceType: 'B2B Mobile Casino App & Gambling App Development',
    description:
      'Custom iOS, Android, and PWA casino app development, casino game app development, sweepstakes mobile apps, biometric cashiers, and push CRM integration.',
    url: 'https://kvaornux.com/casino-app-development',
    provider: {
      '@type': 'Organization',
      '@id': 'https://kvaornux.com/#organization',
      name: 'Kvaornux',
      url: 'https://kvaornux.com/',
    },
    areaServed: 'Global',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Casino App Development Packages',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'PWA & Direct Android APK',
            description:
              'Installable PWA and direct Android APK connected to your single-wallet PAM, game aggregator, and mobile cashier.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Cross-Platform iOS & Android App',
            description:
              'Full iOS and Android casino app development with Face ID/Touch ID, push CRM, and real-money or sweepstakes wallets.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Custom Enterprise Mobile Suite',
            description:
              'Bespoke gambling app development with custom native games, geolocation SDKs, and full source-code handover.',
          },
        },
      ],
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: CASINO_APP_FAQS.map((faq) => ({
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
      <CasinoAppDevelopmentClient />
    </>
  );
}
