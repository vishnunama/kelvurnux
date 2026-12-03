import { SolutionFAQItem } from '@/src/components/solutions/SolutionDetailLayout';

export const BETTING_EXCHANGE_FAQS: SolutionFAQItem[] = [
  {
    id: 'faq-1',
    question: 'What is betting exchange software and how does it differ from a traditional sportsbook?',
    answer:
      'Betting exchange software powers a peer-to-peer (P2P) marketplace where players bet against each other rather than against the house. Users can Back an outcome to happen or Lay an outcome not to happen, while the operator earns a commission on net market winnings instead of carrying bookmaker liability.',
  },
  {
    id: 'faq-2',
    question: 'How does the Back and Lay order-matching engine handle partial fills?',
    answer:
      'Our P2P betting exchange software maintains a real-time order book showing available Back and Lay odds and stake depth. When an incoming order exceeds the liquidity at a single price point, the engine executes partial fills automatically and keeps the remaining stake open until matched, cancelled, or settled.',
  },
  {
    id: 'faq-3',
    question: 'How do new operators solve cold-start liquidity on a white label betting exchange?',
    answer:
      'Because a new P2P exchange needs active market depth, our architecture supports API-based liquidity bridging to operator-approved external liquidity feeds alongside automated market-making tools, dynamic hedging controls, and instant market suspension on official match events.',
  },
  {
    id: 'faq-4',
    question: 'What commission models can operators configure in sports betting exchange software?',
    answer:
      'Operators can configure net-winnings commission percentages per sport or market, tiered VIP and high-volume discount schedules, and market-specific fee rules in the back office—providing predictable revenue without house-side variance.',
  },
  {
    id: 'faq-5',
    question: 'How is player liability calculated for Lay bets?',
    answer:
      'Unlike Back bets where risk equals the stake, a Lay bettor acts as the bookmaker and risks (Odds − 1) × Stake. Our PAM wallet locks the exact Lay liability atomically when the order is placed and releases or settles funds immediately upon match completion or order cancellation.',
  },
  {
    id: 'faq-6',
    question: 'Do you offer both white label betting exchange and custom betting exchange software development?',
    answer:
      'Yes. Operators can launch faster with white label sports betting exchange software customized to their brand, choose a turnkey package with source-code options, or commission custom betting exchange software development tailored to proprietary matching rules.',
  },
  {
    id: 'faq-7',
    question: 'Is a betting exchange API available for custom frontends and trading tools?',
    answer:
      'Yes. Our betting exchange API exposes normalized REST and WebSocket endpoints for live order-book depth, Back/Lay order placement, partial-fill updates, and wallet callbacks so your team or partners can build custom UIs.',
  },
  {
    id: 'faq-8',
    question: 'Does Kvaornux supply gaming licenses or third-party liquidity contracts?',
    answer:
      'No. Kvaornux is a B2B betting exchange software provider and engineering company. Operators obtain their own required gaming licenses and commercial data/liquidity agreements, while we engineer and integrate the complete exchange platform.',
  },
];
