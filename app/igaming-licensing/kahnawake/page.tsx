import type { Metadata } from 'next';
import JurisdictionDetailClient from '../JurisdictionDetailClient';
import { kahnawakeData } from './data';

export const metadata: Metadata = {
  title: 'Kahnawake Gaming Licence (CPA): Costs, Requirements & Application | Kvaornux',
  description:
    'Complete guide to the Kahnawake Gaming Licence (Client Provider Authorization) from the Kahnawake Gaming Commission: US$35,000–US$40,000 fees, hosting in Kahnawà:ke, Key Person Permits, and turnkey platform readiness.',
  keywords: [
    'Kahnawake Gaming Licence',
    'Kahnawake Gaming Commission',
    'Client Provider Authorization CPA',
    'Kahnawake casino licence cost',
    'Kahnawake iGaming license',
  ],
  alternates: {
    canonical: 'https://kvaornux.com/igaming-licensing/kahnawake',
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
    title: 'Kahnawake Gaming Licence (CPA): Costs, Requirements & Application | Kvaornux',
    description:
      'Everything you need to know about the Kahnawake Gaming Commission (KGC) Client Provider Authorization: fees, hosting, Key Person vetting, and platform setup.',
    url: 'https://kvaornux.com/igaming-licensing/kahnawake',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kahnawake Gaming Licence (CPA): Costs & Requirements | Kvaornux',
    description:
      'Kahnawake Gaming Commission licensing guide: CPA fees, Kahnawà:ke hosting, Key Person Permits, and iGaming software.',
  },
};

export default function KahnawakeLicensingPage() {
  return <JurisdictionDetailClient data={kahnawakeData} />;
}
