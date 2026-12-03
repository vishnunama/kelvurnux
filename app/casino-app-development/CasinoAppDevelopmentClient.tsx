'use client';

import React from 'react';
import SolutionDetailLayout, {
  SolutionTabItem,
  SolutionFeatureCard,
  SolutionComparisonCard,
  SolutionDiscoverConfigItem,
} from '@/src/components/solutions/SolutionDetailLayout';
import { StepItem } from '@/src/components/stepssection/StepsSection';
import { CASINO_APP_FAQS } from './faqData';

const TABS: SolutionTabItem[] = [
  {
    id: 'native-cross-platform',
    label: 'iOS, Android & PWA',
    icon: 'code',
    title: 'Native iOS, Android & Cross-Platform Casino App Development',
    description:
      'Deliver smooth 60fps mobile lobbies via React Native, native wrappers, direct Android APKs, or installable PWAs—engineered for instant game launches, low battery drain, and responsive portrait/landscape play.',
    image: '/assets/features/custom-igaming-platform-design-interface.webp',
    alt: 'Native iOS and Android Casino App Development Interface',
  },
  {
    id: 'mobile-game-wrapping',
    label: 'Game & Sweepstakes Apps',
    icon: 'gamepad',
    title: 'Casino Game App Development & Sweepstakes Mobile Apps',
    description:
      'Run 20,000+ aggregated slots, live dealer tables, and crash games inside optimized mobile WebViews, or launch cross-platform sweepstakes casino app development with Gold Coins / Sweeps Coins wallets.',
    image: '/assets/features/online-casino-game-aggregation-10000-plus-slots.webp',
    alt: 'Mobile Casino Game App Development and Dual-Currency Sweepstakes Support',
  },
  {
    id: 'mobile-cashier',
    label: 'Mobile Cashier & Biometrics',
    icon: 'wallet',
    title: 'One-Tap Mobile Cashier, Apple Pay & Biometric Security',
    description:
      'Reduce deposit drop-off with Face ID / Touch ID authentication, mobile wallet deep links, Apple Pay / Google Pay / card flows (subject to PSP support), and instant crypto QR deposits.',
    image: '/assets/features/igaming-payment-integration.webp',
    alt: 'Mobile Casino Software Cashier and Biometric Authentication',
  },
  {
    id: 'mobile-retention',
    label: 'Push CRM & Geolocation',
    icon: 'shield',
    title: 'Deep-Linked Push Notifications, Geolocation & Fraud Defense',
    description:
      'Drive daily retention with segmented push campaigns for free spins and tournaments, paired with native GPS/Wi-Fi geolocation checks and device fingerprinting to block multi-accounting.',
    image: '/assets/features/igaming-security-risk-management-aml-kyc.webp',
    alt: 'Mobile Casino App Push Retention and Geolocation Security',
  },
];

const FEATURE_ITEMS: SolutionFeatureCard[] = [
  {
    id: 1,
    icon: 'code',
    title: 'Cross-Platform & Native Engineering',
    description:
      'Build once for iOS, Android, and PWA or commission native mobile clients tailored to your brand’s UX and performance goals.',
  },
  {
    id: 2,
    icon: 'gamepad',
    title: 'Seamless Aggregator & Originals UI',
    description:
      'Optimized mobile game containers for slots, live blackjack/roulette, and custom crash games with instant single-wallet balance updates.',
  },
  {
    id: 3,
    icon: 'sparkles',
    title: 'Sweepstakes Mobile App Support',
    description:
      'Dedicated Android and iOS sweepstakes casino app development featuring dual-currency toggles, daily streak rewards, and prize redemptions.',
  },
  {
    id: 4,
    icon: 'lock',
    title: 'Biometric Login & Device Security',
    description:
      'Face ID, fingerprint sign-in, encrypted token storage, and device-level anti-fraud telemetry built into every mobile release.',
  },
  {
    id: 5,
    icon: 'zap',
    title: 'Push Notifications & Deep Links',
    description:
      'Route players from push alerts straight into featured slot tournaments, bonus claim screens, or live sportsbook markets.',
  },
  {
    id: 6,
    icon: 'globe',
    title: 'Store-Ready & APK Distribution',
    description:
      'Support App Store / Google Play submission packages for licensed or sweepstakes brands alongside direct Android APK hosting.',
  },
];

const ARCHITECTURE_STEPS: StepItem[] = [
  {
    id: 1,
    title: 'Define Platforms & Distribution',
    text: 'Select native iOS/Android store builds, direct Android APK, or mobile PWA based on your licensing and target markets.',
  },
  {
    id: 2,
    title: 'Design Mobile-First Casino UX',
    text: 'Craft thumb-friendly lobby navigation, quick game search, bottom-bar cashier access, and dark-luxury brand styling.',
  },
  {
    id: 3,
    title: 'Connect PAM, Games & Payments',
    text: 'Wire your mobile client to PAM auth, seamless game-aggregator launches, and mobile-optimized fiat/crypto cashiers.',
  },
  {
    id: 4,
    title: 'Integrate Push, Bio & Geolocation',
    text: 'Enable biometric login, CRM push notification SDKs, and jurisdiction-specific geolocation or KYC verification flows.',
  },
  {
    id: 5,
    title: 'Device & Network QA Testing',
    text: 'Test across iOS and Android screen sizes, orientation locks, 4G/5G reconnects, and live game-session recovery.',
  },
  {
    id: 6,
    title: 'Release & Ongoing App Updates',
    text: 'Ship builds for store review or direct APK rollout with crash monitoring, analytics, and post-launch maintenance.',
  },
];

const COMPARISON_CARDS: SolutionComparisonCard[] = [
  {
    title: 'PWA & Direct Android APK',
    description:
      'Fastest mobile launch without app-store bottlenecks—ideal for international online casino and crypto operators.',
    bullets: [
      'Installable home-screen PWA + Android APK',
      'Shared single-wallet PAM & game lobby',
      'Mobile-first fiat & crypto cashier',
      'Web push & instant OTA updates',
    ],
    ctaText: 'Discuss PWA / APK Build',
    ariaLabel: 'Discuss PWA and Android APK Casino App',
  },
  {
    title: 'Cross-Platform iOS & Android App',
    featured: true,
    description:
      'Complete online casino app development for iOS and Android with biometrics, push CRM, and aggregator wrapping.',
    bullets: [
      'iOS & Android native/React Native client',
      'Face ID / Touch ID biometric login',
      'CRM push notifications & deep linking',
      'Real-money or sweepstakes dual-wallet support',
    ],
    ctaText: 'Request Mobile App Demo',
    ariaLabel: 'Request Cross-Platform iOS and Android Casino App Demo',
  },
  {
    title: 'Custom Enterprise Mobile Suite',
    description:
      'Bespoke gambling app development with custom native games, geolocation SDKs, and full source-code ownership.',
    bullets: [
      'Custom native lobby & provably fair games',
      'Native GPS geolocation & KYC SDKs',
      'Multi-brand white-label app architecture',
      'Full Git repository & IP handover',
    ],
    ctaText: 'Hire Mobile App Team',
    ariaLabel: 'Hire Custom Gambling App Developers',
  },
];

const DISCOVER_ITEMS: SolutionDiscoverConfigItem[] = [
  {
    id: 1,
    title: 'Casino Website Development',
    description:
      'Pair your mobile app with a high-converting React/Next.js desktop and mobile web casino lobby.',
    icon: 'code',
    link: '/casino-website-developer',
    span: 2,
  },
  {
    id: 2,
    title: 'Sweepstakes Casino Software',
    description:
      'Explore dual-currency Gold Coins and Sweeps Coins architecture for US social gaming apps.',
    icon: 'sparkles',
    link: '/sweepstakes-casino-software',
    span: 2,
  },
  {
    id: 3,
    title: 'iGaming Payment Solutions',
    description:
      'Optimize mobile deposits with Apple Pay, cards, local wallets, and instant crypto rails.',
    icon: 'wallet',
    link: '/igaming-payment-solutions',
    span: 2,
  },
  {
    id: 4,
    title: 'iGaming CRM & Bonus Software',
    description:
      'Power automated mobile push campaigns, VIP tiers, and free-spin retention from your PAM.',
    icon: 'gift',
    link: '/igaming-crm-bonus-software',
    span: 2,
  },
];

export default function CasinoAppDevelopmentClient() {
  return (
    <SolutionDetailLayout
      breadcrumbLabel="Casino App Development"
      heroTitle="Casino App Development & Mobile Casino Software"
      heroDescription="Partner with an experienced casino app development company and gambling app developers. We deliver native iOS, Android, and PWA online casino app development, casino game app development, and cross-platform sweepstakes casino app development engineered for speed and retention."
      tabsAriaLabel="Core Casino Mobile App Development Modules"
      tabs={TABS}
      featuresSection={{
        title: 'Casino Mobile App Development Capabilities',
        subtitle:
          'Everything operators need to launch high-retention mobile casino software—from biometric cashiers and push CRM to 20,000+ wrapped games.',
        ctaText: 'Discuss Your Casino App',
        items: FEATURE_ITEMS,
      }}
      stepsSection={{
        sectionId: 'mobile-app-workflow',
        title: 'How Casino App Development Works',
        subtitle:
          'A structured 6-stage mobile engineering workflow taking your iOS, Android, or PWA casino app from UX design to production release.',
        ctaText: 'Schedule App Consultation',
        steps: ARCHITECTURE_STEPS,
      }}
      comparisonSection={{
        sectionId: 'packages',
        title: 'Casino App Development Packages',
        subtitle:
          'Choose a fast PWA + Android APK launch, a cross-platform iOS/Android app, or bespoke enterprise gambling app development.',
        cards: COMPARISON_CARDS,
      }}
      discoverSection={{
        title: 'Explore Related Web, Sweepstakes & Retention Solutions',
        subtitle:
          'Unify your mobile casino app with Kvaornux web lobbies, sweepstakes ledgers, payments, and CRM automation.',
        items: DISCOVER_ITEMS,
      }}
      faqData={CASINO_APP_FAQS}
      contactCategory="Casino App Development"
    />
  );
}
