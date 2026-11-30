import type { Metadata } from 'next';
import JurisdictionDetailClient from '../JurisdictionDetailClient';
import { curacaoData } from './data';

export const metadata: Metadata = {
  title: 'Curaçao Gaming Licence (LOK): Costs, Requirements & Application | Kvaornux',
  description:
    'Complete guide to the Curaçao Gaming Licence under the LOK framework (CGA): B2C & B2B costs (€4,592 application, €47,450/yr B2C), N.V./B.V. company & resident director requirements, 4–6 month timeline, and crypto casino readiness.',
  keywords: [
    'Curacao Gaming Licence',
    'Curacao iGaming License',
    'Curacao LOK licence',
    'Curaçao Gaming Authority CGA',
    'Curacao casino licence cost',
    'Curacao B2C B2B gaming licence',
    'crypto casino licence Curacao',
  ],
  alternates: {
    canonical: 'https://kvaornux.com/igaming-licensing/curacao',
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
    title: 'Curaçao Gaming Licence (LOK): Costs, Requirements & Application | Kvaornux',
    description:
      'Everything operators need to know about the Curaçao Gaming Licence (LOK / CGA): B2C & B2B fees, N.V./B.V. setup, AML/KYC rules, 4–6 month timeline, and platform readiness.',
    url: 'https://kvaornux.com/igaming-licensing/curacao',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Curaçao Gaming Licence (LOK): Costs & Requirements | Kvaornux',
    description:
      'Curaçao Gaming Authority (CGA) LOK licensing guide: costs, requirements, B2C vs B2B, crypto compatibility, and turnkey software.',
  },
};

export default function CuracaoLicensingPage() {
  return <JurisdictionDetailClient data={curacaoData} />;
}

