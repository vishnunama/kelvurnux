import type { Metadata } from 'next';
import IgamingPaymentSolutionsClient from './IgamingPaymentSolutionsClient';
import { IGAMING_PAYMENT_FAQS } from './faqData';

export const metadata: Metadata = {
  title: {
    absolute: 'iGaming Payment Solutions & Gateway Integration | Kvaornux',
  },
  description:
    'Enterprise iGaming payment solutions and iGaming payment gateway integration. Connect fiat cards, local bank rails, crypto cashiers, and multi-currency wallets with automated reconciliation.',
  alternates: {
    canonical: 'https://kvaornux.com/igaming-payment-solutions',
  },
  openGraph: {
    title: 'iGaming Payment Solutions & Gateway Integration | Kvaornux',
    description:
      'Enterprise iGaming payment solutions and iGaming payment gateway integration. Connect fiat cards, local bank rails, crypto cashiers, and multi-currency wallets with automated reconciliation.',
    url: 'https://kvaornux.com/igaming-payment-solutions',
    siteName: 'Kvaornux',
    type: 'website',
    images: [
      {
        url: 'https://kvaornux.com/assets/features/igaming-payment-integration.webp',
        width: 1200,
        height: 630,
        alt: 'iGaming Payment Solutions and Gateway Integration | Kvaornux',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'iGaming Payment Solutions & Gateway Integration | Kvaornux',
    description:
      'Enterprise iGaming payment solutions and iGaming payment gateway integration. Connect fiat cards, local bank rails, crypto cashiers, and multi-currency wallets with automated reconciliation.',
    images: ['https://kvaornux.com/assets/features/igaming-payment-integration.webp'],
  },
};

export default function IgamingPaymentSolutionsPage() {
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
        name: 'iGaming Payment Solutions',
        item: 'https://kvaornux.com/igaming-payment-solutions',
      },
    ],
  };

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': 'https://kvaornux.com/igaming-payment-solutions#service',
    name: 'iGaming Payment Solutions & Payment Gateway Integration',
    serviceType: 'B2B iGaming Payment Gateway & Multi-Currency Wallet Engineering',
    description:
      'Enterprise iGaming payment solutions, casino payment gateway integration, crypto casino payment gateways, sportsbook payment solutions, and multi-currency wallet APIs for global operators.',
    url: 'https://kvaornux.com/igaming-payment-solutions',
    provider: {
      '@type': 'Organization',
      '@id': 'https://kvaornux.com/#organization',
      name: 'Kvaornux',
      url: 'https://kvaornux.com/',
    },
    areaServed: 'Global',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'iGaming Payment Integration Packages',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Unified Cashier Integration',
            description:
              'Standardized iGaming payment API integration with geo-targeted payment method ordering, signed webhooks, and automated status tracking.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Full Multi-Currency & Crypto Suite',
            description:
              'Complete casino payment software combining cascading fiat PSP routing, crypto casino payment gateways, double-entry PAM ledgers, and KYC-gated payouts.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Custom Payment Orchestration',
            description:
              'Bespoke local bank and mobile money adapters, multi-brand settlement reporting, and optional source code ownership.',
          },
        },
      ],
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: IGAMING_PAYMENT_FAQS.map((faq) => ({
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
      <IgamingPaymentSolutionsClient />
    </>
  );
}
