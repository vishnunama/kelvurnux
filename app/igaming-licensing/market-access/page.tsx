import type { Metadata } from 'next';
import MarketAccessClient from './MarketAccessClient';

export const metadata: Metadata = {
  title: 'iGaming Market Access Guide for Operators',
  description:
    'Learn what to check before offering online casino or sports betting in a new market, from local licensing and advertising to payments and player controls.',
  alternates: {
    canonical: 'https://kvaornux.com/igaming-licensing/market-access',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  openGraph: {
    title: 'iGaming Market Access Guide for Operators | Kvaornux',
    description:
      'Learn what to check before offering online casino or sports betting in a new market, from local licensing and advertising to payments and player controls.',
    url: 'https://kvaornux.com/igaming-licensing/market-access',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'iGaming Market Access Guide for Operators | Kvaornux',
    description:
      'Learn what to check before offering online casino or sports betting in a new market, from local licensing and advertising to payments and player controls.',
  },
};

export default function MarketAccessPage() {
  const pageUrl = 'https://kvaornux.com/igaming-licensing/market-access';
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://kvaornux.com/' },
      { '@type': 'ListItem', position: 2, name: 'iGaming Licensing', item: 'https://kvaornux.com/igaming-licensing' },
      { '@type': 'ListItem', position: 3, name: 'Market Access Guide', item: pageUrl },
    ],
  };
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'iGaming Market Access Guide for Operators',
    description:
      'Learn what to check before offering online casino or sports betting in a new market, from local licensing and advertising to payments and player controls.',
    mainEntityOfPage: { '@type': 'WebPage', '@id': pageUrl },
    author: { '@type': 'Organization', name: 'Kvaornux', url: 'https://kvaornux.com' },
    publisher: {
      '@type': 'Organization',
      name: 'Kvaornux',
      url: 'https://kvaornux.com',
      logo: { '@type': 'ImageObject', url: 'https://kvaornux.com/assets/logo.webp' },
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <MarketAccessClient />
    </>
  );
}

