import { JurisdictionGuideData } from '../types';

export const nevisData: JurisdictionGuideData = {
  slug: 'nevis',
  title: 'Nevis Gaming Licence: Costs, Requirements & Government-Backed Guide',
  jurisdiction: 'Island of Nevis (Federation of St. Kitts and Nevis)',
  summary:
    'The Nevis Online Gaming Licence provides a structured, government-backed legal framework under the Nevis Business Corporation Ordinance (NBCO). Regulated by the Nevis Online Gaming Authority, it offers 1–2 month approvals, up to 40 wholly owned domains under one licence, and clear B2C and B2B routes.',
  status: 'verified',
  noticeText: '',
  heroTags: ['Government-Backed', '1–2 Months Approval', 'Up to 40 Domains', 'B2C & B2B Licences'],
  overviewHeading: 'Why Choose a Nevis Gaming Licence?',
  overviewText: [
    'Managed under the Nevis Business Corporation Ordinance (NBCO) and regulated by the Nevis Online Gaming Authority, the Nevis Gaming Licence gives international iGaming operators a clean, government-backed alternative with strong multi-brand scalability.',
    'Each Nevis licence is valid for one year (renewable annually) and includes 2 domains by default—with the flexibility to register up to 40 wholly owned domains under a single corporate structure, subject to pre-qualification.',
    'With 7–10 business days for Nevis Business Corporation (NBC) formation and 1–2 months for licence issuance, Nevis bridges the gap between ultra-low-cost offshore licences and higher-overhead Tier-1 frameworks.',
  ],
  facts: [
    { label: 'Approval Timeline', value: '1–2 months' },
    { label: 'Cost Level', value: 'Moderate' },
    { label: 'Permitted Scope', value: 'Casino & Betting' },
    { label: 'Market Standing', value: 'Government-Backed' },
    { label: 'Regulator', value: 'Nevis Online Gaming Authority' },
    { label: 'Corporate Vehicle', value: 'Nevis Business Corporation (NBC)' },
    { label: 'Annual Licence Fee', value: '€28,000 (includes 2 domains, seal & register listing)' },
    { label: 'Domain Capacity', value: '2 included by default; up to 40 wholly owned domains' },
  ],
  factsNote:
    'Note: The €28,000 fee is payable upon submission and is non-refundable. Sublicensing is strictly prohibited; white-label setups require both B2C and B2B licences.',
  authorityHeading: 'Nevis Online Gaming Authority & Public Register',
  authorityText: [
    'The Nevis Online Gaming Authority reviews all B2C and B2B applications, verifies UBO and Source of Funds/Wealth (SOF/SOW) disclosures, and maintains the mandatory public register and interactive site seal.',
  ],
  licensingAuthority: {
    name: 'Nevis Online Gaming Authority',
    description:
      'Oversees Nevis Business Corporation (NBC) gaming authorizations, domain approvals, self-exclusion access, and compliance enforcement.',
  },
  eligibilityHeading: 'Nevis Gaming Licence Requirements (B2C & B2B)',
  eligibilityIntro:
    'Before applying, operators must incorporate a Nevis Business Corporation (NBC) via a licensed registered agent on Nevis and pass full due diligence on all Directors, Shareholders, UBOs, and Key Persons:',
  eligibilityText: [
    'Nevis offers both B2C (online casinos, poker, sports betting, esports, lottery, instant win) and B2B (platform developers, PSPs, game studios/aggregators, affiliate networks, KYC/AML providers) licences.',
  ],
  eligibilityRequirements: [
    'Nevis Business Corporation (NBC): Reserve name, file Articles of Incorporation, appoint at least one shareholder and one director, and maintain a licensed registered agent address in Nevis.',
    'Full Due Diligence: Certified IDs, proof of address, financial references, CVs, and verified Source of Funds (SOF) & Source of Wealth (SOW) for all UBOs and key persons.',
    'Website & Policy Compliance: Compliant Terms & Conditions, KYC/AML, Responsible Gaming, and Underage Gambling policies.',
    'Technical & RNG Readiness: Proof of domain ownership, independent RNG testing certificates, and game/content provider agreements.',
  ],
  documentsHeading: 'Required Forms & Documents',
  documentsIntro: 'The Nevis Online Gaming Authority only begins review once all forms and due diligence files are submitted in full:',
  applicationDocuments: [
    {
      title: 'Nevis Gaming Licence Application Form & UBO Declarations',
      description: 'One application form plus UBO Declaration Form for every Ultimate Beneficial Owner.',
      mandatory: true,
    },
    {
      title: 'Personal Information Forms',
      description: 'Required for every Director, Shareholder, UBO, and Compliance Officer.',
      mandatory: true,
    },
    {
      title: 'Business Plan, Financial Statements & SOF/SOW Proof',
      description: 'Detailed operational plan, financial projections, and verified Source of Funds/Wealth.',
      mandatory: true,
    },
    {
      title: 'T&Cs, AML/KYC Policies, RNG Certificates & Domain Proof',
      description: 'Website compliance pack, responsible gaming rules, and supplier/resale agreements.',
      mandatory: true,
    },
  ],
  documentsClosing:
    'Company formation typically takes 7–10 business days, followed by 1–2 months for licence review and issuance.',
  processHeading: 'Step-by-Step Nevis Licensing Process',
  processIntro: 'Follow these four stages to secure your Nevis Gaming Licence:',
  applicationProcessSteps: [
    {
      step: 1,
      title: 'Incorporate Nevis Business Corporation (NBC)',
      text: 'Reserve your company name, file Articles of Incorporation, and appoint a licensed registered agent in Nevis (7–10 business days).',
    },
    {
      step: 2,
      title: 'Compile Due Diligence & Compliance Pack',
      text: 'Prepare Personal Information Forms, UBO declarations, SOF/SOW proof, business plan, AML/KYC policies, and RNG certificates.',
    },
    {
      step: 3,
      title: 'Submit Application & €28,000 Fee',
      text: 'File the complete dossier with the Nevis Online Gaming Authority and pay the non-refundable €28,000 annual fee.',
    },
    {
      step: 4,
      title: 'Approval, Site Seal & Launch',
      text: 'Receive your licence, publish the official interactive site seal, connect your complaints/self-exclusion system, and go live.',
    },
  ],
  processTimingNote:
    'Timeline insight: NBC formation takes ~7–10 business days; licence issuance takes approximately 1–2 months after complete submission.',
  feesHeading: 'Nevis Gaming Licence Fees',
  feesIntro: 'Nevis operates a straightforward annual fee structure:',
  feesTableHeaders: {
    charge: 'Fee Item',
    b2c: 'B2C / B2B Licence',
    b2b: 'Coverage',
  },
  fees: [
    {
      item: 'Annual Licensing Fee',
      amount: '€28,000',
      b2bAmount: 'Includes 2 domains, seal, self-exclusion & public register',
      currency: 'EUR',
      source: 'Nevis Online Gaming Authority',
    },
  ],
  feesSupportingText: [
    'Additional costs include Nevis Business Corporation (NBC) incorporation, registered agent fees, optional European subsidiary setup for card/merchant acquiring, and platform software.',
  ],
  obligationsHeading: 'Prohibited Jurisdictions & Ongoing Rules',
  obligationsIntro:
    'All Nevis licensees must enforce strict geo-blocking and comply with domain and white-label rules:',
  obligationsText: [
    'Sublicensing is strictly prohibited. White-label setups are reviewed case-by-case and require holding both a B2C and B2B licence with prior authority approval.',
  ],
  ongoingObligations: [
    'Block access from prohibited territories: Australia, Austria, France, Germany, Netherlands, Spain, St. Kitts & Nevis, United Kingdom, and the USA.',
    'Display the official Nevis interactive site seal and maintain public register listing.',
    'Operate only pre-qualified, wholly owned domains (up to 40 domains per licence).',
    'Maintain active KYC/AML, SOF/SOW, and self-exclusion/complaints systems.',
  ],
  platformHeading: 'Launch Your Nevis-Ready Platform with Kvaornux',
  platformIntro:
    'Kvaornux builds turnkey and custom casino & sportsbook software with built-in geo-blocking, KYC/AML workflows, and 150+ certified game providers—ready for Nevis compliance review.',
  platformSupportingCopy:
    'Get single-wallet PAM, compliant T&Cs/responsible gaming tools, and fiat/crypto payment integrations.',
  platformPlanning: {
    casinoTech: 'Turnkey casino & sportsbook platforms built for multi-brand scaling (up to 40 domains).',
    gameAggregation: '10,000+ certified RNG & live dealer games with lab certification support.',
    paymentsAndWallets: 'Fiat PSPs and crypto payment rails with full AML/KYC audit trails.',
    cards: [
      {
        title: 'Turnkey Casino Platform',
        description: 'Full-control casino & sportsbook infrastructure ready for Nevis B2C compliance.',
        linkHref: '/turnkey-casino-software-solutions',
        linkText: 'Explore Turnkey Casino',
      },
      {
        title: 'Game Aggregator API',
        description: '150+ certified game studios with RNG documentation via one unified API.',
        linkHref: '/casino-aggregator-api-solution',
        linkText: 'Explore Game Aggregator API',
      },
      {
        title: 'Crypto Casino Software',
        description: 'Multi-currency fiat & crypto wallets with automated geo-blocking and KYC.',
        linkHref: '/crypto-casino-software',
        linkText: 'Explore Crypto Casino Software',
      },
    ],
  },
  faqs: [
    {
      question: 'What is a Nevis Gaming Licence?',
      answer:
        'A Nevis Gaming Licence is an official government-backed authorization issued under the Nevis Business Corporation Ordinance (NBCO) by the Nevis Online Gaming Authority.',
    },
    {
      question: 'How much does a Nevis gaming licence cost?',
      answer:
        'The annual licensing fee is €28,000, covering application review, 2 domain URLs, the official interactive site seal, access to the complaints/self-exclusion platform, and public register listing.',
    },
    {
      question: 'How long does it take to get a Nevis gaming licence?',
      answer:
        'Nevis Business Corporation (NBC) formation takes 7–10 business days, and licence issuance takes approximately 1–2 months after submitting all required forms and due diligence.',
    },
    {
      question: 'How many domains can I operate under one Nevis licence?',
      answer:
        'Two domains are included by default, and licensees can register up to 40 wholly owned domains in total, subject to pre-qualification.',
    },
    {
      question: 'Can I sublicense or run white-labels under Nevis?',
      answer:
        'Sublicensing is not permitted. White-label setups are allowed only case-by-case and require holding both a B2C and B2B licence with prior authority approval.',
    },
    {
      question: 'Which countries are restricted under a Nevis gaming licence?',
      answer:
        'Operators must geo-block Australia, Austria, France, Germany, Netherlands, Spain, St. Kitts & Nevis, the United Kingdom, and the USA.',
    },
  ],
  sources: [
    {
      title: 'Nevis Online Gaming Authority & NBCO Framework',
      verified: true,
      notes: 'Nevis Business Corporation Ordinance licensing framework',
    },
  ],
  reviewDateLabel: 'Sources checked:',
  reviewDate: '9 November 2026',
};
