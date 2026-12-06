import type { Metadata } from 'next';
import GameAggregatorVsDirectBlogClient from './GameAggregatorVsDirectBlogClient';

export const metadata: Metadata = {
  title: {
    absolute: 'Game Aggregator vs Direct Provider Integration | Kvaornux',
  },
  description:
    'Compare casino game aggregation with direct provider integration, including API architecture, maintenance, commercial control, scalability and operational differences.',
  alternates: {
    canonical: '/blog/game-aggregator-vs-direct-provider-integration',
  },
  openGraph: {
    title: 'Game Aggregator vs Direct Provider Integration | Kvaornux',
    description:
      'Compare casino game aggregation with direct provider integration, including API architecture, maintenance, commercial control, scalability and operational differences.',
    url: 'https://kvaornux.com/blog/game-aggregator-vs-direct-provider-integration',
    siteName: 'Kvaornux',
    type: 'article',
    images: [
      {
        url: 'https://kvaornux.com/assets/og-image.webp',
        width: 1200,
        height: 630,
        alt: 'Game Aggregator vs Direct Provider Integration | Kvaornux',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Game Aggregator vs Direct Provider Integration | Kvaornux',
    description:
      'Compare casino game aggregation with direct provider integration, including API architecture, maintenance, commercial control, scalability and operational differences.',
    images: ['https://kvaornux.com/assets/og-image.webp'],
  },
};

export default function Page() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: 'Game Aggregator vs Direct Game Provider Integration',
    description:
      'Compare casino game aggregation with direct provider integration, including API architecture, maintenance, commercial control, scalability and operational differences.',
    image: 'https://kvaornux.com/assets/og-image.webp',
    url: 'https://kvaornux.com/blog/game-aggregator-vs-direct-provider-integration',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': 'https://kvaornux.com/blog/game-aggregator-vs-direct-provider-integration',
    },
    datePublished: '2026-09-25',
    dateModified: '2026-09-25',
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
    publisher: {
      '@type': 'Organization',
      name: 'Kvaornux',
      logo: {
        '@type': 'ImageObject',
        url: 'https://kvaornux.com/assets/logo.webp',
      },
    },
  };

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
        name: 'Blog',
        item: 'https://kvaornux.com/blog',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Game Aggregator vs Direct Game Provider Integration',
        item: 'https://kvaornux.com/blog/game-aggregator-vs-direct-provider-integration',
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <GameAggregatorVsDirectBlogClient />
    </>
  );
}
