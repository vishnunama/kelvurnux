import { JurisdictionGuideData } from '../types';

export const kahnawakeData: JurisdictionGuideData = {
  slug: 'kahnawake',
  title: 'Kahnawake Gaming Licence (CPA): Costs, Requirements & Application Guide',
  jurisdiction: 'Mohawk Territory of Kahnawà:ke (Canada)',
  summary:
    'Established in 1996, the Kahnawake Gaming Commission (KGC) is one of the longest-standing and most trusted iGaming regulators in the world. A Kahnawake Client Provider Authorization (CPA) delivers global credibility, competitive tax advantages, and Tier-1 technical infrastructure for online casinos, sportsbooks, and poker rooms.',
  status: 'verified',
  noticeText: '',
  heroTags: ['Kahnawake Gaming Commission', 'CPA Licence', 'Trusted Since 1996', 'Casino, Sportsbook & Poker'],
  overviewHeading: 'Why Choose a Kahnawake Gaming Licence?',
  overviewText: [
    'Located in the Mohawk Territory of Kahnawà:ke in Canada, the Kahnawake Gaming Commission (KGC) has regulated international interactive gaming for nearly three decades—making it one of the most respected licensing authorities in the industry.',
    'A Kahnawake Client Provider Authorization (CPA) gives operators global recognition with banks, payment processors, and tier-1 game studios, backed by favorable tax treatment and high-availability local hosting infrastructure in Kahnawà:ke.',
    'Compared to Tier-1 European or provincial regimes, Kahnawake combines rigorous player-protection and AML standards with cost-effective annual renewals (up to 6 domains included in the regular annual fee).',
  ],
  facts: [
    { label: 'Approval Timeline', value: 'Case-dependent' },
    { label: 'Cost Level', value: 'Moderate' },
    { label: 'Permitted Scope', value: 'Casino, Sportsbook, Poker' },
    { label: 'Market Standing', value: 'Trusted authority' },
    { label: 'Regulator', value: 'Kahnawake Gaming Commission (KGC)' },
    { label: 'Primary Permit', value: 'Client Provider Authorization (CPA)' },
    { label: 'Application Fee', value: 'US$35,000 (US$40,000 from 1 Jan 2027, incl. Year 1)' },
    { label: 'Annual Renewal Fee', value: 'US$20,000 regular (up to 6 domains; US$500/yr extra)' },
  ],
  factsNote:
    'Note: KGC application fees include Year 1 licensing. Local Kahnawà:ke hosting, Key Person Permit fees, Control System testing, and software costs are separate.',
  authorityHeading: 'Kahnawake Gaming Commission & Permit Verification',
  authorityText: [
    'The Kahnawake Gaming Commission (KGC) enforces strict regulatory oversight, continuous player-dispute mediation, and mandatory local server hosting through Mohawk Internet Technologies (MIT) or approved facilities in Kahnawà:ke.',
    'You can verify any active CPA holder, approved domain, or Key Person status directly on the official KGC permit holders register.',
  ],
  licensingAuthority: {
    name: 'Kahnawake Gaming Commission (KGC)',
    description:
      'Regulates interactive gaming operators (CPA), key persons (KPP), and local hosting facilities in Kahnawà:ke.',
    officialResources: [
      {
        name: 'KGC Permit Holders Register',
        url: 'https://www.gamingcommission.ca/interactive-gaming/permit-holders/',
        verified: true,
        linkLabel: 'View KGC Permit Holders',
        description: 'Official register of active Kahnawake CPA licence holders.',
      },
    ],
  },
  eligibilityHeading: 'Kahnawake Gaming Licence Requirements',
  eligibilityIntro:
    'To qualify for a Kahnawake Client Provider Authorization (CPA), applicants must satisfy corporate, technical, and personnel vetting rules:',
  eligibilityText: [
    'KGC requires all interactive gaming operations under a CPA to be hosted from the licensed hosting facility in Kahnawà:ke, alongside formal Key Person Permit (KPP) vetting for executives and compliance officers.',
  ],
  eligibilityRequirements: [
    'Corporate Entity: Validly incorporated company with transparent UBO and shareholding structure.',
    'Kahnawà:ke Hosting: Primary gaming servers and equipment hosted at the approved facility in Kahnawà:ke.',
    'Key Person Permits (KPP): Background checks and individual permits for directors, executives, and key operational staff.',
    'Control System Submission (CSS): Full technical documentation of your platform, RNG, wallet architecture, and security controls.',
    'Player Protection & AML: Documented AML/KYC, responsible gaming, and complaints-handling procedures.',
  ],
  documentsHeading: 'Required Documents for a Kahnawake CPA',
  documentsIntro: 'Prepare these core filings for the Kahnawake Gaming Commission:',
  applicationDocuments: [
    {
      title: 'Client Provider Authorization (CPA) Application Form',
      description: 'Formal application detailing your entity, planned verticals, and target markets.',
      mandatory: true,
    },
    {
      title: 'Key Person Permit (KPP) Applications',
      description: 'Personal history, police clearances, and financial disclosures for each key person and UBO.',
      mandatory: true,
    },
    {
      title: 'Control System Submission (CSS) & RNG Certifications',
      description: 'Technical architecture, game fairness/RNG lab certificates, and security audit reports.',
      mandatory: true,
    },
    {
      title: 'Business Plan, AML/KYC & Player Protection Policies',
      description: 'Financial projections, T&Cs, responsible gaming rules, and domain ownership proof.',
      mandatory: true,
    },
  ],
  documentsClosing:
    'All due diligence and Control System reviews must be cleared before KGC grants final CPA authorization.',
  processHeading: 'Step-by-Step Kahnawake Licensing Process',
  processIntro: 'Obtaining a Kahnawake gaming licence follows four structured phases:',
  applicationProcessSteps: [
    {
      step: 1,
      title: 'Initial Consultation & Hosting Setup',
      text: 'Scope your casino, sportsbook, or poker operation and arrange server hosting at the licensed facility in Kahnawà:ke.',
    },
    {
      step: 2,
      title: 'Documentation, KPP & Control System Filing',
      text: 'Submit your CPA application, Key Person Permit forms, AML/KYC policies, and Control System Submission alongside the application fee.',
    },
    {
      step: 3,
      title: 'KGC Compliance & Technical Due Diligence',
      text: 'The Commission conducts background checks on key persons and evaluates your platform’s fairness, security, and player-protection controls.',
    },
    {
      step: 4,
      title: 'CPA Issuance & Ongoing Compliance',
      text: 'Receive your Client Provider Authorization (covering up to 6 domains), publish the KGC seal, and maintain continuous compliance.',
    },
  ],
  processTimingNote:
    'Timeline insight: Processing time is case-dependent based on Key Person due diligence and Control System Submission readiness.',
  feesHeading: 'Kahnawake Gaming Licence Fees',
  feesIntro: 'The Kahnawake Gaming Commission publishes the following CPA fee schedule:',
  feesTableHeaders: {
    charge: 'Fee Item',
    b2c: 'CPA Operator',
    b2b: 'Notes',
  },
  fees: [
    {
      item: 'CPA Application Fee (includes Year 1)',
      amount: 'US$35,000',
      b2bAmount: 'US$40,000 from 1 Jan 2027',
      currency: 'USD',
      source: 'KGC Fee Schedule',
    },
    {
      item: 'Annual Renewal Fee (up to 6 domains)',
      amount: 'US$20,000',
      b2bAmount: 'US$500/yr per extra domain',
      currency: 'USD',
      source: 'KGC Fee Schedule',
    },
  ],
  feesSupportingText: [
    'Key Person Permit (KPP) application fees, local Kahnawà:ke hosting charges, RNG lab testing, and platform software costs are budgeted separately.',
  ],
  obligationsHeading: 'Ongoing Compliance & Territory Restrictions',
  obligationsIntro:
    'KGC licensees must uphold strict operational integrity and respect restricted market rules:',
  obligationsText: [
    'A Kahnawake CPA does not authorize operators to target restricted jurisdictions without local licensing (including Ontario, the US, and other locally regulated markets).',
  ],
  ongoingObligations: [
    'Maintain active server hosting in Kahnawà:ke and keep Control System Submissions up to date.',
    'Keep Key Person Permits current for all executives and compliance leads.',
    'Enforce AML/KYC, responsible gaming limits, and KGC dispute-resolution procedures.',
    'Operate only on KGC-approved domains and renew annual CPA fees on time.',
  ],
  platformHeading: 'Build Your Kahnawake-Ready Platform with Kvaornux',
  platformIntro:
    'Kvaornux delivers enterprise-grade casino, sportsbook, and poker software engineered for Kahnawà:ke hosting and Control System Submission compliance.',
  platformSupportingCopy:
    'Launch with single-wallet PAM, 150+ certified game providers, and full audit/reporting tools.',
  platformPlanning: {
    casinoTech: 'Turnkey casino, sportsbook, and poker platforms ready for KGC technical review.',
    gameAggregation: '150+ certified game studios with full RNG and payout auditability.',
    paymentsAndWallets: 'Fiat PSPs and crypto payment integrations with automated KYC/AML workflows.',
    cards: [
      {
        title: 'Turnkey Casino & Sportsbook',
        description: 'Full-ownership platform architecture ready for Kahnawà:ke hosting and CSS review.',
        linkHref: '/turnkey-casino-software-solutions',
        linkText: 'Explore Turnkey Casino',
      },
      {
        title: 'Game Aggregator API',
        description: 'Certified slots, live dealer, poker, and sportsbook feeds in one unified API.',
        linkHref: '/casino-aggregator-api-solution',
        linkText: 'Explore Game Aggregator API',
      },
      {
        title: 'Crypto Casino Software',
        description: 'Multi-currency fiat & crypto wallet infrastructure with strict AML/KYC controls.',
        linkHref: '/crypto-casino-software',
        linkText: 'Explore Crypto Casino Software',
      },
    ],
  },
  faqs: [
    {
      question: 'What is a Kahnawake Gaming Licence (CPA)?',
      answer:
        'A Client Provider Authorization (CPA) is an interactive gaming licence issued by the Kahnawake Gaming Commission (KGC) in Canada, allowing operators to run online casinos, sportsbooks, and poker rooms globally.',
    },
    {
      question: 'How much does a Kahnawake gaming licence cost?',
      answer:
        'The CPA application fee is US$35,000 before 1 January 2027 (rising to US$40,000 from 1 January 2027), which includes Year 1. The regular annual renewal fee is US$20,000 and covers up to 6 domains (US$500/year per additional domain).',
    },
    {
      question: 'Do I need to host my servers in Kahnawà:ke?',
      answer:
        'Yes. KGC regulations require CPA operations to be hosted at the licensed hosting facility within the Mohawk Territory of Kahnawà:ke.',
    },
    {
      question: 'What is a Key Person Permit (KPP)?',
      answer:
        'Every director, executive, or key operational person involved in a KGC-licensed business must undergo background vetting and hold a valid Key Person Permit.',
    },
    {
      question: 'Can a Kahnawake CPA be used to target players in Ontario or the USA?',
      answer:
        'No. Operators targeting Ontario must register with AGCO / iGaming Ontario, and operators must always enforce geo-blocking for prohibited or locally restricted jurisdictions.',
    },
  ],
  sources: [
    {
      title: 'Kahnawake Gaming Commission Official Website',
      url: 'https://www.gamingcommission.ca/',
      verified: true,
      notes: 'Official KGC regulations, fees, and permit holders',
    },
  ],
  reviewDateLabel: 'Sources checked:',
  reviewDate: '9 November 2026',
};
