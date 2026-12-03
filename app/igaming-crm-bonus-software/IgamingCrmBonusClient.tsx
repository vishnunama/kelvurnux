'use client';

import React from 'react';
import SolutionDetailLayout, {
  SolutionTabItem,
  SolutionFeatureCard,
  SolutionComparisonCard,
  SolutionDiscoverConfigItem,
} from '@/src/components/solutions/SolutionDetailLayout';
import { StepItem } from '@/src/components/stepssection/StepsSection';
import { CRM_BONUS_FAQS } from './faqData';

const TABS: SolutionTabItem[] = [
  {
    id: 'igaming-crm',
    label: 'iGaming CRM & Segmentation',
    icon: 'users',
    title: 'Real-Time iGaming CRM Software & Lifecycle Automation',
    description:
      'Segment players by deposit velocity, preferred game vertical, churn risk, and VIP tier. Trigger automated onboarding, reactivation, and birthday campaigns via email, SMS, push, and onsite messaging.',
    image: '/assets/features/casino-promotions-jackpots-tournaments-free-spins.webp',
    alt: 'iGaming CRM Software and Automated Player Retention Journeys',
  },
  {
    id: 'bonus-management',
    label: 'Bonus Management System',
    icon: 'gift',
    title: 'Flexible Casino Bonus Management System & Wagering Engine',
    description:
      'Launch deposit matches, free spins, lossless cashback, and sportsbook free bets with granular game-weighting, max-bet enforcement, and real-time bonus-to-cash conversion tracking.',
    image: '/assets/features/all-in-one-igaming-platform-solutions.webp',
    alt: 'Casino Bonus Management System and Wagering Rules Engine',
  },
  {
    id: 'tournaments-vip',
    label: 'VIP & Tournaments',
    icon: 'crown',
    title: 'Multi-Tier VIP Loyalty, Cashback & Network Tournaments',
    description:
      'Drive long-term LTV with tiered rakeback, level-up rewards, automated VIP manager alerts, and real-time slot or live-casino leaderboard tournaments.',
    image: '/assets/features/comprehensive-casino-platform-features-roulette-dice.webp',
    alt: 'VIP Loyalty Tiers and Casino Leaderboard Tournaments',
  },
  {
    id: 'analytics-attribution',
    label: 'Campaign Analytics',
    icon: 'chart',
    title: 'Bonus ROI, Cohort Retention & NGR Attribution',
    description:
      'Measure true campaign profitability with net-gaming-revenue (NGR) attribution, bonus-cost ratios, cohort retention curves, and automated responsible-gaming suppression.',
    image: '/assets/features/igaming-financial-reconciliation-auto-invoices.webp',
    alt: 'iGaming CRM Campaign ROI and Retention Analytics',
  },
];

const FEATURE_ITEMS: SolutionFeatureCard[] = [
  {
    id: 1,
    icon: 'users',
    title: 'Event-Driven Player Segmentation',
    description:
      'Build dynamic player cohorts updated in real time from PAM deposits, wagers, session length, and churn indicators.',
  },
  {
    id: 2,
    icon: 'gift',
    title: 'Casino Bonus Management System',
    description:
      'Configure welcome packages, reload bonuses, free spins, and promo codes with per-game wagering contribution rules.',
  },
  {
    id: 3,
    icon: 'crown',
    title: 'Automated VIP & Loyalty Tiers',
    description:
      'Reward high-value players automatically with rakeback, cashback, custom tier perks, and VIP host notifications.',
  },
  {
    id: 4,
    icon: 'sparkles',
    title: 'Tournaments & Gamification',
    description:
      'Run timed leaderboard races, prize drops, and achievement missions across slots, crash games, and live tables.',
  },
  {
    id: 5,
    icon: 'shield',
    title: 'Bonus-Abuse & RG Safeguards',
    description:
      'Automatically exclude flagged, bonus-restricted, or self-excluded accounts from promotional triggers and CRM sends.',
  },
  {
    id: 6,
    icon: 'chart',
    title: 'Real-Time Bonus Cost & NGR Tracking',
    description:
      'Track bonus liability, wagering completion rates, and incremental NGR per campaign directly in your back office.',
  },
];

const ARCHITECTURE_STEPS: StepItem[] = [
  {
    id: 1,
    title: 'Map Player Lifecycle & Bonus Rules',
    text: 'Define your onboarding, deposit, VIP, and reactivation journeys alongside wagering and game-contribution policies.',
  },
  {
    id: 2,
    title: 'Connect PAM & Aggregator Events',
    text: 'Stream real-time registration, deposit, bet, and settlement events from your PAM into the CRM segmentation engine.',
  },
  {
    id: 3,
    title: 'Configure Channels & Templates',
    text: 'Connect your email, SMS, push, and onsite notification providers with localized multi-currency templates.',
  },
  {
    id: 4,
    title: 'Set Bonus & Risk Guardrails',
    text: 'Apply max-bet caps, stackability rules, and responsible gaming exclusions before activating live campaigns.',
  },
  {
    id: 5,
    title: 'Test Wagering & Payout Flows',
    text: 'Verify bonus crediting, wagering progress bars, expiration, and cash conversion in staging.',
  },
  {
    id: 6,
    title: 'Launch & Optimize Retention',
    text: 'Monitor cohort retention and NGR impact in real time and refine bonus structures by market.',
  },
];

const COMPARISON_CARDS: SolutionComparisonCard[] = [
  {
    title: 'Core Bonus Engine',
    description:
      'Add a configurable casino bonus management system to your existing PAM or aggregator setup.',
    bullets: [
      'Deposit match, free spins & cashback',
      'Game-weighted wagering rules',
      'Promo code & expiration management',
      'Real-time player bonus wallet tracking',
    ],
    ctaText: 'Discuss Bonus Engine',
    ariaLabel: 'Discuss Core Bonus Engine',
  },
  {
    title: 'Full iGaming CRM & Bonus Suite',
    featured: true,
    description:
      'Complete iGaming CRM software combining real-time segmentation, omnichannel automation, VIP tiers, and tournaments.',
    bullets: [
      'Event-driven player lifecycle journeys',
      'Multi-tier VIP loyalty & rakeback',
      'Leaderboard tournaments & gamification',
      'RG & fraud-exclusion safeguards',
    ],
    ctaText: 'Request CRM & Bonus Demo',
    ariaLabel: 'Request Full iGaming CRM and Bonus Suite Demo',
  },
  {
    title: 'Custom Retention Architecture',
    description:
      'Bespoke CRM workflows, external MarTech webhooks, and multi-brand retention tooling with source-code options.',
    bullets: [
      'Custom CRM / CDP webhook adapters',
      'Multi-brand & multi-currency segmentation',
      'Bespoke gamification & mission logic',
      'Full Git repository & IP handover options',
    ],
    ctaText: 'Scope Custom CRM Build',
    ariaLabel: 'Scope Custom Retention Architecture',
  },
];

const DISCOVER_ITEMS: SolutionDiscoverConfigItem[] = [
  {
    id: 1,
    title: 'Online Casino Platform Software',
    description:
      'Explore our modular PAM engine, multi-currency wallet, and back-office management suite.',
    icon: 'dashboard',
    link: '/online-casino-platform-software',
    span: 2,
  },
  {
    id: 2,
    title: 'iGaming Payment Solutions',
    description:
      'Trigger deposit bonuses automatically from fiat PSPs and crypto payment gateways.',
    icon: 'wallet',
    link: '/igaming-payment-solutions',
    span: 2,
  },
  {
    id: 3,
    title: 'iGaming Fraud & Compliance',
    description:
      'Protect promotional budgets with automated bonus-abuse detection and RG exclusions.',
    icon: 'shield',
    link: '/igaming-compliance-risk-software',
    span: 2,
  },
  {
    id: 4,
    title: 'Casino Aggregator API',
    description:
      'Run free spins and network tournaments across 20,000+ integrated casino titles.',
    icon: 'gamepad',
    link: '/casino-aggregator-api-solution',
    span: 2,
  },
];

export default function IgamingCrmBonusClient() {
  return (
    <SolutionDetailLayout
      breadcrumbLabel="iGaming CRM & Bonus Software"
      heroTitle="iGaming CRM Platform & Online Casino Bonus Software"
      heroDescription="Increase player lifetime value with enterprise iGaming CRM software and CRM for iGaming operators. Our iGaming CRM platform combines multi-channel CRM marketing tools, online casino bonus software, a casino bonus engine, and VIP loyalty automation."
      tabsAriaLabel="Core iGaming CRM & Bonus Modules"
      tabs={TABS}
      featuresSection={{
        title: 'iGaming Retention Software, Bonus & VIP Capabilities',
        subtitle:
          'Everything operators need from modern casino CRM software and casino loyalty software to convert depositors into long-term VIP players.',
        ctaText: 'Discuss CRM & Bonus Setup',
        items: FEATURE_ITEMS,
      }}
      stepsSection={{
        sectionId: 'crm-workflow',
        title: 'How iGaming CRM & Bonus Integration Works',
        subtitle:
          'A structured 6-stage workflow connecting real-time player events, bonus wallets, and automated retention channels.',
        ctaText: 'Schedule CRM Walkthrough',
        steps: ARCHITECTURE_STEPS,
      }}
      comparisonSection={{
        sectionId: 'packages',
        title: 'iGaming CRM & Bonus Packages',
        subtitle:
          'Deploy a modular bonus engine, a full omnichannel CRM & VIP suite, or custom multi-brand retention architecture.',
        cards: COMPARISON_CARDS,
      }}
      discoverSection={{
        title: 'Explore Related Platform & Retention Solutions',
        subtitle:
          'Connect CRM and bonus automation seamlessly with Kvaornux PAM, payments, fraud protection, and game aggregation.',
        items: DISCOVER_ITEMS,
      }}
      faqData={CRM_BONUS_FAQS}
      contactCategory="CRM & Bonus"
    />
  );
}
