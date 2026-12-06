import type { Metadata } from 'next';
import { faqList } from './faqData';
import SweepstakesCostClient from './SweepstakesCostClient';

export const metadata: Metadata = {
  title: {
    absolute: 'Sweepstakes Casino Development Cost & Pricing Guide | Kvaornux',
  },
  description:
    'Understand sweepstakes casino development cost across turnkey and custom builds, including dual-currency wallets, AMOE, game integrations, KYC, and geolocation.',
  robots: { index: true, follow: true },
  alternates: { canonical: '/blog/sweepstakes-casino-development-cost' },
  openGraph: {
    title: 'Sweepstakes Casino Development Cost & Pricing Guide | Kvaornux',
    description:
      'Understand sweepstakes casino development cost across turnkey and custom builds, including dual-currency wallets, AMOE, game integrations, KYC, and geolocation.',
    url: 'https://kvaornux.com/blog/sweepstakes-casino-development-cost',
    siteName: 'Kvaornux',
    type: 'article',
    images: [{ url: 'https://kvaornux.com/assets/features/choosing-sweepstakes-casino-software-provider-banner.webp', width: 1200, height: 630, alt: 'Sweepstakes Casino Development Cost Guide | Kvaornux' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sweepstakes Casino Development Cost & Pricing Guide | Kvaornux',
    description:
      'Understand sweepstakes casino development cost across turnkey and custom builds, including dual-currency wallets, AMOE, game integrations, KYC, and geolocation.',
    images: ['https://kvaornux.com/assets/features/choosing-sweepstakes-casino-software-provider-banner.webp'],
  },
};

export default function Page() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: 'Sweepstakes Casino Development Cost: Turnkey vs. Custom Guide',
    description:
      'Understand sweepstakes casino development cost across turnkey and custom builds, including dual-currency wallets, AMOE, game integrations, KYC, and geolocation.',
    image: 'https://kvaornux.com/assets/features/choosing-sweepstakes-casino-software-provider-banner.webp',
    url: 'https://kvaornux.com/blog/sweepstakes-casino-development-cost',
    datePublished: '2026-12-03',
    dateModified: '2026-12-03',
    author: {
      "@type": "Person",
      name: "Rajesh Kumar",
      jobTitle: "Co-Founder & CEO",
      url: "https://www.linkedin.com/in/rajesh-kumar-2055b83b7/",
      sameAs: ["https://www.linkedin.com/in/rajesh-kumar-2055b83b7/"],
      worksFor: {
        "@type": "Organization",
        name: "Kvaornux",
        url: "https://kvaornux.com",
      },
    },
    publisher: { '@type': 'Organization', name: 'Kvaornux', url: 'https://kvaornux.com/' },
  };
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://kvaornux.com/' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://kvaornux.com/blog' },
      { '@type': 'ListItem', position: 3, name: 'Sweepstakes Casino Development Cost', item: 'https://kvaornux.com/blog/sweepstakes-casino-development-cost' },
    ],
  };
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqList.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  };

  return (
    <>
      {[articleSchema, breadcrumbSchema, faqSchema].map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
      <SweepstakesCostClient />
    </>
  );
}
