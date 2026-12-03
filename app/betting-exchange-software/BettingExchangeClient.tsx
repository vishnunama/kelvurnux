'use client';

import React from 'react';
import SolutionDetailLayout, {
  SolutionTabItem,
  SolutionFeatureCard,
  SolutionComparisonCard,
  SolutionDiscoverConfigItem,
} from '@/src/components/solutions/SolutionDetailLayout';
import { StepItem } from '@/src/components/stepssection/StepsSection';
import { BETTING_EXCHANGE_FAQS } from './faqData';

const TABS: SolutionTabItem[] = [
  {
    id: 'p2p-matching',
    label: 'Back & Lay Engine',
    icon: 'zap',
    title: 'Low-Latency Back & Lay P2P Order-Matching Engine',
    description:
      'Power peer-to-peer wagering with a real-time order book, price-time priority matching, automatic partial fills, and atomic Lay-liability locking inside your PAM wallet.',
    image: '/assets/features/sportsbook-integration-banner.webp',
    alt: 'P2P Betting Exchange Software Back and Lay Order Book Interface',
  },
  {
    id: 'liquidity-bridging',
    label: 'Liquidity & Feeds',
    icon: 'activity',
    title: 'Liquidity Bridging, Market Makers & Official Sports Feeds',
    description:
      'Overcome cold-start liquidity by connecting operator-approved external liquidity pools via API alongside internal market-making controls and automated match-event suspensions.',
    image: '/assets/features/all-in-one-igaming-platform-solutions.webp',
    alt: 'Betting Exchange Liquidity Management and Live Sports Data Feeds',
  },
  {
    id: 'commission-risk',
    label: 'Commissions & Liability',
    icon: 'shield',
    title: 'Flexible Net-Winnings Commission & Lay Exposure Controls',
    description:
      'Monetize every settled market with configurable net-profit commissions, tiered VIP rates, real-time Lay exposure monitoring, and automated KYC/AML compliance queues.',
    image: '/assets/features/igaming-security-risk-management-aml-kyc.webp',
    alt: 'Betting Exchange Commission Settlement and Exposure Risk Dashboard',
  },
  {
    id: 'exchange-api',
    label: 'Betting Exchange API',
    icon: 'code',
    title: 'WebSocket Betting Exchange API & Custom Branded Frontends',
    description:
      'Expose real-time order-book depth, bet placement, cancel/replace endpoints, and seamless wallet webhooks for custom React/Next.js lobbies, mobile apps, or B2B trading clients.',
    image: '/assets/features/igaming-payment-integration.webp',
    alt: 'Betting Exchange API WebSocket Stream and Multi-Currency Wallet',
  },
];

const FEATURE_ITEMS: SolutionFeatureCard[] = [
  {
    id: 1,
    icon: 'zap',
    title: 'Back & Lay Order-Matching Core',
    description:
      'High-concurrency P2P matching engine supporting Back and Lay prices, order-book depth charts, partial fills, and instant unmatched order cancellation.',
  },
  {
    id: 2,
    icon: 'wallet',
    title: 'Atomic Lay-Liability Locking',
    description:
      'Calculates and locks exact (Odds − 1) × Stake Lay liability in real time inside the PAM wallet, preventing negative balances and settlement drift.',
  },
  {
    id: 3,
    icon: 'activity',
    title: 'Liquidity Bridging & Market Controls',
    description:
      'Integrate external liquidity feeds via API, configure automated market-suspension rules on goals or wickets, and manage custom market creation.',
  },
  {
    id: 4,
    icon: 'chart',
    title: 'Tiered Commission Engine',
    description:
      'Apply net-winnings commissions per sport, tournament, or VIP tier—delivering predictable exchange revenue without carrying bookmaker risk.',
  },
  {
    id: 5,
    icon: 'code',
    title: 'REST & WebSocket Betting Exchange API',
    description:
      'Stream live order-book updates and execute programmatic order placement or wallet callbacks through clean, documented APIs.',
  },
  {
    id: 6,
    icon: 'users',
    title: 'Multi-Tier Agent & White Label Modes',
    description:
      'Launch as a direct B2C white label betting exchange or enable master-agent and sub-agent networks with configurable commission splits.',
  },
];

const ARCHITECTURE_STEPS: StepItem[] = [
  {
    id: 1,
    title: 'Scope Exchange Markets & Deployment',
    text: 'Define target sports (cricket, football, tennis, racing), white-label vs. turnkey ownership, and your commission structure.',
  },
  {
    id: 2,
    title: 'Deploy Order-Matching & PAM Core',
    text: 'Provision the Back/Lay matching engine, atomic liability-locking wallet ledger, and role-based back-office console.',
  },
  {
    id: 3,
    title: 'Connect Data & Liquidity Feeds',
    text: 'Integrate your licensed sports data feeds and approved liquidity networks with automated market-suspension triggers.',
  },
  {
    id: 4,
    title: 'Customize Exchange UI & Mobile UX',
    text: 'Brand your order-book interface, quick-bet slips, cashout views, and mobile PWA/web layouts.',
  },
  {
    id: 5,
    title: 'Test Partial Fills & Edge Cases',
    text: 'Validate high-concurrency Back/Lay matching, partial fills, voided markets, and commission settlement in staging.',
  },
  {
    id: 6,
    title: 'Launch & Scale Liquidity',
    text: 'Go live with real-time exposure monitoring, fiat/crypto payment gateways, and ongoing engineering support.',
  },
];

const COMPARISON_CARDS: SolutionComparisonCard[] = [
  {
    title: 'White Label Betting Exchange',
    description:
      'Launch a branded white label sports betting exchange software platform quickly on proven matching infrastructure.',
    bullets: [
      'Pre-built Back & Lay order-book UI',
      'Configurable net-winnings commission rules',
      'Integrated fiat & crypto payment gateways',
      'Optional casino & live-dealer cross-sell',
    ],
    ctaText: 'Discuss White Label Exchange',
    ariaLabel: 'Discuss White Label Betting Exchange Software',
  },
  {
    title: 'Turnkey Betting Exchange Platform',
    featured: true,
    description:
      'Complete turnkey P2P betting exchange software with full back-office autonomy and source-code options.',
    bullets: [
      'Full Back/Lay matching engine & PAM ledger',
      'API bridging for external liquidity & odds feeds',
      'Multi-tier agent & affiliate commission support',
      'Source-code ownership options under agreement',
    ],
    ctaText: 'Request Exchange Demo',
    ariaLabel: 'Request Turnkey Betting Exchange Platform Demo',
  },
  {
    title: 'Custom Exchange & API Build',
    description:
      'Bespoke sports betting exchange software development for proprietary order books, trading APIs, and high-scale operators.',
    bullets: [
      'Custom matching rules & market types',
      'Dedicated REST & WebSocket betting exchange API',
      'High-availability multi-region cloud setup',
      'Full Git repository & IP handover',
    ],
    ctaText: 'Scope Custom Exchange',
    ariaLabel: 'Scope Custom Betting Exchange Software Development',
  },
];

const DISCOVER_ITEMS: SolutionDiscoverConfigItem[] = [
  {
    id: 1,
    title: 'Cricket Betting Software & API',
    description:
      'Pair your exchange with dedicated ball-by-ball cricket markets, IPL/T20 feeds, and session odds.',
    icon: 'zap',
    link: '/cricket-betting-software',
    span: 2,
  },
  {
    id: 2,
    title: 'Sportsbook Software Provider',
    description:
      'Offer a hybrid model combining traditional fixed-odds sportsbook markets alongside your P2P exchange.',
    icon: 'activity',
    link: '/sportsbook-software',
    span: 2,
  },
  {
    id: 3,
    title: 'Bookmaker & PPH Software',
    description:
      'Manage multi-tier agent hierarchies, credit sheets, and localized commission settlements.',
    icon: 'users',
    link: '/bookmaker-software',
    span: 2,
  },
  {
    id: 4,
    title: 'iGaming Payment Solutions',
    description:
      'Connect fiat cards, local bank rails, and crypto gateways with automated payout reconciliation.',
    icon: 'wallet',
    link: '/igaming-payment-solutions',
    span: 2,
  },
];

export default function BettingExchangeClient() {
  return (
    <SolutionDetailLayout
      breadcrumbLabel="Betting Exchange Software"
      heroTitle="Sports Betting Exchange Software & P2P Platform Provider"
      heroDescription="Launch a peer-to-peer betting exchange platform with our enterprise betting exchange software. As a B2B betting exchange software provider, Kvaornux delivers Back and Lay order-book matching, atomic Lay-liability locking, white label betting exchange setups, and real-time betting exchange APIs."
      tabsAriaLabel="Core Betting Exchange Software Modules"
      tabs={TABS}
      featuresSection={{
        title: 'Betting Exchange Software Development Capabilities',
        subtitle:
          'Everything operators need to run a transparent P2P marketplace—from sub-second Back/Lay matching and partial fills to tiered commission settlement.',
        ctaText: 'Discuss Exchange Platform',
        items: FEATURE_ITEMS,
      }}
      stepsSection={{
        sectionId: 'exchange-workflow',
        title: 'How Betting Exchange Software Deployment Works',
        subtitle:
          'A structured 6-stage engineering workflow taking your P2P order book, liquidity feeds, and commission engine from scoping to live launch.',
        ctaText: 'Schedule Exchange Demo',
        steps: ARCHITECTURE_STEPS,
      }}
      comparisonSection={{
        sectionId: 'packages',
        title: 'Betting Exchange Software Packages',
        subtitle:
          'Choose white label sports betting exchange software, a turnkey exchange platform, or custom P2P exchange development.',
        cards: COMPARISON_CARDS,
      }}
      discoverSection={{
        title: 'Explore Related Sportsbook & Liquidity Solutions',
        subtitle:
          'Combine P2P exchange wagering with Kvaornux cricket feeds, fixed-odds sportsbooks, agent systems, and payments.',
        items: DISCOVER_ITEMS,
      }}
      faqData={BETTING_EXCHANGE_FAQS}
      contactCategory="Betting Exchange Software"
    />
  );
}
