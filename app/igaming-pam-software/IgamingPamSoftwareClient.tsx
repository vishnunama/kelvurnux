'use client';

import React from 'react';
import SolutionDetailLayout, {
  SolutionTabItem,
  SolutionFeatureCard,
  SolutionComparisonCard,
  SolutionDiscoverConfigItem,
} from '@/src/components/solutions/SolutionDetailLayout';
import { StepItem } from '@/src/components/stepssection/StepsSection';
import { IGAMING_PAM_FAQS } from './faqData';

const TABS: SolutionTabItem[] = [
  {
    id: 'pam-core',
    label: 'PAM Core & Identity',
    icon: 'users',
    title: 'Modular Player Account Management System (PAM) Core',
    description:
      'Centralize player registration, 2FA/biometric authentication, session management, segmentation, and jurisdiction-specific KYC/AML rules inside a high-concurrency iGaming PAM platform.',
    image: '/assets/features/all-in-one-igaming-platform-solutions.webp',
    alt: 'Modular iGaming PAM Software and Player Account Management Dashboard',
  },
  {
    id: 'pam-wallet',
    label: 'Integrated Wallet Ledger',
    icon: 'wallet',
    title: 'Atomic Multi-Currency Fiat & Crypto iGaming PAM Wallet',
    description:
      'Double-entry financial ledger supporting simultaneous fiat and crypto balances, bonus-locked funds, seamless game-aggregator callbacks, and transfer wallet modes with zero rounding drift.',
    image: '/assets/features/igaming-payment-integration.webp',
    alt: 'Integrated Multi-Currency Fiat and Crypto PAM Wallet Ledger',
  },
  {
    id: 'back-office',
    label: 'Back Office & Reporting',
    icon: 'dashboard',
    title: 'Real-Time iGaming Back Office Software & Casino Reporting',
    description:
      'Command player accounts, live GGR/NGR analytics, problem-round resolvers, payout approval queues, and granular staff RBAC permissions from one unified iGaming back office software suite.',
    image: '/assets/features/igaming-financial-reconciliation-auto-invoices.webp',
    alt: 'iGaming Back Office Software and Real-Time Casino Reporting Dashboard',
  },
  {
    id: 'multi-brand',
    label: 'Multi-Brand & APIs',
    icon: 'layers',
    title: 'Multi-Brand Casino Platform & Open API Ecosystem',
    description:
      'Operate multiple casino and sportsbook brands from one shared PAM core—each with independent frontends, currencies, payment mixes, CRM triggers, and third-party API integrations.',
    image: '/assets/features/casino-game-providers-api-aggregator.webp',
    alt: 'Multi-Brand Casino Platform and Open PAM API Architecture',
  },
];

const FEATURE_ITEMS: SolutionFeatureCard[] = [
  {
    id: 1,
    icon: 'users',
    title: 'Complete Player Lifecycle Control',
    description:
      'Manage onboarding, profile verification, player tagging, VIP tiers, and session security from one unified player account management system.',
  },
  {
    id: 2,
    icon: 'wallet',
    title: 'Integrated Wallet & Bonus Sync',
    description:
      'Keep cash balances, bonus funds, wagering progress, and multi-currency FX conversions synchronized atomically across casino and sportsbook.',
  },
  {
    id: 3,
    icon: 'dashboard',
    title: 'iGaming Back Office Software',
    description:
      'Real-time operator console for player lookups, manual adjustments with audit trails, payout queues, and role-based staff access.',
  },
  {
    id: 4,
    icon: 'chart',
    title: 'Casino Reporting Software',
    description:
      'Live GGR, NGR, deposit-to-withdrawal ratios, cohort LTV, and provider settlement reports ready for finance and compliance teams.',
  },
  {
    id: 5,
    icon: 'layers',
    title: 'Multi-Brand Casino Platform',
    description:
      'Launch and manage multiple regional brands or skins on one PAM infrastructure while isolating player databases and reporting per brand.',
  },
  {
    id: 6,
    icon: 'code',
    title: 'API-First Integration Layer',
    description:
      'Connect external casino aggregators, sportsbook feeds, payment gateways, KYC vendors, and affiliate platforms via clean REST/WebSocket APIs.',
  },
];

const ARCHITECTURE_STEPS: StepItem[] = [
  {
    id: 1,
    title: 'Scope Brands, Currencies & Markets',
    text: 'Define your target jurisdictions, fiat/crypto currencies, KYC tiers, and multi-brand architecture requirements.',
  },
  {
    id: 2,
    title: 'Deploy Core PAM & Wallet Ledger',
    text: 'Provision the player account management system, double-entry wallet engine, and role-based back-office environment.',
  },
  {
    id: 3,
    title: 'Connect Games, Sportsbook & Payments',
    text: 'Link your casino game aggregator, sportsbook API, and fiat/crypto payment gateways to the central PAM wallet.',
  },
  {
    id: 4,
    title: 'Configure Bonus, CRM & Risk Rules',
    text: 'Activate wagering rules, CRM webhooks, affiliate attribution, geolocation, and responsible gaming limits.',
  },
  {
    id: 5,
    title: 'Load & Reconciliation Testing',
    text: 'Validate high-concurrency bet/win callbacks, rollback idempotency, and GGR/NGR reporting accuracy in staging.',
  },
  {
    id: 6,
    title: 'Launch & Scale Operations',
    text: 'Go live with real-time monitoring, ongoing technical support, and full source-code ownership options.',
  },
];

const COMPARISON_CARDS: SolutionComparisonCard[] = [
  {
    title: 'Modular PAM Core',
    description:
      'License or deploy our core player account management system and wallet ledger to power your custom frontend.',
    bullets: [
      'Player auth, profiles & segmentation',
      'Atomic multi-currency fiat & crypto wallet',
      'Open REST & WebSocket integration APIs',
      'Core iGaming back office software',
    ],
    ctaText: 'Discuss PAM Core',
    ariaLabel: 'Discuss Modular PAM Core',
  },
  {
    title: 'Full PAM + Integrated Ecosystem',
    featured: true,
    description:
      'Complete iGaming PAM solution pre-integrated with game aggregation, payments, bonus studio, CRM, and fraud controls.',
    bullets: [
      'Unified casino & sportsbook wallet',
      'Built-in bonus, CRM & affiliate modules',
      'KYC, geolocation & responsible gaming tools',
      'Turnkey source-code options available',
    ],
    ctaText: 'Request PAM Demo',
    ariaLabel: 'Request Full PAM and Integrated Ecosystem Demo',
  },
  {
    title: 'Multi-Brand Enterprise PAM',
    description:
      'Bespoke multi-brand casino platform engineering for operator groups scaling across multiple regulated markets.',
    bullets: [
      'Multi-tenant brand & skin isolation',
      'Custom regulatory & tax reporting',
      'Dedicated high-availability cloud setup',
      'Full Git repository & IP handover options',
    ],
    ctaText: 'Scope Enterprise PAM',
    ariaLabel: 'Scope Multi-Brand Enterprise PAM',
  },
];

const DISCOVER_ITEMS: SolutionDiscoverConfigItem[] = [
  {
    id: 1,
    title: 'iGaming Payment Solutions',
    description:
      'Connect fiat PSPs and crypto payment gateways directly to your PAM multi-currency wallet.',
    icon: 'wallet',
    link: '/igaming-payment-solutions',
    span: 2,
  },
  {
    id: 2,
    title: 'iGaming CRM & Bonus Software',
    description:
      'Automate player retention, VIP loyalty tiers, and bonus wagering directly from PAM events.',
    icon: 'gift',
    link: '/igaming-crm-bonus-software',
    span: 2,
  },
  {
    id: 3,
    title: 'iGaming Fraud & Compliance',
    description:
      'Enforce real-time fraud detection, KYC verification, geolocation, and responsible gaming.',
    icon: 'shield',
    link: '/igaming-compliance-risk-software',
    span: 2,
  },
  {
    id: 4,
    title: 'iGaming Affiliate Software',
    description:
      'Stream real-time FTD and NGR events from your PAM into RevShare/CPA affiliate tracking.',
    icon: 'activity',
    link: '/casino-affiliate-agent-software',
    span: 2,
  },
];

export default function IgamingPamSoftwareClient() {
  return (
    <SolutionDetailLayout
      breadcrumbLabel="iGaming PAM Software"
      heroTitle="iGaming PAM Software & Player Account Management System"
      heroDescription="Power your casino or sportsbook with enterprise player account management software (PAM) and an iGaming PAM platform. As a B2B iGaming PAM provider, Kvaornux delivers player account management iGaming ledgers, multi-currency wallets, iGaming back office solutions, and casino back office software."
      tabsAriaLabel="Core iGaming PAM & Back Office Modules"
      tabs={TABS}
      featuresSection={{
        title: 'Player Account Management Software & Back Office Tools',
        subtitle:
          'Enterprise player account management platform for casino and sportsbook operators needing atomic wallet accuracy, multi-brand control, and clean API extensibility.',
        ctaText: 'Discuss PAM Architecture',
        items: FEATURE_ITEMS,
      }}
      stepsSection={{
        sectionId: 'pam-workflow',
        title: 'How Our iGaming PAM Platform Deploys',
        subtitle:
          'A structured 6-stage engineering workflow taking your player account management system from scoping to live production.',
        ctaText: 'Schedule PAM Walkthrough',
        steps: ARCHITECTURE_STEPS,
      }}
      comparisonSection={{
        sectionId: 'packages',
        title: 'iGaming PAM Software Packages',
        subtitle:
          'Choose a modular PAM core, a fully integrated casino and sportsbook PAM suite, or multi-brand enterprise architecture.',
        cards: COMPARISON_CARDS,
      }}
      discoverSection={{
        title: 'Explore Connected iGaming Platform Modules',
        subtitle:
          'Extend your PAM core with Kvaornux payments, CRM & bonus automation, fraud prevention, and affiliate tracking.',
        items: DISCOVER_ITEMS,
      }}
      faqData={IGAMING_PAM_FAQS}
      contactCategory="iGaming PAM"
    />
  );
}
