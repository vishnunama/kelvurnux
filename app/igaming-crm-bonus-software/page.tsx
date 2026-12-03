import type { Metadata } from 'next';
import IgamingCrmBonusClient from './IgamingCrmBonusClient';
import { CRM_BONUS_FAQS } from './faqData';

export const metadata: Metadata = {
  title: {
    absolute: 'iGaming CRM Platform & Casino Bonus Software | Kvaornux',
  },
  description:
    'Enterprise iGaming CRM platform and iGaming CRM software for operators. Multi-channel CRM for iGaming, online casino bonus software, VIP loyalty, and retention automation.',
  alternates: {
    canonical: 'https://kvaornux.com/igaming-crm-bonus-software',
  },
  openGraph: {
    title: 'iGaming CRM Platform & Casino Bonus Software | Kvaornux',
    description:
      'Enterprise iGaming CRM platform and iGaming CRM software for operators. Multi-channel CRM for iGaming, online casino bonus software, VIP loyalty, and retention automation.',
    url: 'https://kvaornux.com/igaming-crm-bonus-software',
    siteName: 'Kvaornux',
    type: 'website',
    images: [
      {
        url: 'https://kvaornux.com/assets/features/casino-promotions-jackpots-tournaments-free-spins.webp',
        width: 1200,
        height: 630,
        alt: 'iGaming CRM Software and Casino Bonus Management System | Kvaornux',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'iGaming CRM Platform & Casino Bonus Software | Kvaornux',
    description:
      'Enterprise iGaming CRM platform and iGaming CRM software for operators. Multi-channel CRM for iGaming, online casino bonus software, VIP loyalty, and retention automation.',
    images: ['https://kvaornux.com/assets/features/casino-promotions-jackpots-tournaments-free-spins.webp'],
  },
};

export default function IgamingCrmBonusPage() {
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
        name: 'iGaming CRM & Bonus Software',
        item: 'https://kvaornux.com/igaming-crm-bonus-software',
      },
    ],
  };

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': 'https://kvaornux.com/igaming-crm-bonus-software#service',
    name: 'iGaming CRM Software & Casino Bonus Management System',
    serviceType: 'B2B iGaming CRM, Retention & Bonus Engine Engineering',
    description:
      'Real-time iGaming CRM software, casino bonus management system, VIP loyalty tiers, and automated tournament engines for casino and sportsbook operators.',
    url: 'https://kvaornux.com/igaming-crm-bonus-software',
    provider: {
      '@type': 'Organization',
      '@id': 'https://kvaornux.com/#organization',
      name: 'Kvaornux',
      url: 'https://kvaornux.com/',
    },
    areaServed: 'Global',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'iGaming CRM & Bonus Packages',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Core Bonus Engine',
            description:
              'Deposit match, free spins, cashback, game-weighted wagering rules, and real-time bonus wallet tracking.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Full iGaming CRM & Bonus Suite',
            description:
              'Event-driven player lifecycle automation, multi-tier VIP loyalty, leaderboard tournaments, and RG safeguards.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Custom Retention Architecture',
            description:
              'Custom CRM/CDP webhook adapters, multi-brand segmentation, and optional source code handover.',
          },
        },
      ],
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: CRM_BONUS_FAQS.map((faq) => ({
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
      <IgamingCrmBonusClient />
    </>
  );
}
