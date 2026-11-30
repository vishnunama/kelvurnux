import type { Metadata } from 'next';
import JurisdictionDetailClient from '../JurisdictionDetailClient';
import { mwaliData } from './data';

export const metadata: Metadata = {
  title: 'Mwali (Moheli) Gaming Licence: Costs, Requirements & Fast Launch | Kvaornux',
  description:
    'Complete guide to the Mwali (Mohéli) Gaming Licence regulated by MISA: ~€15,000–€17,500 bundled cost, 1–3 week (~1 month) approval, IBC setup, crypto-friendly scope, and turnkey software.',
  keywords: [
    'Mwali Gaming Licence',
    'Moheli Gaming Licence',
    'MISA gaming license',
    'Mwali International Services Authority',
    'Moheli casino licence cost',
    'Comoros gaming licence',
  ],
  alternates: {
    canonical: 'https://kvaornux.com/igaming-licensing/mwali',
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
    title: 'Mwali (Moheli) Gaming Licence: Costs, Requirements & Fast Launch | Kvaornux',
    description:
      'Fast, low-cost Mwali (Mohéli) Gaming Licence under MISA: ~1 month approval, IBC incorporation, multi-domain flexibility, and crypto compatibility.',
    url: 'https://kvaornux.com/igaming-licensing/mwali',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mwali (Moheli) Gaming Licence: Costs & Requirements | Kvaornux',
    description:
      'Mwali International Services Authority (MISA) licensing guide: fees, IBC setup, timeline, and crypto casino readiness.',
  },
};

export default function MwaliLicensingPage() {
  return <JurisdictionDetailClient data={mwaliData} />;
}
