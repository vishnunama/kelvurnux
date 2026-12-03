import { SolutionFAQItem } from '@/src/components/solutions/SolutionDetailLayout';

export const COMPLIANCE_RISK_FAQS: SolutionFAQItem[] = [
  {
    id: 'faq-1',
    question: 'What is iGaming fraud detection and prevention software?',
    answer:
      'iGaming fraud detection software and an iGaming fraud prevention solution monitor player registration, deposits, affiliate traffic, gameplay, and withdrawals in real time to stop multi-accounting, iGaming payment fraud, iGaming affiliate fraud, and bonus abuse before financial loss occurs.',
  },
  {
    id: 'faq-2',
    question: 'How does iGaming KYC integration work inside a casino or sportsbook?',
    answer:
      'iGaming KYC integration connects your Player Account Management (PAM) system with automated identity verification providers. Operators can trigger document checks, biometric liveness, and sanctions/PEP screening at signup, deposit thresholds, or prior to prize and payout redemptions.',
  },
  {
    id: 'faq-3',
    question: 'Why is iGaming geolocation integration critical for regulated and sweepstakes markets?',
    answer:
      'iGaming geolocation integration verifies a player’s physical location using IP intelligence, VPN/proxy detection, and browser or mobile location checks so operators can enforce state-level, provincial, or country-level access restrictions accurately.',
  },
  {
    id: 'faq-4',
    question: 'What tools are included in responsible gaming software?',
    answer:
      'Responsible gaming software provides configurable deposit limits, wager and loss caps, session time reminders, cool-off periods, and self-exclusion controls—logged with full audit trails in the operator back office.',
  },
  {
    id: 'faq-5',
    question: 'Can Kvaornux integrate third-party KYC, AML, and geolocation APIs?',
    answer:
      'Yes. Our modular architecture connects with operator-selected KYC/AML verification providers and geolocation services via standardized webhooks and API adapters, keeping verification statuses synchronized inside your PAM.',
  },
  {
    id: 'faq-6',
    question: 'How does the system detect bonus abuse and multi-account rings?',
    answer:
      'Our risk engine correlates device fingerprints, IP subnets, payment instrument hashes, and synchronized betting patterns to flag linked accounts and automatically hold suspicious bonus or withdrawal requests for review.',
  },
  {
    id: 'faq-7',
    question: 'Does Kvaornux provide legal advice or issue compliance certifications?',
    answer:
      'No. Kvaornux is a B2B iGaming technology provider. We engineer the software controls, KYC/geolocation API integrations, and audit logs, while operators work with qualified legal counsel and licensed verification vendors to meet regulatory obligations.',
  },
  {
    id: 'faq-8',
    question: 'Can risk rules be customized by jurisdiction or brand?',
    answer:
      'Yes. Multi-brand operators can configure separate KYC trigger thresholds, blocked-territory lists, velocity limits, and responsible gaming rules per brand and operating market from one admin console.',
  },
];
