'use client';

import React from 'react';
import SolutionDetailLayout, {
  SolutionTabItem,
  SolutionFeatureCard,
  SolutionComparisonCard,
  SolutionDiscoverConfigItem,
} from '@/src/components/solutions/SolutionDetailLayout';
import { StepItem } from '@/src/components/stepssection/StepsSection';
import { CRICKET_BETTING_FAQS } from './faqData';

const TABS: SolutionTabItem[] = [
  {
    id: 'cricket-odds-api',
    label: 'Cricket Odds & Live Line API',
    icon: 'zap',
    title: 'Low-Latency Cricket Betting API & Cricket Odds API',
    description:
      'Stream real-time ball-by-ball odds, cricket live line API scores, and automated market suspensions via normalized WebSocket and REST endpoints across IPL, T20, ODI, Test matches, and global leagues.',
    image: '/assets/features/sportsbook-integration-banner.webp',
    alt: 'Cricket Betting API and Real-Time Cricket Odds API Architecture',
  },
  {
    id: 'session-fancy-markets',
    label: 'Session & Fancy Markets',
    icon: 'activity',
    title: 'Match Winner, Session Runs & Ball-by-Ball Markets',
    description:
      'Power high-engagement cricket match betting software with pre-match and in-play session overs, fancy markets, player props, fall-of-wicket lines, and instant cashout controls.',
    image: '/assets/features/all-in-one-igaming-platform-solutions.webp',
    alt: 'Cricket Match Betting Software and Session Markets Interface',
  },
  {
    id: 'risk-bookmaker',
    label: 'Risk & Agent Controls',
    icon: 'shield',
    title: 'Automated Liability Desk & Multi-Tier Agent Hierarchies',
    description:
      'Protect margins during peak tournament traffic with per-market exposure caps, dynamic bet-acceptance delays, sharp-player limits, and optional master/sub-agent credit sheets.',
    image: '/assets/features/igaming-security-risk-management-aml-kyc.webp',
    alt: 'Cricket Sportsbook Risk Management and Agent Exposure Controls',
  },
  {
    id: 'cricket-app-payments',
    label: 'Web, App & Payments',
    icon: 'wallet',
    title: 'Cricket Betting Website & App Development with Fiat/Crypto Rails',
    description:
      'Deliver fast mobile-first betting lobbies, Android APK / PWA apps, and localized fiat & crypto payment gateways backed by an atomic multi-currency PAM wallet.',
    image: '/assets/features/igaming-payment-integration.webp',
    alt: 'Cricket Betting App Development and Multi-Currency Payment Gateway',
  },
];

const FEATURE_ITEMS: SolutionFeatureCard[] = [
  {
    id: 1,
    icon: 'zap',
    title: 'Unified Cricket Betting API',
    description:
      'Connect normalized pre-match and live cricket odds feeds, match timelines, and automated settlement webhooks through one clean API.',
  },
  {
    id: 2,
    icon: 'activity',
    title: 'Ball-by-Ball & Session Betting',
    description:
      'Support over-by-over session runs, powerplay totals, player boundaries, and dynamic cashout with instant wicket/DRS suspension.',
  },
  {
    id: 3,
    icon: 'code',
    title: 'Cricket Betting App Development',
    description:
      'High-speed React/Next.js betting websites and mobile PWA/Android interfaces engineered for low-bandwidth peak match traffic.',
  },
  {
    id: 4,
    icon: 'shield',
    title: 'Real-Time Liability & Risk Desk',
    description:
      'Monitor book exposure per over and per tournament, apply configurable bet delays, and block automated arbitrage or syndicate abuse.',
  },
  {
    id: 5,
    icon: 'users',
    title: 'Direct B2C or Agent Bookie Modes',
    description:
      'Run a direct-to-player sportsbook or enable multi-tier agent/sub-agent credit hierarchies with automated settlement sheets.',
  },
  {
    id: 6,
    icon: 'wallet',
    title: 'Multi-Currency Fiat & Crypto Wallet',
    description:
      'Atomic PAM ledger supporting instant deposits, withdrawals, bonus free-bets, and seamless casino cross-play.',
  },
];

const ARCHITECTURE_STEPS: StepItem[] = [
  {
    id: 1,
    title: 'Define Markets & Feed Providers',
    text: 'Select your target cricket leagues, session/fancy market depth, and licensed official cricket odds feed providers.',
  },
  {
    id: 2,
    title: 'Integrate Cricket Betting API',
    text: 'Connect low-latency WebSocket odds streams, bet-placement validation, and automated result-grading webhooks.',
  },
  {
    id: 3,
    title: 'Build Web & Mobile Betting UI',
    text: 'Customize your branded cricket betting website and mobile app interface with fast bet-slip and live scorecard views.',
  },
  {
    id: 4,
    title: 'Configure Risk & Payment Rails',
    text: 'Set market exposure limits, bet-acceptance delays, KYC thresholds, and localized fiat/crypto payment gateways.',
  },
  {
    id: 5,
    title: 'Load & Live-Match Testing',
    text: 'Simulate peak IPL/T20 concurrency, rapid odds shifts, wicket suspensions, and settlement rollbacks in staging.',
  },
  {
    id: 6,
    title: 'Launch & Scale Tournament Traffic',
    text: 'Go live with 24/7 technical monitoring, multi-region caching, and full source-code ownership options.',
  },
];

const COMPARISON_CARDS: SolutionComparisonCard[] = [
  {
    title: 'Cricket Betting API Integration',
    description:
      'Add a normalized cricket odds API and live line feed to your existing sportsbook or casino PAM.',
    bullets: [
      'Pre-match & ball-by-ball WebSocket odds',
      'Automated settlement & rollback webhooks',
      'Seamless single-wallet PAM callbacks',
      'Wicket & DRS auto-suspension triggers',
    ],
    ctaText: 'Discuss Cricket API',
    ariaLabel: 'Discuss Cricket Betting API Integration',
  },
  {
    title: 'Turnkey Cricket Betting Software',
    featured: true,
    description:
      'Complete branded cricket betting website and mobile app with odds feeds, risk desk, PAM, and payment gateways.',
    bullets: [
      'Match, session, fancy & tournament markets',
      'Web + mobile PWA / Android app UI',
      'Automated liability & sharp-bettor controls',
      'Source-code ownership options available',
    ],
    ctaText: 'Request Cricket Platform Demo',
    ariaLabel: 'Request Turnkey Cricket Betting Software Demo',
  },
  {
    title: 'Custom Cricket Sportsbook Build',
    description:
      'Bespoke engineering by dedicated cricket betting software developers for unique exchange or high-scale setups.',
    bullets: [
      'Custom P2P back/lay or fixed-odds engine',
      'Multi-tier agent & sub-agent hierarchies',
      'Dedicated high-concurrency cloud setup',
      'Full Git repository & IP handover',
    ],
    ctaText: 'Hire Cricket Developers',
    ariaLabel: 'Hire Custom Cricket Betting Software Developers',
  },
];

const DISCOVER_ITEMS: SolutionDiscoverConfigItem[] = [
  {
    id: 1,
    title: 'Sportsbook Software Provider',
    description:
      'Explore our full multi-sport betting platform covering 80+ sports, Bet Builder, and live risk controls.',
    icon: 'activity',
    link: '/sportsbook-software',
    span: 2,
  },
  {
    id: 2,
    title: 'Sportsbook API Integration',
    description:
      'Connect Betradar, Pinnacle, Genius Sports, and esports odds feeds via sub-140ms WebSockets.',
    icon: 'zap',
    link: '/sportsbook-api-integration',
    span: 2,
  },
  {
    id: 3,
    title: 'Bookmaker & PPH Software',
    description:
      'Run multi-tier agent hierarchies, credit sheets, and retail betting POS terminals.',
    icon: 'users',
    link: '/bookmaker-software',
    span: 2,
  },
  {
    id: 4,
    title: 'iGaming Payment Solutions',
    description:
      'Pair your cricket sportsbook with localized fiat gateways, crypto rails, and smart PSP routing.',
    icon: 'wallet',
    link: '/igaming-payment-solutions',
    span: 2,
  },
];

export default function CricketBettingClient() {
  return (
    <SolutionDetailLayout
      breadcrumbLabel="Cricket Betting Software"
      heroTitle="Cricket Betting Software & Cricket Betting API"
      heroDescription="Launch high-concurrency cricket match betting software or integrate a low-latency cricket betting API and cricket odds API. Engineered by experienced cricket betting software developers for IPL, T20, ODI, and international markets with web, mobile app, and risk-desk support."
      tabsAriaLabel="Core Cricket Betting Software & API Modules"
      tabs={TABS}
      featuresSection={{
        title: 'Cricket Betting Software Development & API Capabilities',
        subtitle:
          'Everything operators need for cricket betting website development, cricket betting app development, and real-time odds distribution.',
        ctaText: 'Discuss Cricket Platform',
        items: FEATURE_ITEMS,
      }}
      stepsSection={{
        sectionId: 'cricket-workflow',
        title: 'How Cricket Betting Software Deployment Works',
        subtitle:
          'A structured 6-stage engineering workflow taking your cricket odds API, betting UI, and risk desk from scoping to live matchday traffic.',
        ctaText: 'Schedule Cricket Demo',
        steps: ARCHITECTURE_STEPS,
      }}
      comparisonSection={{
        sectionId: 'packages',
        title: 'Cricket Betting Software & API Packages',
        subtitle:
          'Choose a standalone cricket betting odds API integration, a turnkey cricket sportsbook, or a custom build.',
        cards: COMPARISON_CARDS,
      }}
      discoverSection={{
        title: 'Explore Related Sportsbook & Payment Solutions',
        subtitle:
          'Expand your cricket operation with Kvaornux multi-sport betting, agent management, and payment orchestration.',
        items: DISCOVER_ITEMS,
      }}
      faqData={CRICKET_BETTING_FAQS}
      contactCategory="Cricket Betting Software"
    />
  );
}
