import type { Metadata } from 'next';
import IgamingPamSoftwareClient from './IgamingPamSoftwareClient';
import { IGAMING_PAM_FAQS } from './faqData';

export const metadata: Metadata = {
  title: {
    absolute: 'iGaming PAM Software & Player Account Management | Kvaornux',
  },
  description:
    'Enterprise iGaming PAM software, player account management software, and player account management system. Integrated fiat & crypto wallets, iGaming back office solutions, and reporting.',
  alternates: {
    canonical: 'https://kvaornux.com/igaming-pam-software',
  },
  openGraph: {
    title: 'iGaming PAM Software & Player Account Management | Kvaornux',
    description:
      'Enterprise iGaming PAM software, player account management software, and player account management system. Integrated fiat & crypto wallets, iGaming back office solutions, and reporting.',
    url: 'https://kvaornux.com/igaming-pam-software',
    siteName: 'Kvaornux',
    type: 'website',
    images: [
      {
        url: 'https://kvaornux.com/assets/features/all-in-one-igaming-platform-solutions.webp',
        width: 1200,
        height: 630,
        alt: 'iGaming PAM Software and Player Account Management System | Kvaornux',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'iGaming PAM Software & Player Account Management | Kvaornux',
    description:
      'Enterprise iGaming PAM software and player account management system. Integrated multi-currency fiat & crypto wallets, bonus management, iGaming back office, and reporting.',
    images: ['https://kvaornux.com/assets/features/all-in-one-igaming-platform-solutions.webp'],
  },
};

export default function IgamingPamSoftwarePage() {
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
        name: 'iGaming PAM Software',
        item: 'https://kvaornux.com/igaming-pam-software',
      },
    ],
  };

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': 'https://kvaornux.com/igaming-pam-software#service',
    name: 'iGaming PAM Software & Player Account Management System',
    serviceType: 'B2B iGaming PAM Platform & Back Office Engineering',
    description:
      'Modular iGaming PAM software, player account management system, integrated fiat/crypto wallet ledgers, iGaming back office software, and multi-brand casino reporting.',
    url: 'https://kvaornux.com/igaming-pam-software',
    provider: {
      '@type': 'Organization',
      '@id': 'https://kvaornux.com/#organization',
      name: 'Kvaornux',
      url: 'https://kvaornux.com/',
    },
    areaServed: 'Global',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'iGaming PAM Software Packages',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Modular PAM Core',
            description:
              'Player authentication, profiles, atomic multi-currency fiat and crypto wallet, and open REST/WebSocket APIs.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Full PAM + Integrated Ecosystem',
            description:
              'Unified casino and sportsbook wallet, built-in bonus/CRM/affiliate modules, and compliance controls.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Multi-Brand Enterprise PAM',
            description:
              'Multi-tenant brand isolation, custom regulatory reporting, and optional source code handover.',
          },
        },
      ],
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: IGAMING_PAM_FAQS.map((faq) => ({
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
      <IgamingPamSoftwareClient />
    </>
  );
}
