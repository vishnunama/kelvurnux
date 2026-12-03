import { SolutionFAQItem } from '@/src/components/solutions/SolutionDetailLayout';

export const CRICKET_BETTING_FAQS: SolutionFAQItem[] = [
  {
    id: 'faq-1',
    question: 'What is cricket betting software and a cricket betting API?',
    answer:
      'Cricket betting software is a specialized sportsbook platform built for ball-by-ball cricket markets, session/fancy odds, and automated bet settlement. A cricket betting API (or cricket odds API) delivers real-time pre-match and in-play odds, match state, and settlement webhooks directly into your betting website or mobile app.',
  },
  {
    id: 'faq-2',
    question: 'What markets are supported by your cricket odds API and live line API?',
    answer:
      'Our cricket betting API and cricket live line API architecture supports match winner, toss, session runs, fancy markets, over-by-over totals, player milestones, and tournament outrights across IPL, T20, ODI, Test matches, and domestic leagues—subject to your selected official data feed agreement.',
  },
  {
    id: 'faq-3',
    question: 'How fast do live odds and ball-by-ball updates sync?',
    answer:
      'Live odds and score updates stream over low-latency WebSocket connections with automated bet-delay timers and market suspension triggers on wickets, boundaries, and DRS reviews to protect operator margins.',
  },
  {
    id: 'faq-4',
    question: 'Do you offer custom cricket betting app development and website development?',
    answer:
      'Yes. Our cricket betting software developers build responsive React/Next.js cricket betting websites alongside mobile PWA and native Android app interfaces connected to a unified PAM wallet.',
  },
  {
    id: 'faq-5',
    question: 'Can we integrate a cricket betting odds API into an existing casino or sportsbook?',
    answer:
      'Yes. As a cricket betting API provider integration partner, Kvaornux connects normalized cricket odds feeds into your existing PAM via seamless single-wallet callbacks or modular sportsbook iFrame deployment.',
  },
  {
    id: 'faq-6',
    question: 'Does the platform support agent hierarchies and bookmaker credit sheets?',
    answer:
      'Yes. Operators can run standard direct-to-player B2C sportsbooks or multi-tier master-agent and sub-agent networks with configurable exposure limits and automated weekly settlement reports.',
  },
  {
    id: 'faq-7',
    question: 'How does the system manage risk on high-volume IPL and T20 matches?',
    answer:
      'Built-in liability controls monitor exposure per market and per player in real time, applying dynamic stake limits, sharp-bettor profiling, bet acceptance delays, and instant market suspension.',
  },
  {
    id: 'faq-8',
    question: 'Does Kvaornux provide gaming licenses or official data feed contracts?',
    answer:
      'No. Kvaornux is a B2B iGaming technology and software development company. Operators obtain their own required gaming licenses and commercial odds-feed agreements, while we engineer and integrate the complete software platform.',
  },
];
