import type { Metadata } from 'next';
import CasinoAffiliateAgentClient from './CasinoAffiliateAgentClient';
import { AFFILIATE_AGENT_FAQS } from './faqData';

export const metadata: Metadata = {
  title: {
    absolute: 'iGaming Affiliate Software & Agent Management | Kvaornux',
  },
  description:
    'Enterprise iGaming affiliate software and casino affiliate management software. Track RevShare, CPA, hybrid deals, S2S postbacks, and multi-tier agent networks in real time.',
  alternates: {
    canonical: 'https://kvaornux.com/casino-affiliate-agent-software',
  },
  openGraph: {
    title: 'iGaming Affiliate Software & Agent Management | Kvaornux',
    description:
      'Enterprise iGaming affiliate software and casino affiliate management software. Track RevShare, CPA, hybrid deals, S2S postbacks, and multi-tier agent networks in real time.',
    url: 'https://kvaornux.com/casino-affiliate-agent-software',
    siteName: 'Kvaornux',
    type: 'website',
    images: [
      {
        url: 'https://kvaornux.com/assets/features/igaming-financial-reconciliation-auto-invoices.webp',
        width: 1200,
        height: 630,
        alt: 'iGaming Affiliate Software and Casino Agent Management System | Kvaornux',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'iGaming Affiliate Software & Agent Management | Kvaornux',
    description:
      'Enterprise iGaming affiliate software and casino affiliate management software. Track RevShare, CPA, hybrid deals, S2S postbacks, and multi-tier agent networks in real time.',
    images: ['https://kvaornux.com/assets/features/igaming-financial-reconciliation-auto-invoices.webp'],
  },
};

export default function CasinoAffiliateAgentPage() {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://kvaornux.com/',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Solutions',
        item: 'https://kvaornux.com/solutions',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'iGaming Affiliate & Agent Software',
        item: 'https://kvaornux.com/casino-affiliate-agent-software',
      },
    ],
  };

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': 'https://kvaornux.com/casino-affiliate-agent-software#service',
    name: 'iGaming Affiliate Software & Casino Agent Management System',
    serviceType: 'B2B iGaming Affiliate Tracking & Agent Management Software',
    description:
      'iGaming affiliate platform, casino affiliate management software, S2S tracking, RevShare/CPA commission engines, and multi-tier casino agent management systems.',
    url: 'https://kvaornux.com/casino-affiliate-agent-software',
    provider: {
      '@type': 'Organization',
      '@id': 'https://kvaornux.com/#organization',
      name: 'Kvaornux',
      url: 'https://kvaornux.com/',
    },
    areaServed: 'Global',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Affiliate & Agent Software Packages',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Affiliate Tracking Module',
            description:
              'S2S postbacks, tracking links, promo codes, RevShare/CPA/hybrid plans, and real-time NGR reporting.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Full Affiliate & Agent Platform',
            description:
              'Multi-tier sub-affiliate and agent hierarchies, custom NGR deduction rules, fraud checks, and automated invoicing.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Custom Multi-Brand Network',
            description:
              'Cross-brand partner portal, custom ERP sync, and optional source code ownership.',
          },
        },
      ],
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: AFFILIATE_AGENT_FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <CasinoAffiliateAgentClient />
    </>
  );
}
