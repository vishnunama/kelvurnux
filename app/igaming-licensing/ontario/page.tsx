import type { Metadata } from 'next';
import JurisdictionDetailClient from '../JurisdictionDetailClient';
import { ontarioData } from './data';

export const metadata: Metadata = {
  title: 'Ontario Gaming Licence (AGCO & iGO): Costs, Taxes & Requirements | Kvaornux',
  description:
    'Complete guide to entering Ontario’s regulated Tier-1 iGaming market (AGCO & iGaming Ontario): CA$100,000 annual fee per site, Technical Systems Evaluation, 15%–25% GGR tax, and 6–9 month timeline.',
  keywords: [
    'Ontario Gaming Licence',
    'AGCO iGaming registration',
    'iGaming Ontario licence cost',
    'Ontario casino licence requirements',
    'Ontario sportsbook licence',
  ],
  alternates: {
    canonical: 'https://kvaornux.com/igaming-licensing/ontario',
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
    title: 'Ontario Gaming Licence (AGCO & iGO): Costs, Taxes & Requirements | Kvaornux',
    description:
      'Access Canada’s largest regulated provincial iGaming market: AGCO registration, iGaming Ontario agreement, CA$100,000/site fee, and technical systems evaluation.',
    url: 'https://kvaornux.com/igaming-licensing/ontario',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ontario Gaming Licence (AGCO & iGO): Costs & Requirements | Kvaornux',
    description:
      'Tier-1 Ontario iGaming licensing guide: AGCO Registrar’s Standards, fees, GGR taxes, and enterprise software readiness.',
  },
};

export default function OntarioLicensingPage() {
  return <JurisdictionDetailClient data={ontarioData} />;
}
