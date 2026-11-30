import type { Metadata } from 'next';
import JurisdictionDetailClient from '../JurisdictionDetailClient';
import { nevisData } from './data';

export const metadata: Metadata = {
  title: 'Nevis Gaming Licence: Costs, Requirements & B2C/B2B Guide | Kvaornux',
  description:
    'Complete guide to the Nevis Online Gaming Licence (Nevis Online Gaming Authority): €28,000 annual fee, 1–2 month approval, Nevis Business Corporation (NBC) setup, up to 40 domains, B2C & B2B rules.',
  keywords: [
    'Nevis Gaming Licence',
    'Nevis Online Gaming Authority',
    'Nevis iGaming License',
    'Nevis Business Corporation gaming',
    'Nevis casino licence cost',
  ],
  alternates: {
    canonical: 'https://kvaornux.com/igaming-licensing/nevis',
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
    title: 'Nevis Gaming Licence: Costs, Requirements & B2C/B2B Guide | Kvaornux',
    description:
      'Government-backed Nevis Online Gaming Licence: €28,000/yr fee, 1–2 month approval, 2–40 domains, and full B2C & B2B requirements.',
    url: 'https://kvaornux.com/igaming-licensing/nevis',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nevis Gaming Licence: Costs & Requirements | Kvaornux',
    description:
      'Nevis Online Gaming Authority licensing guide: fees, NBC formation, B2C vs B2B, and turnkey casino software.',
  },
};

export default function NevisLicensingPage() {
  return <JurisdictionDetailClient data={nevisData} />;
}
