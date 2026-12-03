import { SolutionFAQItem } from '@/src/components/solutions/SolutionDetailLayout';

export const IGAMING_PAYMENT_FAQS: SolutionFAQItem[] = [
  {
    id: 'faq-1',
    question: 'What are iGaming payment solutions and how do they work?',
    answer:
      'iGaming payment solutions are specialized cashier, orchestration, and wallet integration systems that connect online casinos and sportsbooks with fiat payment service providers (PSPs), local bank rails, e-wallets, and cryptocurrency gateways. Kvaornux engineers the payment integration layer, routing logic, webhook verification, and back-office reconciliation.',
  },
  {
    id: 'faq-2',
    question: 'What is an iGaming payment gateway vs. a multi-currency wallet integration?',
    answer:
      'An iGaming payment gateway processes external deposits and payouts between the player and a payment processor, while multi-currency wallet integration manages internal player balances, currency ledgers, bonus locks, and real-time bet/win accounting inside your Player Account Management (PAM) system.',
  },
  {
    id: 'faq-3',
    question: 'Does Kvaornux support casino payment gateway integration for both fiat and crypto?',
    answer:
      'Yes. Our casino payment software supports unified fiat and crypto casino payment gateway workflows—including cards, e-wallets, instant bank transfers, and major digital assets—subject to your selected payment providers and regional merchant approvals.',
  },
  {
    id: 'faq-4',
    question: 'How does iGaming payment API integration handle failover and smart routing?',
    answer:
      'Our iGaming payment API integration layer supports cascading and rule-based routing by player country, currency, card BIN, or transaction amount. If a primary processor declines or times out, traffic can route to an approved backup gateway without interrupting checkout.',
  },
  {
    id: 'faq-5',
    question: 'Can you integrate sportsbook payment solutions with an existing PAM or casino?',
    answer:
      'Yes. Whether you operate a standalone sportsbook or a combined casino and betting brand, our sportsbook payment solutions connect into your existing PAM via REST/WebSocket APIs, keeping deposits, cashouts, and bet settlements synchronized in real time.',
  },
  {
    id: 'faq-6',
    question: 'How does Kvaornux handle gambling payment processing reconciliation and chargebacks?',
    answer:
      'Our casino payment software logs every webhook callback, status transition, and settlement reference with idempotency keys. Operators get automated reconciliation reports, pending-payout queues, velocity limits, and risk flags to reduce chargeback exposure and manual finance work.',
  },
  {
    id: 'faq-7',
    question: 'Does Kvaornux act as a licensed payment processor or merchant acquirer?',
    answer:
      'No. Kvaornux is a B2B iGaming technology and software engineering provider. We build and integrate the cashier, iGaming wallet integration, and payment gateway APIs, while operators contract directly with licensed payment service providers and banking partners.',
  },
  {
    id: 'faq-8',
    question: 'How long does it take to integrate a new iGaming payment service provider?',
    answer:
      'Because Kvaornux uses a standardized payment adapter architecture, adding a pre-supported PSP takes minimal configuration once your merchant credentials are active. Custom local payment gateway integrations are scoped and delivered on a milestone schedule.',
  },
  {
    id: 'faq-9',
    question: 'Can we support sweepstakes Gold Coins purchases and Sweeps Coins prize redemptions?',
    answer:
      'Yes. For social and sweepstakes operators, our payment orchestration supports card and wallet purchases for Gold Coin packages alongside KYC-gated bank or gift-card prize redemption queues.',
  },
  {
    id: 'faq-10',
    question: 'Is source code available for custom iGaming payment software builds?',
    answer:
      'Yes. Turnkey and custom engineering engagements can include full Git repository and intellectual property handover under your signed project agreement, giving your internal team complete control over payment adapters and ledger logic.',
  },
];
