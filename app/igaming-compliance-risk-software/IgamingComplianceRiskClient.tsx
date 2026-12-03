'use client';

import React from 'react';
import SolutionDetailLayout, {
  SolutionTabItem,
  SolutionFeatureCard,
  SolutionComparisonCard,
  SolutionDiscoverConfigItem,
} from '@/src/components/solutions/SolutionDetailLayout';
import { StepItem } from '@/src/components/stepssection/StepsSection';
import { COMPLIANCE_RISK_FAQS } from './faqData';

const TABS: SolutionTabItem[] = [
  {
    id: 'fraud-prevention',
    label: 'Fraud Prevention',
    icon: 'shield',
    title: 'Real-Time iGaming Fraud Prevention & Risk Scoring',
    description:
      'Protect GGR and payment margins with automated velocity checks, device fingerprinting, multi-account ring detection, and bonus-abuse rules that flag high-risk sessions before payouts are released.',
    image: '/assets/features/igaming-security-risk-management-aml-kyc.webp',
    alt: 'iGaming Fraud Prevention and Real-Time Risk Management Dashboard',
  },
  {
    id: 'kyc-aml',
    label: 'KYC & AML Integration',
    icon: 'lock',
    title: 'Automated iGaming KYC Integration & AML Workflows',
    description:
      'Connect third-party identity verification, document OCR, biometric checks, and PEP/sanctions screening directly into your player lifecycle—triggered at registration, deposit milestones, or withdrawal review.',
    image: '/assets/features/player-analytics-gameplay-flagged-round-alerts.webp',
    alt: 'iGaming KYC Integration and Player Verification Queue',
  },
  {
    id: 'geolocation',
    label: 'Geolocation & Geofencing',
    icon: 'globe',
    title: 'Precision iGaming Geolocation Integration & VPN Blocking',
    description:
      'Enforce country, state, and provincial boundaries with IP intelligence, proxy/VPN detection, and configurable geofencing rules for regulated casino, sportsbook, and US sweepstakes platforms.',
    image: '/assets/features/custom-sweepstakes-workflows-banner.webp',
    alt: 'iGaming Geolocation Integration and State Geofencing Controls',
  },
  {
    id: 'responsible-gaming',
    label: 'Responsible Gaming',
    icon: 'users',
    title: 'Configurable Responsible Gaming Software & Audit Logs',
    description:
      'Empower players and satisfy compliance teams with self-service deposit limits, loss caps, reality checks, temporary cool-offs, and permanent self-exclusion enforced across all connected brands.',
    image: '/assets/features/igaming-financial-reconciliation-auto-invoices.webp',
    alt: 'Responsible Gaming Software Controls and Compliance Audit Logs',
  },
];

const FEATURE_ITEMS: SolutionFeatureCard[] = [
  {
    id: 1,
    icon: 'shield',
    title: 'Multi-Account & Bonus Abuse Detection',
    description:
      'Identify linked player profiles sharing devices, IP patterns, or payment methods to stop promo abuse and syndicate wagering early.',
  },
  {
    id: 2,
    icon: 'lock',
    title: 'Tiered iGaming KYC Integration',
    description:
      'Configure progressive verification tiers so low-friction onboarding converts players while high-value payouts trigger automated ID and source-of-funds checks.',
  },
  {
    id: 3,
    icon: 'globe',
    title: 'iGaming Geolocation Integration',
    description:
      'Block restricted jurisdictions, anonymizers, and VPN traffic at the edge before registration, deposits, or game sessions initialize.',
  },
  {
    id: 4,
    icon: 'activity',
    title: 'AML Transaction Monitoring',
    description:
      'Flag rapid deposit-withdrawal cycling, mismatched payment instruments, and unusual betting velocity with structured compliance review queues.',
  },
  {
    id: 5,
    icon: 'users',
    title: 'Responsible Gaming Software',
    description:
      'Built-in player protection limits—daily/weekly/monthly deposit caps, session timers, cool-off windows, and cross-brand self-exclusion.',
  },
  {
    id: 6,
    icon: 'chart',
    title: 'Audit-Ready Compliance Reporting',
    description:
      'Export timestamped KYC logs, risk-rule triggers, payout approvals, and responsible gaming actions for internal compliance teams.',
  },
];

const ARCHITECTURE_STEPS: StepItem[] = [
  {
    id: 1,
    title: 'Define Market & Risk Policies',
    text: 'Map your operating jurisdictions, restricted territories, KYC trigger thresholds, and responsible gaming requirements.',
  },
  {
    id: 2,
    title: 'Connect KYC & Geo Providers',
    text: 'Integrate your selected identity verification and geolocation APIs into our standardized PAM compliance adapters.',
  },
  {
    id: 3,
    title: 'Configure Fraud & Velocity Rules',
    text: 'Set automated rules for device clustering, deposit/payout velocity, bonus eligibility, and manual review escalation.',
  },
  {
    id: 4,
    title: 'Enable Responsible Gaming Controls',
    text: 'Activate player-facing limit tools, reality checks, and self-exclusion enforcement across web and mobile lobbies.',
  },
  {
    id: 5,
    title: 'Test Edge Cases & Alerts',
    text: 'Simulate VPN spoofing, failed KYC checks, duplicate accounts, and flagged withdrawals in staging before go-live.',
  },
  {
    id: 6,
    title: 'Monitor & Tune in Production',
    text: 'Review real-time risk queues and adjust thresholds as player volume and regulatory markets expand.',
  },
];

const COMPARISON_CARDS: SolutionComparisonCard[] = [
  {
    title: 'Core KYC & Geo Module',
    description:
      'Add automated iGaming KYC integration and geolocation enforcement to an existing casino or sweepstakes platform.',
    bullets: [
      'Third-party KYC/AML API adapters',
      'Country & state geofencing rules',
      'VPN / proxy traffic detection',
      'Automated verification status webhooks',
    ],
    ctaText: 'Discuss KYC & Geo Setup',
    ariaLabel: 'Discuss Core KYC and Geolocation Integration',
  },
  {
    title: 'Full Fraud & Compliance Suite',
    featured: true,
    description:
      'End-to-end iGaming fraud prevention, AML monitoring, and responsible gaming software integrated with your PAM.',
    bullets: [
      'Device fingerprinting & multi-account alerts',
      'Bonus abuse & syndicate pattern rules',
      'Deposit, loss & self-exclusion controls',
      'Audit-ready back-office review queues',
    ],
    ctaText: 'Request Risk Suite Demo',
    ariaLabel: 'Request Full Fraud and Compliance Suite Demo',
  },
  {
    title: 'Custom Enterprise Risk Engine',
    description:
      'Bespoke risk scoring and multi-brand compliance workflows for high-volume operators and licensed groups.',
    bullets: [
      'Custom risk-scoring rules & thresholds',
      'Multi-brand cross-exclusion sync',
      'Dedicated PSP chargeback defense logs',
      'Full Git repository & IP ownership options',
    ],
    ctaText: 'Scope Custom Risk Build',
    ariaLabel: 'Scope Custom Enterprise Risk Engine',
  },
];

const DISCOVER_ITEMS: SolutionDiscoverConfigItem[] = [
  {
    id: 1,
    title: 'iGaming Payment Solutions',
    description:
      'Pair fraud prevention with smart PSP routing, crypto gateways, and KYC-gated payout queues.',
    icon: 'wallet',
    link: '/igaming-payment-solutions',
    span: 2,
  },
  {
    id: 2,
    title: 'Online Casino Platform Software',
    description:
      'Explore our modular PAM, multi-currency wallet, and back-office management suite.',
    icon: 'dashboard',
    link: '/online-casino-platform-software',
    span: 2,
  },
  {
    id: 3,
    title: 'iGaming Licensing Solutions',
    description:
      'Review technical software readiness requirements across MGA, Curacao, Anjouan, Ontario, and more.',
    icon: 'shield',
    link: '/igaming-licensing',
    span: 2,
  },
  {
    id: 4,
    title: 'Sweepstakes Fraud Prevention Guide',
    description:
      'Read our deep dive on preventing multi-accounting, VPN abuse, and prize-redemption fraud.',
    icon: 'code',
    link: '/blog/sweepstakes-fraud-prevention',
    span: 2,
  },
];

export default function IgamingComplianceRiskClient() {
  return (
    <SolutionDetailLayout
      breadcrumbLabel="iGaming Fraud & Compliance"
      heroTitle="iGaming Fraud Detection, Prevention & Compliance Software"
      heroDescription="Protect your platform with an enterprise iGaming fraud prevention solution and iGaming fraud detection software. Stop iGaming payment fraud and iGaming affiliate fraud while automating iGaming KYC, geolocation, and gambling compliance software workflows."
      tabsAriaLabel="Core Fraud Prevention & Compliance Modules"
      tabs={TABS}
      featuresSection={{
        title: 'iGaming Risk Management Software & Player Protection Tools',
        subtitle:
          'Stop multi-accounting, affiliate fraud, bonus abuse, and unauthorized geo access while keeping legitimate player onboarding fast.',
        ctaText: 'Discuss Risk & Compliance Setup',
        items: FEATURE_ITEMS,
      }}
      stepsSection={{
        sectionId: 'compliance-workflow',
        title: 'How Compliance & Fraud Integration Works',
        subtitle:
          'A structured 6-stage engineering workflow connecting KYC, geolocation, and anti-fraud rules directly into your PAM.',
        ctaText: 'Request Architecture Walkthrough',
        steps: ARCHITECTURE_STEPS,
      }}
      comparisonSection={{
        sectionId: 'packages',
        title: 'Fraud Prevention & Compliance Packages',
        subtitle:
          'Deploy modular KYC/geolocation adapters, a full anti-fraud and responsible gaming suite, or custom enterprise risk rules.',
        cards: COMPARISON_CARDS,
      }}
      discoverSection={{
        title: 'Explore Related Platform & Compliance Solutions',
        subtitle:
          'Connect fraud prevention and KYC workflows seamlessly with Kvaornux payments, PAM, and licensing guides.',
        items: DISCOVER_ITEMS,
      }}
      faqData={COMPLIANCE_RISK_FAQS}
      contactCategory="Compliance & Risk"
    />
  );
}
