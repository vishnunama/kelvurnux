import type { Metadata } from 'next';
import CasinoPlatformClient from './CasinoPlatformClient';

export const metadata: Metadata = {
  title: {
    absolute: 'Online Casino Platform & Casino Management Software | Kvaornux',
  },
  description:
    'Scalable online casino platform software and casino management software for iGaming operators. Modular PAM engine, unified wallet API, 20,000+ games aggregator, and real-time back office.',
  alternates: {
    canonical: 'https://kvaornux.com/online-casino-platform-software',
  },
  openGraph: {
    title: 'Online Casino Platform & Casino Management Software | Kvaornux',
    description:
      'Scalable online casino platform software and casino management software for iGaming operators. Modular PAM engine, unified wallet API, 20,000+ games aggregator, and real-time back office.',
    url: 'https://kvaornux.com/online-casino-platform-software',
    siteName: 'Kvaornux',
    type: 'website',
    images: [
      {
        url: 'https://kvaornux.com/assets/og-image.webp',
        width: 1200,
        height: 630,
        alt: 'Online Casino Platform Software for iGaming Operators | Kvaornux',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Online Casino Platform & Casino Management Software | Kvaornux',
    description:
      'Scalable online casino platform software and casino management software for iGaming operators. Modular PAM engine, unified wallet API, 20,000+ games aggregator, and real-time back office.',
    images: ['https://kvaornux.com/assets/og-image.webp'],
  },
};

export default function OnlineCasinoPlatformSoftwarePage() {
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
        name: 'Online Casino Platform Software',
        item: 'https://kvaornux.com/online-casino-platform-software',
      },
    ],
  };

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': 'https://kvaornux.com/online-casino-platform-software#service',
    name: 'Online Casino Platform Software',
    serviceType: 'Online Casino Platform Software',
    description:
      'Enterprise online casino platform software featuring modular PAM architecture, unified wallet gateway, 20,000+ game aggregation, bonus studio, and operator back office.',
    url: 'https://kvaornux.com/online-casino-platform-software',
    provider: {
      '@type': 'Organization',
      '@id': 'https://kvaornux.com/#organization',
      name: 'Kvaornux',
      url: 'https://kvaornux.com/',
    },
    areaServed: 'Global',
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What wallet integration models does the Kvaornux casino platform software support?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Kvaornux supports both Seamless Single-Wallet (where the platform requests debit/credit authorizations directly from your existing core ledger via REST/WebSocket callbacks) and Transfer Wallet modes with automated ledger reconciliation.',
        },
      },
      {
        '@type': 'Question',
        name: 'Can we build a custom frontend on top of your casino platform software?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. Kvaornux features an API-first, headless architecture. You can connect your proprietary web and mobile frontends (React, Next.js, Vue, Flutter, iOS/Android) directly to our platform REST and WebSocket APIs, or deploy our customizable responsive web frontend.',
        },
      },
      {
        '@type': 'Question',
        name: 'How does the platform handle high-concurrency game rounds during peak hours?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Our architecture leverages distributed microservices, Redis caching layers, and event-driven message brokers designed for processing wallet transactions, validating bets, managing game sessions, and supporting growth according to the agreed setup.',
        },
      },
      {
        '@type': 'Question',
        name: 'What game content is integrated into the casino platform software?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'The platform connects with over 20,000 certified casino titles from 150+ world-class studios, spanning online slots, live dealer tables, roulette, blackjack, baccarat, crash games, fishing, and fast games via a single normalized aggregator gateway. Specific game and provider availability depends on commercial agreements, target-market regulations, and provider approvals.',
        },
      },
      {
        '@type': 'Question',
        name: 'What is the difference between Casino Platform Software and the Turnkey Casino Solution?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Online Casino Platform Software is focused on the software engine, modular architecture, PAM, wallet APIs, and back office for operators who manage their own operation or licensing. The Turnkey Casino Solution is an all-inclusive delivery model that packages the software with complete setup, hosting, and launch assistance.',
        },
      },
    ],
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
      <CasinoPlatformClient />
    </>
  );
}
