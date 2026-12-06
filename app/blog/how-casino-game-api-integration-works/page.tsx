import type { Metadata } from 'next';
import CasinoGameApiIntegrationBlogClient from './CasinoGameApiIntegrationBlogClient';

export const metadata: Metadata = {
  title: {
    absolute: 'How Casino Game API Integration Works | Kvaornux',
  },
  description:
    'Learn how casino game API integration works, from authentication and game launch to wallet transactions, bet and win callbacks, refunds, logging and testing.',
  alternates: {
    canonical: '/blog/how-casino-game-api-integration-works',
  },
  openGraph: {
    title: 'How Casino Game API Integration Works | Kvaornux',
    description:
      'Learn how casino game API integration works, from authentication and game launch to wallet transactions, bet and win callbacks, refunds, logging and testing.',
    url: 'https://kvaornux.com/blog/how-casino-game-api-integration-works',
    siteName: 'Kvaornux',
    type: 'article',
    images: [
      {
        url: 'https://kvaornux.com/assets/og-image.webp',
        width: 1200,
        height: 630,
        alt: 'How Casino Game API Integration Works | Kvaornux',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'How Casino Game API Integration Works | Kvaornux',
    description:
      'Learn how casino game API integration works, from authentication and game launch to wallet transactions, bet and win callbacks, refunds, logging and testing.',
    images: ['https://kvaornux.com/assets/og-image.webp'],
  },
};

export default function Page() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: 'How Casino Game API Integration Works',
    description:
      'Learn how casino game API integration works, from authentication and game launch to wallet transactions, bet and win callbacks, refunds, logging and testing.',
    image: 'https://kvaornux.com/assets/og-image.webp',
    url: 'https://kvaornux.com/blog/how-casino-game-api-integration-works',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': 'https://kvaornux.com/blog/how-casino-game-api-integration-works',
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
        name: 'How Casino Game API Integration Works',
        item: 'https://kvaornux.com/blog/how-casino-game-api-integration-works',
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
      <CasinoGameApiIntegrationBlogClient />
    </>
  );
}
