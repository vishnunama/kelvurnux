import type { Metadata } from 'next';
import CasinoAggregatorClient from './CasinoAggregatorClient';

export const metadata: Metadata = {
  title: {
    absolute: 'Casino Content Aggregator & Game API Solution | Kvaornux',
  },
  description:
    'Enterprise casino content aggregator and casino aggregator API. Connect thousands of slots, live casino, and crash games through one unified API with seamless wallet integration.',
  alternates: {
    canonical: '/casino-aggregator-api-solution',
  },
  openGraph: {
    title: 'Casino Content Aggregator & Game API Solution | Kvaornux',
    description:
      'Enterprise casino content aggregator and casino aggregator API. Connect thousands of slots, live casino, and crash games through one unified API with seamless wallet integration.',
    url: 'https://kvaornux.com/casino-aggregator-api-solution',
    siteName: 'Kvaornux',
    type: 'website',
    images: [
      {
        url: 'https://kvaornux.com/assets/og-image.webp',
        width: 1200,
        height: 630,
        alt: 'Casino Aggregator API Solution | Game Integration API | Kvaornux',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Casino Content Aggregator & Game API Solution | Kvaornux',
    description:
      'Enterprise casino content aggregator and casino aggregator API. Connect thousands of slots, live casino, and crash games through one unified API with seamless wallet integration.',
    images: ['https://kvaornux.com/assets/og-image.webp'],
  },
};

const aggregatorFaqs = [
  {
    question: 'What is a Casino Aggregator API and Game Aggregation Platform?',
    answer:
      'A casino aggregator API is a unified integration layer that connects your platform to multiple game studios through a single API contract. As an iGaming game aggregator and casino content aggregator, Kvaornux eliminates the need to build and maintain separate studio integrations.',
  },
  {
    question: 'Do you support both Seamless Wallet API and Transfer Wallet API models?',
    answer:
      'Yes. Our casino game integration services support both seamless wallet API callbacks—where player balances remain in your core PAM—and transfer wallet API architectures with automated reconciliation.',
  },
  {
    question: 'What game verticals are available through your Casino API Provider gateway?',
    answer:
      'Our game aggregation platform acts as a slot game API provider and live casino API integration hub, covering video slots, live dealer tables, crash and instant games, table games, and virtuals.',
  },
  {
    question: 'Can we integrate studios like Evolution Gaming, Pragmatic Play, or Spribe via one API?',
    answer:
      'Yes. Subject to operator licensing and studio commercial approval, our iGaming API provider gateway is built to route Evolution Gaming, Pragmatic Play, Spribe, and additional certified studios through a single normalized API.',
  },
  {
    question: 'How long does casino game API integration take?',
    answer:
      'Because wallet callbacks, game launch tokens, and round reconciliation follow one standardized specification, operators can complete sandbox testing and move to production significantly faster than direct studio-by-studio integrations.',
  },
  {
    question: 'Does the aggregator include back-office reporting and promotional tools?',
    answer:
      'Yes. Operators receive real-time GGR/NGR analytics, round-level transaction logs, currency conversion handling, and campaign tools for free spins and tournaments.',
  },
];

export default function CasinoAggregatorPage() {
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
        name: 'Casino Aggregator API Solution',
        item: 'https://kvaornux.com/casino-aggregator-api-solution',
      },
    ],
  };

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Casino Aggregator API Solution',
    serviceType: 'B2B iGaming Game Aggregation & Casino API Provider',
    provider: {
      '@type': 'Organization',
      name: 'Kvaornux',
      url: 'https://kvaornux.com',
    },
    url: 'https://kvaornux.com/casino-aggregator-api-solution',
    description:
      'Unified casino aggregator API and iGaming game aggregator supporting seamless wallet API, transfer wallet API, slot games, and live casino integrations.',
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: aggregatorFaqs.map((faq) => ({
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
      <CasinoAggregatorClient faqs={aggregatorFaqs} />
    </>
  );
}