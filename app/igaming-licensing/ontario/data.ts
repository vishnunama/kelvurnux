import { JurisdictionGuideData } from '../types';

export const ontarioData: JurisdictionGuideData = {
  slug: 'ontario',
  title: 'Ontario Gaming Licence (AGCO & iGO): Costs, Requirements & Market Entry',
  jurisdiction: 'Province of Ontario (Canada)',
  summary:
    'Launched in April 2022, Ontario’s regulated online gambling market is Canada’s largest Tier-1 provincial iGaming ecosystem. Managed jointly by the Alcohol and Gaming Commission of Ontario (AGCO) and iGaming Ontario (iGO), registration unlocks legal access to millions of Ontario players with premier brand credibility.',
  status: 'verified',
  noticeText: '',
  heroTags: ['Tier-1 Market', 'AGCO & iGaming Ontario', '~6–9 Months Approval', 'Casino & Sportsbook'],
  overviewHeading: 'Why Enter Ontario’s Regulated iGaming Market?',
  overviewText: [
    'Ontario became the first Canadian province to establish a competitive, regulated marketplace for private online casino, sportsbook, and lottery operators in April 2022.',
    'Operating legally in Ontario requires registration with the Alcohol and Gaming Commission of Ontario (AGCO) and executing an operating agreement with iGaming Ontario (iGO). Any unregulated Ontario operations must cease upon registration.',
    'While Ontario is a Tier-1, high-compliance jurisdiction with a CA$100,000 annual regulatory fee per site and rigorous Technical Systems Evaluation, it rewards operators with unmatched consumer trust, tier-1 banking/payment access, and one of North America’s highest-value player bases.',
  ],
  facts: [
    { label: 'Approval Timeline', value: '~6–9 months' },
    { label: 'Cost Level', value: 'Ultra High' },
    { label: 'Permitted Scope', value: 'iGaming, Sportsbook' },
    { label: 'Market Standing', value: 'Tier-1 Market' },
    { label: 'Regulators', value: 'AGCO & iGaming Ontario (iGO)' },
    { label: 'Annual Regulatory Fee', value: '$100,000 per gaming site (1- or 2-year term)' },
    { label: 'Technical Evaluation', value: '$5,000–$50,000 (AGCO-approved testing lab)' },
    { label: 'Provincial GGR Tax', value: '15% on first $12M GGR; scaling up to 25%' },
  ],
  factsNote:
    'Note: Operators must also account for Canadian federal corporate tax (15%) and provincial corporate tax (11.5% general; 3.2% small business rate under $500k), alongside investigation cost-recovery fees.',
  authorityHeading: 'AGCO & iGaming Ontario Regulatory Framework',
  authorityText: [
    'The Alcohol and Gaming Commission of Ontario (AGCO) enforces the Registrar’s Standards for Internet Gaming, while iGaming Ontario (iGO) conducts and manages the commercial market with registered private operators.',
    'Operators must also ensure all B2B game suppliers and platform providers are registered with AGCO.',
  ],
  licensingAuthority: {
    name: 'Alcohol and Gaming Commission of Ontario (AGCO) & iGaming Ontario',
    description:
      'AGCO handles operator/supplier registration and Registrar’s Standards compliance; iGaming Ontario manages commercial operating agreements.',
    officialResources: [
      {
        name: 'AGCO Internet Gaming Portal',
        url: 'https://www.agco.ca/en/lottery-and-gaming/internet-gaming',
        verified: true,
        linkLabel: 'View AGCO Internet Gaming',
        description: 'Official AGCO registration rules and Registrar’s Standards.',
      },
      {
        name: 'iGaming Ontario',
        url: 'https://igamingontario.ca/',
        verified: true,
        linkLabel: 'Visit iGaming Ontario',
        description: 'Market framework and operator onboarding information.',
      },
    ],
  },
  eligibilityHeading: 'Ontario Gaming Licence Requirements',
  eligibilityIntro:
    'Entering Ontario requires full alignment with AGCO’s Registrar’s Standards for Internet Gaming, AML rules, and independent technical testing:',
  eligibilityRequirements: [
    'AGCO Registration & iGO Operating Agreement: Complete operator registration and execute an agreement with iGaming Ontario.',
    'Registrar’s Standards Gap Analysis & Control Activity Matrix: Documented proof of how your people, processes, and technology meet every AGCO standard.',
    'Technical Systems Evaluation: Independent testing by an AGCO-approved lab covering RNG fairness, payout accuracy, cybersecurity, and financial transaction integrity.',
    'AML, Responsible Gaming & Advertising Compliance: Strict KYC, suspicious transaction reporting, self-exclusion, and Ontario advertising rule adherence.',
    'Grey-Market Exit: Cease any unregulated market operations in Ontario and sever ties with unregulated suppliers targeting the province.',
  ],
  documentsHeading: 'Required Documentation for AGCO & iGO',
  documentsIntro: 'Key filings required during the Ontario application process:',
  applicationDocuments: [
    {
      title: 'AGCO Operator Registration & Entity Disclosures',
      description: 'Corporate structure, UBO/executive vetting, and existing Tier-1 licence history (e.g., Alderney/MGA).',
      mandatory: true,
    },
    {
      title: 'Gap Analysis & Control Activity Matrix',
      description: 'Detailed mapping against the AGCO Registrar’s Standards for Internet Gaming.',
      mandatory: true,
    },
    {
      title: 'Technology Attestation & Approved Lab Certifications',
      description: 'Independent Technical Systems Evaluation covering RNG fairness, encryption, and payment security.',
      mandatory: true,
    },
    {
      title: 'AML/KYC, Responsible Gaming & Data Security Policies',
      description: 'Comprehensive operational manuals aligned with Canadian FINTRAC/AML and AGCO standards.',
      mandatory: true,
    },
  ],
  documentsClosing:
    'Each separate gaming site requires its own application and $100,000 annual regulatory fee.',
  processHeading: 'Step-by-Step Ontario Market Entry Process',
  processIntro: 'Obtaining AGCO registration and launching with iGaming Ontario typically spans 6–9 months:',
  applicationProcessSteps: [
    {
      step: 1,
      title: 'Gap Analysis & Licensing Strategy',
      text: 'Conduct a gap analysis against the Registrar’s Standards and prepare your Control Activity Matrix.',
    },
    {
      step: 2,
      title: 'AGCO Application & Investigation',
      text: 'Submit corporate/executive disclosures and pay the $100,000 per-site regulatory fee.',
    },
    {
      step: 3,
      title: 'Technical Systems Evaluation',
      text: 'Complete independent testing ($5,000–$50,000) by an AGCO-approved lab for game fairness, cybersecurity, and AML transaction integrity.',
    },
    {
      step: 4,
      title: 'iGaming Ontario Onboarding & Launch',
      text: 'Finalize your iGO operating agreement, verify Ontario-only geolocation, and launch legally in Canada’s largest province.',
    },
  ],
  processTimingNote:
    'Timeline insight: Allow ~6–9 months for AGCO due diligence, Technical Systems Evaluation, and iGaming Ontario commercial onboarding.',
  feesHeading: 'Ontario iGaming Fees & Tax Overview',
  feesIntro: 'AGCO regulatory fees, lab testing, and provincial/corporate tax rates:',
  feesTableHeaders: {
    charge: 'Cost / Tax Item',
    b2c: 'Rate / Amount',
    b2b: 'Notes',
  },
  fees: [
    {
      item: 'AGCO Regulatory Fee (per gaming site)',
      amount: '$100,000 / year',
      b2bAmount: '1- or 2-year term options',
      currency: 'CAD',
      source: 'AGCO',
    },
    {
      item: 'Technical Systems Evaluation (Approved Lab)',
      amount: '$5,000–$50,000',
      b2bAmount: 'Varies by system complexity',
      currency: 'CAD',
      source: 'AGCO-approved lab',
    },
    {
      item: 'Provincial Gaming Tax (GGR)',
      amount: '15% – 25%',
      b2bAmount: '15% on first $12M GGR; scaling to 25%',
      currency: 'CAD',
      source: 'Ontario',
    },
    {
      item: 'Corporate Income Tax (Federal + Provincial)',
      amount: '15% + 11.5%',
      b2bAmount: '3.2% provincial small business (<$500k)',
      currency: 'CAD',
      source: 'Canada / Ontario',
    },
  ],
  feesSupportingText: [
    'Additional investigation cost-recovery charges may apply during AGCO due diligence. R&D activities in Canada may qualify for SR&ED tax credits.',
  ],
  obligationsHeading: 'Ongoing Compliance in Ontario',
  obligationsIntro: 'Registered Ontario operators must maintain strict standards across technology, payments, and marketing:',
  ongoingObligations: [
    'Use only AGCO-registered game suppliers and approved testing labs.',
    'Maintain strict Ontario provincial geolocation and block unauthorized cross-border play.',
    'Comply with AGCO advertising restrictions (including inducements/bonus marketing rules).',
    'Report suspicious financial transactions and maintain full AML/KYC auditability.',
  ],
  platformHeading: 'Enterprise Casino & Sportsbook Architecture with Kvaornux',
  platformIntro:
    'Entering a Tier-1 market like Ontario demands rock-solid system security, certified game integrations, and audit-ready financial ledgers.',
  platformSupportingCopy:
    'Kvaornux builds modular turnkey casino and sportsbook platforms engineered for strict regulatory audits, encryption, and player-protection controls.',
  platformPlanning: {
    casinoTech: 'Enterprise turnkey casino & sportsbook software built for Tier-1 compliance.',
    gameAggregation: 'Certified RNG & live dealer integrations aligned with approved lab testing.',
    paymentsAndWallets: 'Traceable fiat payment gateways, anti-fraud controls, and AML reporting.',
    cards: [
      {
        title: 'Turnkey Casino & Sportsbook',
        description: 'Modular architecture with full audit logs, KYC queues, and responsible gaming limits.',
        linkHref: '/turnkey-casino-software-solutions',
        linkText: 'Explore Turnkey Casino',
      },
      {
        title: 'Game Aggregator API',
        description: 'Certified game integrations designed for regulated market compliance.',
        linkHref: '/casino-aggregator-api-solution',
        linkText: 'Explore Game Aggregator API',
      },
    ],
  },
  faqs: [
    {
      question: 'Who regulates online gambling in Ontario?',
      answer:
        'Online gaming is regulated by the Alcohol and Gaming Commission of Ontario (AGCO) and commercially managed by iGaming Ontario (iGO).',
    },
    {
      question: 'How much does an Ontario iGaming licence cost?',
      answer:
        'The AGCO regulatory fee is $100,000 annually per gaming site, plus $5,000–$50,000 for independent Technical Systems Evaluation and applicable investigation cost-recovery fees.',
    },
    {
      question: 'What is the gaming tax rate in Ontario?',
      answer:
        'Ontario applies a progressive provincial gaming tax starting at 15% on the first $12 million of Gross Gaming Revenue (GGR) and scaling up to 25% for higher revenues.',
    },
    {
      question: 'How long does it take to get an Ontario gaming licence?',
      answer:
        'Expect approximately 6 to 9 months for AGCO registration, Technical Systems Evaluation, and iGaming Ontario onboarding.',
    },
  ],
  sources: [
    {
      title: 'AGCO Internet Gaming & Registrar’s Standards',
      url: 'https://www.agco.ca/en/lottery-and-gaming/internet-gaming',
      verified: true,
      notes: 'Official AGCO standards and fees',
    },
    {
      title: 'iGaming Ontario',
      url: 'https://igamingontario.ca/',
      verified: true,
      notes: 'Official iGO market information',
    },
  ],
  reviewDateLabel: 'Sources checked:',
  reviewDate: '9 November 2026',
};
