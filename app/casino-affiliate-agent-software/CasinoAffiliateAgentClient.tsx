'use client';

import React from 'react';
import SolutionDetailLayout, {
  SolutionTabItem,
  SolutionFeatureCard,
  SolutionComparisonCard,
  SolutionDiscoverConfigItem,
} from '@/src/components/solutions/SolutionDetailLayout';
import { StepItem } from '@/src/components/stepssection/StepsSection';
import { AFFILIATE_AGENT_FAQS } from './faqData';

const TABS: SolutionTabItem[] = [
  {
    id: 'affiliate-tracking',
    label: 'Affiliate Tracking & S2S',
    icon: 'activity',
    title: 'Real-Time iGaming Affiliate Tracking Software & S2S Postbacks',
    description:
      'Track clicks, registrations, first-time deposits (FTDs), and net gaming revenue (NGR) in real time via S2S postbacks, tracking links, and promo codes—eliminating sync lag between your PAM and affiliate portal.',
    image: '/assets/features/igaming-financial-reconciliation-auto-invoices.webp',
    alt: 'iGaming Affiliate Tracking Software and Real-Time Postback Dashboard',
  },
  {
    id: 'commission-engine',
    label: 'RevShare, CPA & Hybrid',
    icon: 'chart',
    title: 'Flexible RevShare, CPA & Hybrid Commission Engine',
    description:
      'Configure tiered RevShare percentages, qualified CPA rules, hybrid plans, negative carryover policies, and admin/payment fee deductions per affiliate, brand, or target jurisdiction.',
    image: '/assets/features/all-in-one-igaming-platform-solutions.webp',
    alt: 'Casino Affiliate Management Software Commission and Payout Engine',
  },
  {
    id: 'agent-hierarchy',
    label: 'Agent Management System',
    icon: 'users',
    title: 'Multi-Tier Casino Agent Management System & Sub-Affiliates',
    description:
      'Run structured master-agent, sub-agent, and sub-affiliate hierarchies with role-based permissions, credit/commission limits, and automated weekly or monthly settlement reports.',
    image: '/assets/features/player-analytics-gameplay-flagged-round-alerts.webp',
    alt: 'Multi-Tier Casino Agent Management System and Hierarchy Controls',
  },
  {
    id: 'affiliate-fraud',
    label: 'Anti-Fraud & Compliance',
    icon: 'shield',
    title: 'Automated Affiliate Fraud Detection & Traffic Quality Controls',
    description:
      'Protect marketing budgets from self-referrals, cookie stuffing, incentive abuse, and duplicate-device CPA rings with automated risk holds tied directly to your PAM fraud engine.',
    image: '/assets/features/igaming-security-risk-management-aml-kyc.webp',
    alt: 'iGaming Affiliate Fraud Detection and Compliance Review Queue',
  },
];

const FEATURE_ITEMS: SolutionFeatureCard[] = [
  {
    id: 1,
    icon: 'activity',
    title: 'Real-Time S2S & Link Attribution',
    description:
      'Accurate click-to-FTD attribution via server-to-server postbacks, deep links, and promo codes across desktop, mobile web, and native apps.',
  },
  {
    id: 2,
    icon: 'chart',
    title: 'Custom NGR & Commission Formulas',
    description:
      'Define exact NGR deductions (bonus costs, payment processing fees, provider royalties, tax) with transparent partner statements.',
  },
  {
    id: 3,
    icon: 'users',
    title: 'Casino Agent Management System',
    description:
      'Support multi-level agent networks and sub-affiliate overrides with isolated partner dashboards and automated settlement cycles.',
  },
  {
    id: 4,
    icon: 'shield',
    title: 'Built-In Affiliate Fraud Protection',
    description:
      'Automatically flag multi-account CPA abuse, self-referrals, and low-quality traffic before commissions are approved for payout.',
  },
  {
    id: 5,
    icon: 'layers',
    title: 'Multi-Brand Partner Portal',
    description:
      'Let affiliates manage creative banners, tracking links, media kits, and payout requests across all your casino and sportsbook brands.',
  },
  {
    id: 6,
    icon: 'wallet',
    title: 'Automated Payouts & Invoicing',
    description:
      'Generate monthly affiliate invoices, verify minimum payout thresholds, and disburse via bank transfer, e-wallet, or crypto.',
  },
];

const ARCHITECTURE_STEPS: StepItem[] = [
  {
    id: 1,
    title: 'Define Commission & Deal Structures',
    text: 'Set up your RevShare tiers, CPA qualification rules, hybrid plans, negative carryover, and sub-affiliate percentages.',
  },
  {
    id: 2,
    title: 'Connect PAM & Cashier Events',
    text: 'Stream registration, FTD, wager, bonus-cost, and chargeback events directly from your PAM into the affiliate ledger.',
  },
  {
    id: 3,
    title: 'Configure Partner Portal & Creatives',
    text: 'Brand your affiliate portal, upload localized banners and tracking links, and configure S2S postback templates.',
  },
  {
    id: 4,
    title: 'Enable Anti-Fraud & Qualification Rules',
    text: 'Apply minimum deposit/wager thresholds, duplicate-device checks, and manual CPA review queues.',
  },
  {
    id: 5,
    title: 'Test Attribution & Postbacks',
    text: 'Verify click tracking, FTD postbacks, NGR calculations, and invoice generation end to end in staging.',
  },
  {
    id: 6,
    title: 'Launch & Scale Partner Acquisition',
    text: 'Onboard affiliates and agents with real-time reporting dashboards and automated monthly settlement.',
  },
];

const COMPARISON_CARDS: SolutionComparisonCard[] = [
  {
    title: 'Affiliate Tracking Module',
    description:
      'Add real-time iGaming affiliate tracking software and S2S postbacks to your existing casino or sportsbook.',
    bullets: [
      'Tracking links, promo codes & S2S postbacks',
      'RevShare, CPA & hybrid commission plans',
      'Branded affiliate partner portal',
      'Real-time FTD & NGR reporting',
    ],
    ctaText: 'Discuss Affiliate Module',
    ariaLabel: 'Discuss Affiliate Tracking Module',
  },
  {
    title: 'Full Affiliate & Agent Platform',
    featured: true,
    description:
      'Complete iGaming affiliate platform and casino agent management system connected natively to your PAM.',
    bullets: [
      'Multi-tier sub-affiliate & agent hierarchies',
      'Custom NGR deduction & carryover rules',
      'Built-in CPA & bonus-abuse fraud checks',
      'Automated invoicing & multi-currency payouts',
    ],
    ctaText: 'Request Affiliate Platform Demo',
    ariaLabel: 'Request Full Affiliate and Agent Platform Demo',
  },
  {
    title: 'Custom Multi-Brand Network',
    description:
      'Bespoke affiliate marketing software for operator groups managing multiple brands and custom payout logic.',
    bullets: [
      'Cross-brand unified partner portal',
      'Custom ERP & payment gateway sync',
      'Dedicated SLA & high-volume tracking',
      'Full Git repository & IP handover options',
    ],
    ctaText: 'Scope Custom Build',
    ariaLabel: 'Scope Custom Multi-Brand Affiliate Network',
  },
];

const DISCOVER_ITEMS: SolutionDiscoverConfigItem[] = [
  {
    id: 1,
    title: 'iGaming Fraud & Compliance',
    description:
      'Stop affiliate fraud, multi-accounting, and bonus abuse with real-time risk scoring.',
    icon: 'shield',
    link: '/igaming-compliance-risk-software',
    span: 2,
  },
  {
    id: 2,
    title: 'Bookmaker & PPH Software',
    description:
      'Explore dedicated multi-tier bookie agent hierarchies, credit sheets, and retail POS.',
    icon: 'users',
    link: '/bookmaker-software',
    span: 2,
  },
  {
    id: 3,
    title: 'iGaming CRM & Bonus Software',
    description:
      'Convert affiliate-acquired FTDs into long-term VIPs with automated lifecycle retention.',
    icon: 'gift',
    link: '/igaming-crm-bonus-software',
    span: 2,
  },
  {
    id: 4,
    title: 'Online Casino Platform Software',
    description:
      'See how our modular PAM engine and real-time back office power affiliate attribution.',
    icon: 'dashboard',
    link: '/online-casino-platform-software',
    span: 2,
  },
];

export default function CasinoAffiliateAgentClient() {
  return (
    <SolutionDetailLayout
      breadcrumbLabel="Affiliate & Agent Software"
      heroTitle="iGaming Affiliate Software & Casino Agent Management System"
      heroDescription="Launch and scale partner acquisition with our iGaming affiliate platform and casino affiliate management software. Configure RevShare, CPA, hybrid deals, S2S postbacks, and multi-tier casino agent management systems connected directly to your PAM."
      tabsAriaLabel="Core Affiliate & Agent Management Modules"
      tabs={TABS}
      featuresSection={{
        title: 'iGaming Affiliate Marketing Software Capabilities',
        subtitle:
          'Transparent NGR attribution, automated payouts, and built-in affiliate fraud detection designed for B2B casino and sportsbook operators.',
        ctaText: 'Discuss Affiliate & Agent Setup',
        items: FEATURE_ITEMS,
      }}
      stepsSection={{
        sectionId: 'affiliate-workflow',
        title: 'How iGaming Affiliate Integration Works',
        subtitle:
          'A structured 6-stage engineering workflow connecting partner tracking, PAM ledger events, and automated commission settlement.',
        ctaText: 'Schedule Platform Walkthrough',
        steps: ARCHITECTURE_STEPS,
      }}
      comparisonSection={{
        sectionId: 'packages',
        title: 'Affiliate & Agent Software Packages',
        subtitle:
          'Choose a modular tracking integration, a full affiliate and agent management platform, or custom multi-brand network software.',
        cards: COMPARISON_CARDS,
      }}
      discoverSection={{
        title: 'Explore Related Acquisition & Retention Solutions',
        subtitle:
          'Pair affiliate acquisition with Kvaornux fraud detection, CRM retention, bookmaker tools, and core PAM.',
        items: DISCOVER_ITEMS,
      }}
      faqData={AFFILIATE_AGENT_FAQS}
      contactCategory="Affiliate & Agent Software"
    />
  );
}
