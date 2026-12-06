import type { Metadata } from 'next';
import { faqList } from './faqData';
import SportsbookPricingClient from './SportsbookPricingClient';

export const metadata: Metadata = {
  title: {
    absolute: 'Sportsbook Software Pricing & White Label Cost Guide | Kvaornux',
  },
  description:
    'Compare sportsbook software pricing, sportsbook software cost, and white label sportsbook cost across turnkey, white label, and API integration models.',
  robots: { index: true, follow: true },
  alternates: { canonical: '/blog/sportsbook-software-pricing' },
  openGraph: {
    title: 'Sportsbook Software Pricing & White Label Cost Guide | Kvaornux',
    description:
      'Compare sportsbook software pricing, sportsbook software cost, and white label sportsbook cost across turnkey, white label, and API integration models.',
    url: 'https://kvaornux.com/blog/sportsbook-software-pricing',
    siteName: 'Kvaornux',
    type: 'article',
    images: [{ url: 'https://kvaornux.com/assets/features/white-label-sportsbook-providers-banner.webp', width: 1200, height: 630, alt: 'Sportsbook Software Pricing and Cost Guide | Kvaornux' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sportsbook Software Pricing & White Label Cost Guide | Kvaornux',
    description:
      'Compare sportsbook software pricing, sportsbook software cost, and white label sportsbook cost across turnkey, white label, and API integration models.',
    images: ['https://kvaornux.com/assets/features/white-label-sportsbook-providers-banner.webp'],
  },
};

export default function Page() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: 'Sportsbook Software Pricing: White Label, Turnkey & API Cost Guide',
    description:
      'Compare sportsbook software pricing, sportsbook software cost, and white label sportsbook cost across turnkey, white label, and API integration models.',
    image: 'https://kvaornux.com/assets/features/white-label-sportsbook-providers-banner.webp',
    url: 'https://kvaornux.com/blog/sportsbook-software-pricing',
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
      { '@type': 'ListItem', position: 3, name: 'Sportsbook Software Pricing', item: 'https://kvaornux.com/blog/sportsbook-software-pricing' },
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
      <SportsbookPricingClient />
    </>
  );
}
