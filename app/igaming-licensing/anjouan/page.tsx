import type { Metadata } from 'next';
import JurisdictionDetailClient from '../JurisdictionDetailClient';
import { anjouanData } from './data';

export const metadata: Metadata = {
  title: 'Anjouan Gaming Licence: Costs, Requirements & Fast Approval | Kvaornux',
  description:
    'Complete guide to the Anjouan Gaming Licence (AOFA): €17,828 fee, 4–6 week approval, B2C & B2B coverage, crypto & Web3 compatibility, 2 included domains, and turnkey casino software.',
  keywords: [
    'Anjouan Gaming Licence',
    'Anjouan iGaming License',
    'AOFA gaming licence',
    'Anjouan casino licence cost',
    'crypto casino licence Anjouan',
    'Anjouan B2C B2B gaming licence',
  ],
  alternates: {
    canonical: 'https://kvaornux.com/igaming-licensing/anjouan',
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
    title: 'Anjouan Gaming Licence: Costs, Requirements & Fast Approval | Kvaornux',
    description:
      'Launch fast with an Anjouan Gaming Licence: €17,828 initial fee, 4–6 week approval, crypto-friendly framework, and B2C/B2B coverage.',
    url: 'https://kvaornux.com/igaming-licensing/anjouan',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Anjouan Gaming Licence: Costs & Requirements | Kvaornux',
    description:
      'Anjouan Offshore Finance Authority (AOFA) licensing guide: fees, timeline, B2C/B2B rules, and crypto casino readiness.',
  },
};

export default function AnjouanLicensingPage() {
  return <JurisdictionDetailClient data={anjouanData} />;
}
