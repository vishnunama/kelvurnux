import type { Metadata } from 'next';
import { faqList } from './faqData';
import WhiteLabelCasinoCostClient from './WhiteLabelCasinoCostClient';

export const metadata: Metadata = {
  title: {
    absolute: 'White Label Casino Cost & Online Casino Pricing Guide | Kvaornux',
  },
  description:
    'Understand white label casino cost, white label casino pricing, and how much it costs to start an online casino across white label, turnkey, and custom builds.',
  robots: { index: true, follow: true },
  alternates: { canonical: '/blog/white-label-casino-cost' },
  openGraph: {
    title: 'White Label Casino Cost & Online Casino Pricing Guide | Kvaornux',
    description:
      'Understand white label casino cost, white label casino pricing, and how much it costs to start an online casino across white label, turnkey, and custom builds.',
    url: 'https://kvaornux.com/blog/white-label-casino-cost',
    siteName: 'Kvaornux',
    type: 'article',
    images: [{ url: 'https://kvaornux.com/assets/features/gambling-software-for-sale-banner.webp', width: 1200, height: 630, alt: 'White Label Casino Cost and Pricing Guide | Kvaornux' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'White Label Casino Cost & Online Casino Pricing Guide | Kvaornux',
    description:
      'Understand white label casino cost, white label casino pricing, and how much it costs to start an online casino across white label, turnkey, and custom builds.',
    images: ['https://kvaornux.com/assets/features/gambling-software-for-sale-banner.webp'],
  },
};

export default function Page() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: 'White Label Casino Cost & Online Casino Pricing Guide (2026)',
    description:
      'Understand white label casino cost, white label casino pricing, and how much it costs to start an online casino across white label, turnkey, and custom builds.',
    image: 'https://kvaornux.com/assets/features/gambling-software-for-sale-banner.webp',
    url: 'https://kvaornux.com/blog/white-label-casino-cost',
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
      { '@type': 'ListItem', position: 3, name: 'White Label Casino Cost Guide', item: 'https://kvaornux.com/blog/white-label-casino-cost' },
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
      <WhiteLabelCasinoCostClient />
    </>
  );
}
