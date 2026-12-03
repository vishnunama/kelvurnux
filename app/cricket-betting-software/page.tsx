import type { Metadata } from 'next';
import CricketBettingClient from './CricketBettingClient';
import { CRICKET_BETTING_FAQS } from './faqData';

export const metadata: Metadata = {
  title: {
    absolute: 'Cricket Betting Software & Cricket Betting API | Kvaornux',
  },
  description:
    'Enterprise cricket betting software, cricket betting API, and cricket odds API. Build cricket betting websites and mobile apps with ball-by-ball odds, session markets, and risk controls.',
  alternates: {
    canonical: 'https://kvaornux.com/cricket-betting-software',
  },
  openGraph: {
    title: 'Cricket Betting Software & Cricket Betting API | Kvaornux',
    description:
      'Enterprise cricket betting software, cricket betting API, and cricket odds API. Build cricket betting websites and mobile apps with ball-by-ball odds, session markets, and risk controls.',
    url: 'https://kvaornux.com/cricket-betting-software',
    siteName: 'Kvaornux',
    type: 'website',
    images: [
      {
        url: 'https://kvaornux.com/assets/features/sportsbook-integration-banner.webp',
        width: 1200,
        height: 630,
        alt: 'Cricket Betting Software and Cricket Betting API | Kvaornux',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cricket Betting Software & Cricket Betting API | Kvaornux',
    description:
      'Enterprise cricket betting software, cricket betting API, and cricket odds API. Build cricket betting websites and mobile apps with ball-by-ball odds, session markets, and risk controls.',
    images: ['https://kvaornux.com/assets/features/sportsbook-integration-banner.webp'],
  },
};

export default function CricketBettingSoftwarePage() {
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
        name: 'Cricket Betting Software',
        item: 'https://kvaornux.com/cricket-betting-software',
      },
    ],
  };

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': 'https://kvaornux.com/cricket-betting-software#service',
    name: 'Cricket Betting Software & Cricket Betting API',
    serviceType: 'B2B Cricket Sportsbook Software & Cricket Odds API Engineering',
    description:
      'Enterprise cricket betting software, cricket betting API, cricket odds API, live line feeds, mobile app development, and automated liability risk controls.',
    url: 'https://kvaornux.com/cricket-betting-software',
    provider: {
      '@type': 'Organization',
      '@id': 'https://kvaornux.com/#organization',
      name: 'Kvaornux',
      url: 'https://kvaornux.com/',
    },
    areaServed: 'Global',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Cricket Betting Software & API Packages',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Cricket Betting API Integration',
            description:
              'Pre-match and ball-by-ball WebSocket cricket odds API with automated settlement webhooks and seamless PAM callbacks.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Turnkey Cricket Betting Software',
            description:
              'Branded cricket betting website and mobile app with session/fancy markets, risk desk, and fiat/crypto payments.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Custom Cricket Sportsbook Build',
            description:
              'Bespoke cricket betting software development with multi-tier agent hierarchies and source code handover.',
          },
        },
      ],
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: CRICKET_BETTING_FAQS.map((faq) => ({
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
      <CricketBettingClient />
    </>
  );
}
