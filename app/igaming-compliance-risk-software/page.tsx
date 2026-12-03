import type { Metadata } from 'next';
import IgamingComplianceRiskClient from './IgamingComplianceRiskClient';
import { COMPLIANCE_RISK_FAQS } from './faqData';

export const metadata: Metadata = {
  title: {
    absolute: 'iGaming Fraud Detection & Compliance Software | Kvaornux',
  },
  description:
    'Enterprise iGaming fraud detection software, iGaming fraud prevention, iGaming KYC integration, geolocation, and iGaming compliance software for casino and sportsbook operators.',
  alternates: {
    canonical: 'https://kvaornux.com/igaming-compliance-risk-software',
  },
  openGraph: {
    title: 'iGaming Fraud Detection & Compliance Software | Kvaornux',
    description:
      'Enterprise iGaming fraud detection software, iGaming fraud prevention, iGaming KYC integration, geolocation, and iGaming compliance software for casino and sportsbook operators.',
    url: 'https://kvaornux.com/igaming-compliance-risk-software',
    siteName: 'Kvaornux',
    type: 'website',
    images: [
      {
        url: 'https://kvaornux.com/assets/features/igaming-security-risk-management-aml-kyc.webp',
        width: 1200,
        height: 630,
        alt: 'iGaming Fraud Prevention and Compliance Software | Kvaornux',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'iGaming Fraud Detection & Compliance Software | Kvaornux',
    description:
      'Enterprise iGaming fraud detection software, iGaming fraud prevention, iGaming KYC integration, geolocation, and iGaming compliance software for casino and sportsbook operators.',
    images: ['https://kvaornux.com/assets/features/igaming-security-risk-management-aml-kyc.webp'],
  },
};

export default function IgamingComplianceRiskPage() {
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
        name: 'iGaming Fraud & Compliance Software',
        item: 'https://kvaornux.com/igaming-compliance-risk-software',
      },
    ],
  };

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': 'https://kvaornux.com/igaming-compliance-risk-software#service',
    name: 'iGaming Fraud Prevention, KYC & Compliance Software',
    serviceType: 'B2B iGaming Fraud Prevention, KYC & Geolocation Engineering',
    description:
      'Real-time iGaming fraud prevention, third-party iGaming KYC integration, iGaming geolocation integration, and responsible gaming software for operators.',
    url: 'https://kvaornux.com/igaming-compliance-risk-software',
    provider: {
      '@type': 'Organization',
      '@id': 'https://kvaornux.com/#organization',
      name: 'Kvaornux',
      url: 'https://kvaornux.com/',
    },
    areaServed: 'Global',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'iGaming Fraud & Compliance Packages',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Core KYC & Geo Module',
            description:
              'Third-party KYC/AML API adapters, country and state geofencing rules, and VPN/proxy detection.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Full Fraud & Compliance Suite',
            description:
              'Device fingerprinting, multi-account alerts, bonus abuse detection, responsible gaming limits, and audit-ready review queues.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Custom Enterprise Risk Engine',
            description:
              'Custom risk-scoring rules, multi-brand cross-exclusion sync, and optional source code ownership.',
          },
        },
      ],
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: COMPLIANCE_RISK_FAQS.map((faq) => ({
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
      <IgamingComplianceRiskClient />
    </>
  );
}
