import type { Metadata } from 'next';
import JurisdictionDetailClient from '../JurisdictionDetailClient';
import { tobiqueData } from './data';

export const metadata: Metadata = {
  title: 'Tobique Gaming Licence: Costs, Requirements & Fast Approval | Kvaornux',
  description:
    'Complete guide to the Tobique iGaming Licence: 6–8 week (1–2 month) approval, low cost, zero corporate/income tax, global casino & sportsbook coverage, and turnkey software readiness.',
  keywords: [
    'Tobique Gaming Licence',
    'Tobique iGaming License',
    'Tobique Gaming Commission',
    'Tobique casino licence cost',
    'Tobique sportsbook licence',
  ],
  alternates: {
    canonical: 'https://kvaornux.com/igaming-licensing/tobique',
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
    title: 'Tobique Gaming Licence: Costs, Requirements & Fast Approval | Kvaornux',
    description:
      'Launch globally with a Tobique iGaming Licence: 6–8 week approval, cost-effective pricing, zero corporate tax, and full casino & sportsbook coverage.',
    url: 'https://kvaornux.com/igaming-licensing/tobique',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tobique Gaming Licence: Costs & Requirements | Kvaornux',
    description:
      'Tobique iGaming Licence guide: 1–2 month timeline, requirements, casino & sportsbook scope, and turnkey software.',
  },
};

export default function TobiqueLicensingPage() {
  return <JurisdictionDetailClient data={tobiqueData} />;
}
