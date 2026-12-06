import type { Metadata } from 'next';
import ChecklistClient from './ChecklistClient';

export const metadata: Metadata = {
  title: 'Online Casino Licensing Checklist for Operators',
  description:
    'Prepare for an online casino licence application. Organize your target markets, company documents, budget, games, payments and software requirements.',
  alternates: {
    canonical: 'https://kvaornux.com/igaming-licensing/checklist',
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
    title: 'Online Casino Licensing Checklist for Operators | Kvaornux',
    description:
      'Prepare for an online casino licence application. Organize your target markets, company documents, budget, games, payments and software requirements.',
    url: 'https://kvaornux.com/igaming-licensing/checklist',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Online Casino Licensing Checklist for Operators | Kvaornux',
    description:
      'Prepare for an online casino licence application. Organize your target markets, company documents, budget, games, payments and software requirements.',
  },
};

export default function LicensingChecklistPage() {
  const pageUrl = 'https://kvaornux.com/igaming-licensing/checklist';
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://kvaornux.com/' },
      { '@type': 'ListItem', position: 2, name: 'iGaming Licensing', item: 'https://kvaornux.com/igaming-licensing' },
      { '@type': 'ListItem', position: 3, name: 'Licensing Checklist', item: pageUrl },
    ],
  };
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Online Casino Licensing Checklist for Operators',
    description:
      'Prepare for an online casino licence application. Organize your target markets, company documents, budget, games, payments and software requirements.',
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
      <ChecklistClient />
    </>
  );
}

