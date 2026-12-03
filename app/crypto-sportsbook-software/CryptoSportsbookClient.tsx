'use client';

import React from 'react';
import SolutionDetailLayout, {
  SolutionTabItem,
  SolutionFeatureCard,
  SolutionComparisonCard,
  SolutionDiscoverConfigItem,
} from '@/src/components/solutions/SolutionDetailLayout';
import { StepItem } from '@/src/components/stepssection/StepsSection';
import { CRYPTO_SPORTSBOOK_FAQS } from './faqData';

const TABS: SolutionTabItem[] = [
  {
    id: 'crypto-betting-engine',
    label: 'Sports & Esports Odds',
    icon: 'zap',
    title: 'Real-Time Crypto Sportsbook Software & Live In-Play Odds',
    description:
      'Deliver pre-match and live betting across 80+ sports and esports with sub-140ms WebSocket odds updates, Same-Game Bet Builder, partial/full cashout, and instant crypto wager settlement.',
    image: '/assets/features/crypto-casino-sportsbook-banner.webp',
    alt: 'Crypto Sportsbook Software and Live In-Play Odds Interface',
  },
  {
    id: 'crypto-wallet-ledger',
    label: '8-Decimal Crypto PAM',
    icon: 'wallet',
    title: 'High-Precision Bitcoin & Multi-Chain Sportsbook Wallet',
    description:
      'Process BTC, ETH, USDT, USDC, and multi-chain deposits with automated address generation, confirmation tracking, and 8-decimal fixed-point PAM accounting that eliminates parlay rounding drift.',
    image: '/assets/features/crypto-payments-banner.webp',
    alt: 'Bitcoin Sportsbook Software and Multi-Chain Crypto Wallet Ledger',
  },
  {
    id: 'risk-compliance',
    label: 'Risk & AML Controls',
    icon: 'shield',
    title: 'Automated Liability Desk, AML Screening & Tiered KYC',
    description:
      'Protect sportsbook margins with real-time market exposure limits, sharp-bettor profiling, automated withdrawal thresholds, and configurable AML/KYC compliance workflows.',
    image: '/assets/features/igaming-security-risk-management-aml-kyc.webp',
    alt: 'Crypto Sportsbook Risk Management and AML KYC Controls',
  },
  {
    id: 'web3-ux',
    label: 'Web3 & White Label UI',
    icon: 'code',
    title: 'White Label Crypto Sportsbook Platform & Web3 Logins',
    description:
      'Launch a dark-luxury React/Next.js betting frontend with optional Web3 wallet sign-in, mobile PWA responsiveness, free-bet promos, and unified crypto casino cross-play.',
    image: '/assets/features/crypto-branding-banner.webp',
    alt: 'White Label Crypto Sportsbook Platform and Web3 Frontend',
  },
];

const FEATURE_ITEMS: SolutionFeatureCard[] = [
  {
    id: 1,
    icon: 'wallet',
    title: 'Multi-Chain Crypto Cashier',
    description:
      'Support BTC, ETH, USDT, USDC, and network-specific rails with automated deposit detection, withdrawal queues, and optional fiat on-ramps.',
  },
  {
    id: 2,
    icon: 'zap',
    title: 'Sub-140ms Live Odds & Bet Builder',
    description:
      'Stream official pre-match and in-play odds across football, basketball, cricket, tennis, UFC, and esports with instant bet-slip confirmation.',
  },
  {
    id: 3,
    icon: 'layers',
    title: 'Unified Sportsbook & Casino PAM',
    description:
      'One crypto wallet powers sports betting, slots, live dealer tables, and provably fair crash games with real-time bonus tracking.',
  },
  {
    id: 4,
    icon: 'shield',
    title: 'Automated Risk & Sharp Defense',
    description:
      'Track exposure per fixture, apply dynamic stake caps and bet delays, and flag syndicate or arbitrage betting patterns automatically.',
  },
  {
    id: 5,
    icon: 'lock',
    title: 'Configurable KYC & AML Triggers',
    description:
      'Set jurisdiction-specific verification rules, wallet screening hooks, and payout approval thresholds inside your back office.',
  },
  {
    id: 6,
    icon: 'code',
    title: 'White Label, Turnkey & Source Code',
    description:
      'Start fast on a white label crypto sportsbook platform or own the complete codebase with our turnkey and custom builds.',
  },
];

const ARCHITECTURE_STEPS: StepItem[] = [
  {
    id: 1,
    title: 'Define Sports, Coins & Model',
    text: 'Select white-label, turnkey, or custom deployment, target sports/esports feeds, and your supported cryptocurrencies.',
  },
  {
    id: 2,
    title: 'Connect Crypto Payment Gateways',
    text: 'Integrate your approved crypto processors, hot/cold wallet workflows, and 8-decimal PAM ledger accounting.',
  },
  {
    id: 3,
    title: 'Integrate Live Odds & Risk Desk',
    text: 'Wire official pre-match and in-play odds feeds with automated liability limits and settlement webhooks.',
  },
  {
    id: 4,
    title: 'Customize Brand & Web3 UX',
    text: 'Apply your brand design, dark/light theme, optional Web3 wallet login, and mobile-first bet-slip navigation.',
  },
  {
    id: 5,
    title: 'Test Deposits, Odds & Payouts',
    text: 'Verify blockchain confirmations, parlay settlements, cashouts, and AML/KYC triggers end to end in staging.',
  },
  {
    id: 6,
    title: 'Launch & Scale Globally',
    text: 'Go live with 24/7 technical monitoring, multi-currency reporting, and ongoing sportsbook engineering support.',
  },
];

const COMPARISON_CARDS: SolutionComparisonCard[] = [
  {
    title: 'White Label Crypto Sportsbook',
    description:
      'Fastest path to market with a branded white label crypto sportsbook platform on proven infrastructure.',
    bullets: [
      'Pre-integrated 80+ sports & esports feeds',
      'BTC, ETH, USDT & multi-chain cashier',
      'Automated risk desk & free-bet promos',
      'Optional crypto casino cross-sell',
    ],
    ctaText: 'Discuss White Label Crypto',
    ariaLabel: 'Discuss White Label Crypto Sportsbook Platform',
  },
  {
    title: 'Turnkey Crypto Sportsbook & Casino',
    featured: true,
    description:
      'Complete turnkey Bitcoin sportsbook software and casino platform with full autonomy and source-code options.',
    bullets: [
      'Unified sportsbook + 20,000+ casino games',
      '8-decimal fixed-point PAM ledger',
      'Configurable AML/KYC & risk rules',
      'Turnkey source-code ownership options',
    ],
    ctaText: 'Request Crypto Sportsbook Demo',
    ariaLabel: 'Request Turnkey Crypto Sportsbook Demo',
  },
  {
    title: 'Custom Blockchain Sportsbook',
    description:
      'Bespoke blockchain sports betting software engineered for Web3 ecosystems, custom tokens, and proprietary UX.',
    bullets: [
      'Web3 wallet auth & custom token support',
      'Custom odds-feed & P2P exchange adapters',
      'Dedicated high-concurrency cloud setup',
      'Full Git repository & IP handover',
    ],
    ctaText: 'Scope Custom Build',
    ariaLabel: 'Scope Custom Blockchain Sports Betting Software',
  },
];

const DISCOVER_ITEMS: SolutionDiscoverConfigItem[] = [
  {
    id: 1,
    title: 'Crypto Casino Software',
    description:
      'Pair your crypto sportsbook with Bitcoin slots, live dealer tables, and provably fair crash originals.',
    icon: 'wallet',
    link: '/crypto-casino-software',
    span: 2,
  },
  {
    id: 2,
    title: 'Sportsbook Software Provider',
    description:
      'Explore our full multi-sport betting engine, Bet Builder, cashout, and liability controls.',
    icon: 'activity',
    link: '/sportsbook-software',
    span: 2,
  },
  {
    id: 3,
    title: 'iGaming Payment Solutions',
    description:
      'Combine crypto payment gateways with fiat cards, local bank rails, and smart PSP routing.',
    icon: 'layers',
    link: '/igaming-payment-solutions',
    span: 2,
  },
  {
    id: 4,
    title: 'Multi-Currency Crypto Case Study',
    description:
      'See how Kvaornux engineered an 8-decimal crypto and fiat platform with automated AML triggers.',
    icon: 'code',
    link: '/igaming-case-studies/multi-currency-crypto-casino-platform',
    span: 2,
  },
];

export default function CryptoSportsbookClient() {
  return (
    <SolutionDetailLayout
      breadcrumbLabel="Crypto Sportsbook Software"
      heroTitle="Crypto Sportsbook Software & White Label Bitcoin Betting Platform"
      heroDescription="Launch a high-concurrency crypto betting brand with enterprise crypto sportsbook software and Bitcoin sportsbook software. As a white label crypto sportsbook provider and blockchain sports betting software engineering partner, Kvaornux delivers live odds across 80+ sports, 8-decimal PAM wallets, and automated risk controls."
      tabsAriaLabel="Core Crypto Sportsbook Software Modules"
      tabs={TABS}
      featuresSection={{
        title: 'Crypto Sports Betting Software Provider Capabilities',
        subtitle:
          'Everything operators need to launch a white label crypto sportsbook platform or custom blockchain sportsbook with unified casino cross-play.',
        ctaText: 'Discuss Crypto Sportsbook',
        items: FEATURE_ITEMS,
      }}
      stepsSection={{
        sectionId: 'crypto-sportsbook-workflow',
        title: 'How Crypto Sportsbook Deployment Works',
        subtitle:
          'A structured 6-stage engineering workflow taking your crypto gateways, live odds feeds, and risk desk from scoping to production.',
        ctaText: 'Schedule Crypto Sportsbook Demo',
        steps: ARCHITECTURE_STEPS,
      }}
      comparisonSection={{
        sectionId: 'packages',
        title: 'Crypto Sportsbook Software Packages',
        subtitle:
          'Choose a white label crypto sportsbook, a turnkey crypto sportsbook and casino suite, or custom blockchain sportsbook development.',
        cards: COMPARISON_CARDS,
      }}
      discoverSection={{
        title: 'Explore Related Crypto & Sportsbook Solutions',
        subtitle:
          'Connect your crypto sportsbook seamlessly with Kvaornux crypto casino, payment orchestration, and live odds APIs.',
        items: DISCOVER_ITEMS,
      }}
      faqData={CRYPTO_SPORTSBOOK_FAQS}
      contactCategory="Crypto Sportsbook"
    />
  );
}
