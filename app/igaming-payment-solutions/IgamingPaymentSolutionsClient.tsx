'use client';

import React from 'react';
import SolutionDetailLayout, {
  SolutionTabItem,
  SolutionFeatureCard,
  SolutionComparisonCard,
  SolutionDiscoverConfigItem,
} from '@/src/components/solutions/SolutionDetailLayout';
import { StepItem } from '@/src/components/stepssection/StepsSection';
import { IGAMING_PAYMENT_FAQS } from './faqData';

const TABS: SolutionTabItem[] = [
  {
    id: 'fiat-payment-rails',
    label: 'Fiat & Local Gateways',
    icon: 'globe',
    title: 'Global Fiat & Local iGaming Payment Gateway Integration',
    description:
      'Connect cards, instant bank transfers, e-wallets, and regional payment methods through a single unified cashier. Smart cascading rules route each deposit to your highest-converting approved PSP based on geo, currency, and ticket size.',
    image: '/assets/features/igaming-payment-integration.webp',
    alt: 'Global Fiat and Local iGaming Payment Gateway Cashier Interface',
  },
  {
    id: 'crypto-payment-gateway',
    label: 'Crypto Payment Gateway',
    icon: 'wallet',
    title: 'Crypto Casino Payment Gateway & Instant Web3 Settlements',
    description:
      'Accept Bitcoin, Ethereum, USDT, USDC, and multi-chain deposits with automated address generation, network confirmation tracking, real-time FX conversion into your PAM ledger, and configurable withdrawal approval rules.',
    image: '/assets/features/crypto-payments-banner.webp',
    alt: 'Crypto Casino Payment Gateway and Multi-Chain Wallet Settlements',
  },
  {
    id: 'multi-currency-wallet',
    label: 'Multi-Currency Wallet',
    icon: 'layers',
    title: 'Multi-Currency Wallet Integration & Fixed-Point Ledger',
    description:
      'Engineered for zero-drift financial accuracy across fiat and digital currencies. Supports simultaneous player wallets, bonus-locked balances, seamless game-aggregator callbacks, and instant internal transfers.',
    image: '/assets/features/sweepstakes-dual-currency-wallet-system.webp',
    alt: 'Multi-Currency iGaming Wallet Integration and Ledger Architecture',
  },
  {
    id: 'reconciliation-risk',
    label: 'Reconciliation & Risk',
    icon: 'shield',
    title: 'Automated Gambling Payment Processing Reconciliation',
    description:
      'Eliminate manual spreadsheet matching with real-time webhook auditing, idempotent retry handling, payout review queues, velocity thresholds, and AML/KYC triggers built directly into your back office.',
    image: '/assets/features/igaming-financial-reconciliation-auto-invoices.webp',
    alt: 'Automated iGaming Payment Reconciliation and Financial Reporting Dashboard',
  },
];

const FEATURE_ITEMS: SolutionFeatureCard[] = [
  {
    id: 1,
    icon: 'zap',
    title: 'Cascading & Smart PSP Routing',
    description:
      'Automatically route deposits across multiple payment gateway providers for iGaming products based on country, currency, BIN, and processor uptime to maximize approval rates.',
  },
  {
    id: 2,
    icon: 'wallet',
    title: 'Multi-Currency Wallet Integration',
    description:
      'Maintain isolated fiat, crypto, or dual-currency balances per player with atomic double-entry ledger writes and real-time balance locking during active bets.',
  },
  {
    id: 3,
    icon: 'code',
    title: 'Unified iGaming Payment API Integration',
    description:
      'Standardized REST and webhook adapter layer so adding new regional PSPs or crypto processors never requires rewriting your frontend cashier or core PAM.',
  },
  {
    id: 4,
    icon: 'shield',
    title: 'Deposit & Payout Fraud Controls',
    description:
      'Enforce configurable velocity limits, card-to-payout matching, AML threshold alerts, and KYC verification gates before high-value withdrawals are released.',
  },
  {
    id: 5,
    icon: 'activity',
    title: 'Automated Webhook Reconciliation',
    description:
      'Cryptographically signed callbacks, idempotency keys, and automated settlement matching prevent duplicate credits and keep finance teams audit-ready.',
  },
  {
    id: 6,
    icon: 'chart',
    title: 'Cashier Conversion Analytics',
    description:
      'Track deposit acceptance rates, drop-off points, average processing times, and PSP fees by market in real time to optimize your payment mix.',
  },
];

const ARCHITECTURE_STEPS: StepItem[] = [
  {
    id: 1,
    title: 'Audit Target Markets & PSPs',
    text: 'We review your target jurisdictions, player currencies, and approved payment service providers across fiat cards, local bank rails, and crypto gateways.',
  },
  {
    id: 2,
    title: 'Configure Cashier & Routing Rules',
    text: 'Define geo-targeted payment method visibility, min/max deposit limits, cascading fallback order, and bonus-eligibility triggers in the admin panel.',
  },
  {
    id: 3,
    title: 'Integrate Payment Gateway APIs',
    text: 'Our engineers connect each PSP adapter using signed webhooks, hosted/embedded checkout flows, and strict idempotency protection.',
  },
  {
    id: 4,
    title: 'Connect Multi-Currency PAM Ledger',
    text: 'Synchronize deposits, withdrawals, rollbacks, and FX conversions directly with your casino or sportsbook wallet ledger.',
  },
  {
    id: 5,
    title: 'Sandbox & Exception Testing',
    text: 'Test successful deposits, declined cards, pending bank transfers, partial crypto confirmations, and payout retries end to end.',
  },
  {
    id: 6,
    title: 'Go-Live & Ongoing PSP Scaling',
    text: 'Launch with real-time monitoring and add new regional payment gateways or sportsbook payment solutions as your brand expands.',
  },
];

const COMPARISON_CARDS: SolutionComparisonCard[] = [
  {
    title: 'Unified Cashier Integration',
    description:
      'Add a conversion-optimized fiat and local payment cashier to your existing casino or sportsbook platform.',
    bullets: [
      'Standardized iGaming payment API integration',
      'Geo-targeted payment method ordering',
      'Signed webhooks & idempotent callbacks',
      'Automated deposit & payout status tracking',
    ],
    ctaText: 'Discuss Cashier Setup',
    ariaLabel: 'Inquire about Unified Cashier Integration',
  },
  {
    title: 'Full Multi-Currency & Crypto Suite',
    featured: true,
    description:
      'Complete casino payment software combining fiat PSPs, crypto casino payment gateway rails, and PAM wallet ledgers.',
    bullets: [
      'Cascading smart routing across multiple PSPs',
      'BTC, ETH, USDT & USDC automated wallets',
      'Real-time FX & double-entry PAM ledger',
      'KYC-gated withdrawal & AML risk queues',
    ],
    ctaText: 'Request Payment Architecture Demo',
    ariaLabel: 'Request Full Multi-Currency and Crypto Payment Suite Demo',
  },
  {
    title: 'Custom Payment Orchestration',
    description:
      'Bespoke payment gateway engineering for multi-brand operators and high-volume sportsbook networks.',
    bullets: [
      'Custom local bank & mobile money adapters',
      'Multi-brand settlement & fee reporting',
      'Dedicated SLA & security hardening',
      'Full Git repository & IP ownership options',
    ],
    ctaText: 'Scope Custom Integration',
    ariaLabel: 'Scope Custom Payment Orchestration',
  },
];

const DISCOVER_ITEMS: SolutionDiscoverConfigItem[] = [
  {
    id: 1,
    title: 'Crypto Casino Software',
    description:
      'Explore our complete cryptocurrency casino and sportsbook platform with native Web3 and multi-chain wallet support.',
    icon: 'wallet',
    link: '/crypto-casino-software',
    span: 2,
  },
  {
    id: 2,
    title: 'Online Casino Platform Software',
    description:
      'See how our modular PAM engine, bonus studio, and back office connect seamlessly with your payment gateways.',
    icon: 'dashboard',
    link: '/online-casino-platform-software',
    span: 2,
  },
  {
    id: 3,
    title: 'Sportsbook Software Provider',
    description:
      'Pair high-concurrency live betting with instant sportsbook payment solutions and automated payout workflows.',
    icon: 'activity',
    link: '/sportsbook-software',
    span: 2,
  },
  {
    id: 4,
    title: 'Casino Aggregator API',
    description:
      'Connect 20,000+ games via seamless or transfer wallet APIs synced directly with your multi-currency cashier.',
    icon: 'gamepad',
    link: '/casino-aggregator-api-solution',
    span: 2,
  },
  {
    id: 5,
    title: 'Sweepstakes Casino Software',
    description:
      'Dual-currency Gold Coins purchase flows and KYC-verified Sweeps Coins prize redemption queues.',
    icon: 'sparkles',
    link: '/sweepstakes-casino-software',
    span: 2,
  },
  {
    id: 6,
    title: 'Payment Architecture Guide',
    description:
      'Read our technical breakdown on cards, digital wallets, prize redemptions, and payment security.',
    icon: 'code',
    link: '/blog/sweepstakes-casino-payments',
    span: 2,
  },
];

export default function IgamingPaymentSolutionsClient() {
  return (
    <SolutionDetailLayout
      breadcrumbLabel="iGaming Payment Solutions"
      heroTitle="iGaming Payment Solutions & Gateway Integration"
      heroDescription="Enterprise iGaming payment solutions engineered for global casino, sportsbook, and sweepstakes operators. Connect fiat cards, local bank rails, and crypto casino payment gateways through one unified multi-currency wallet integration."
      tabsAriaLabel="Core iGaming Payment & Wallet Modules"
      tabs={TABS}
      featuresSection={{
        title: 'Complete Casino Payment Software & Orchestration',
        subtitle:
          'Maximize deposit acceptance rates and automate payout reconciliation with our modular iGaming payment gateway and wallet architecture.',
        ctaText: 'Discuss Payment Integration',
        items: FEATURE_ITEMS,
      }}
      stepsSection={{
        sectionId: 'payment-architecture',
        title: 'How iGaming Payment API Integration Works',
        subtitle:
          'A structured 6-stage engineering workflow connecting your approved payment service providers to a resilient, audit-ready wallet ledger.',
        ctaText: 'Schedule Technical Discovery',
        steps: ARCHITECTURE_STEPS,
      }}
      comparisonSection={{
        sectionId: 'packages',
        title: 'iGaming Payment Integration Packages',
        subtitle:
          'Choose a modular cashier integration, a full fiat-and-crypto wallet suite, or bespoke multi-brand payment orchestration.',
        cards: COMPARISON_CARDS,
      }}
      discoverSection={{
        title: 'Explore Related Platform & Wallet Solutions',
        subtitle:
          'Connect your payment infrastructure seamlessly with Kvaornux casino, sportsbook, aggregator, and sweepstakes platforms.',
        items: DISCOVER_ITEMS,
      }}
      faqData={IGAMING_PAYMENT_FAQS}
      contactCategory="Payment Solutions"
    />
  );
}
