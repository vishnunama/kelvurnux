import type { Metadata } from 'next';
import CryptoIgamingClient from './CryptoIgamingClient';

export const metadata: Metadata = {
  title: {
    absolute: 'Crypto Casino Software & Development | Kvaornux',
  },
  description:
    'Launch a crypto casino with white-label, turnkey or custom software. Kvaornux connects games, crypto payments and back-office tools for your business.',
  alternates: {
    canonical: '/crypto-casino-software',
  },
  openGraph: {
    title: 'Crypto Casino Software & Development | Kvaornux',
    description:
      'Launch a crypto casino with white-label, turnkey or custom software. Kvaornux connects games, crypto payments and back-office tools for your business.',
    url: 'https://kvaornux.com/crypto-casino-software',
    siteName: 'Kvaornux',
    type: 'website',
    images: [
      {
        url: 'https://kvaornux.com/assets/og-image.webp',
        width: 1200,
        height: 630,
        alt: 'Crypto Casino Software | Kvaornux',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Crypto Casino Software & Development | Kvaornux',
    description:
      'Launch a crypto casino with white-label, turnkey or custom software. Kvaornux connects games, crypto payments and back-office tools for your business.',
    images: ['https://kvaornux.com/assets/og-image.webp'],
  },
};

const cryptoFaqs = [
  {
    question: 'What is crypto casino software?',
    answer:
      'Crypto casino software lets a business manage an online cryptocurrency casino platform with digital asset payment options. As a crypto casino software provider, Kvaornux connects games, player accounts, balances, payment records, and back-office tools.',
  },
  {
    question: 'Can you build both a crypto casino and crypto sportsbook software?',
    answer:
      'Yes. We deliver Bitcoin casino software, crypto gambling software, crypto sportsbook software, or a combined cryptocurrency casino platform. Our turnkey package includes both casino and sportsbook.',
  },
  {
    question: 'Do you offer white label crypto casino software?',
    answer:
      'Yes. Our white-label option uses a ready-made crypto casino platform customized for your brand, with selected game and crypto casino payment gateway integrations. Source code is available for an additional fee.',
  },
  {
    question: 'Is platform source code included?',
    answer:
      'Platform source code is included in our turnkey package and is available for an additional fee with white label. Custom blockchain casino development ownership and delivery terms are defined in the project agreement. Third-party games and services remain subject to their own terms.',
  },
  {
    question: 'Which cryptocurrencies can the platform support?',
    answer:
      'We confirm the currencies and networks with you before development. Options such as Bitcoin, Ethereum, USDT and USDC depend on the selected payment provider and integration.',
  },
  {
    question: 'Can you add crypto payments to an existing casino?',
    answer:
      'Yes. We review your current platform and the selected crypto casino payment gateway to define the integration work required.',
  },
  {
    question: 'How much does crypto casino software cost?',
    answer:
      'The cost depends on your platform model, design changes, features and integrations. Tell us what you need, and we will prepare a quote showing the development scope and applicable third-party costs.',
  },
  {
    question: 'How long does it take to launch?',
    answer:
      'A ready-made setup generally requires less development than a custom build. We confirm the delivery schedule after reviewing customization, integrations, testing and launch requirements.',
  },
  {
    question: 'Which casino games can I offer?',
    answer:
      'We integrate selected game providers. Game availability depends on provider agreements, target markets and required approvals.',
  },
  {
    question: 'How long do crypto deposits and withdrawals take?',
    answer:
      'Timing varies by cryptocurrency, network confirmations and the payment provider. Withdrawals may also require checks under the operator’s payout rules.',
  },
  {
    question: 'Do you provide support after launch?',
    answer:
      'Yes. Maintenance, technical support and updates are provided according to your agreed support package.',
  },
];

export default function CryptoIgamingPage() {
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
        name: 'Crypto Casino Software',
        item: 'https://kvaornux.com/crypto-casino-software',
      },
    ],
  };

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Crypto Casino Software & Blockchain iGaming Solutions',
    serviceType: 'B2B Crypto Casino Software Provider',
    provider: {
      '@type': 'Organization',
      name: 'Kvaornux',
      url: 'https://kvaornux.com',
    },
    url: 'https://kvaornux.com/crypto-casino-software',
    description:
      'Crypto casino software provider delivering white-label, turnkey, and custom blockchain casino development, Bitcoin casino software, crypto sportsbook software, and crypto payment gateway integrations.',
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: cryptoFaqs.map((faq) => ({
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
      <CryptoIgamingClient />
    </>
  );
}
