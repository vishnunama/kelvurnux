import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { preload } from "react-dom";
import HeroSection from "@/src/components/hero/HeroSection";
import FeaturesSection from "@/src/components/features/FeaturesSection";
import BrandValuesSection from "@/src/components/brandvaluessection/Brandvaluessection";

const ProvidersSection = dynamic(() => import("@/src/components/providerssection/ProvidersSection"));
const PaymentGatewaysSection = dynamic(() => import("@/src/components/paymentgateways/PaymentGatewaysSection"));
const SolutionsSection = dynamic(() => import("@/src/components/solutionssection/Solutionssection"));
const StepsSection = dynamic(() => import("@/src/components/stepssection/StepsSection"));
const TestimonialsSection = dynamic(() => import("@/src/components/testimonials/TestimonialsSection"));
const BlogInsightsSection = dynamic(() => import("@/src/components/blogsection/BlogInsightsSection"));
const FAQSection = dynamic(() => import("@/src/components/FAQSection/FAQSection"));
const OpportunitiesSection = dynamic(() => import("@/src/components/opportunitiessection/Opportunitiessection"));
const ContactForm = dynamic(() => import("@/src/components/contactform/ContactForm"));

export const metadata: Metadata = {
  title: {
    absolute: "iGaming Software Provider | Casino & Sportsbook | Kvaornux",
  },
  description:
    "White-label casino, turnkey casino and sportsbook, and sweepstakes software. Kvaornux customizes your platform and connects games, payments and player management.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: "Kvaornux",
    title: "iGaming Software Provider | Casino & Sportsbook | Kvaornux",
    description:
      "White-label casino, turnkey casino and sportsbook, and sweepstakes software. Kvaornux customizes your platform and connects games, payments and player management.",
    url: "https://kvaornux.com/",
    images: [
      {
        url: "https://kvaornux.com/assets/og-image.webp",
        width: 1200,
        height: 630,
        alt: "Kvaornux iGaming Technology",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "iGaming Software Provider | Casino & Sportsbook | Kvaornux",
    description:
      "White-label casino, turnkey casino and sportsbook, and sweepstakes software. Kvaornux customizes your platform and connects games, payments and player management.",
    images: ["https://kvaornux.com/assets/og-image.webp"],
  },
};

const homepageFaqs = [
  {
    question: 'What iGaming technology does Kvaornux provide?',
    answer:
      'As a B2B iGaming software provider, Kvaornux delivers B2B iGaming solutions for casino, sportsbook, and sweepstakes operators. Our iGaming software solutions include game aggregation, player and wallet management, back-office tools, payment integrations, and custom platform development.',
  },
  {
    question: 'Does Kvaornux provide iGaming payment solutions and multi-currency wallets?',
    answer:
      'Yes. We deliver iGaming payment solutions with multi-currency wallet integration, crypto and fiat gateway connections, and operator-configured cashier workflows tailored to your target markets.',
  },
  {
    question: 'Can Kvaornux provide both casino and sportsbook technology?',
    answer:
      'Yes. Casino and sportsbook can be delivered as part of the same platform or integrated separately, depending on the operator’s existing setup and requirements.',
  },
  {
    question:
      'What is the difference between a turnkey platform and a white label solution?',
    answer:
      'Our turnkey package includes casino, sportsbook and platform source code, with ownership and transfer terms defined in the project agreement. Our white label casino uses a ready-made platform customized for your brand, with a lower upfront development cost. Source code is available for an additional fee.',
  },
  {
    question: 'How does Kvaornux game aggregation work?',
    answer:
      'Our game aggregation setup connects multiple game providers through a unified integration layer. This gives operators access to a broad game portfolio without having to build and maintain a separate integration for every provider.',
  },
  {
    question:
      'Can you integrate third-party game providers, payment systems and APIs?',
    answer:
      'Yes. We can integrate third-party game providers, payment services and other APIs based on the technical requirements of the project and the availability of documentation and access from the provider.',
  },
  {
    question: 'Can the platform support multiple currencies and markets?',
    answer:
      'Yes. Multi-currency and market-specific configurations can be implemented based on the project requirements, including payment methods, language support and other regional settings.',
  },
  {
    question: 'How long does it take to launch an iGaming platform?',
    answer:
      'The timeline depends on the scope of the project, required integrations and level of customization. Once the requirements are defined, we provide a project plan with the expected development, integration, testing and launch stages.',
  },
  {
    question: 'Do you provide technical support after launch?',
    answer:
      'Yes. We provide post-launch technical support for platform maintenance, integrations, issue resolution and agreed updates. The exact support scope is defined for each project.',
  },
];

export default function Home() {
  preload("/assets/hero-img-v3-768.webp", {
    as: "image",
    imageSrcSet: "/assets/hero-img-v3-768.webp 768w, /assets/hero-img-v3.webp 1376w",
    imageSizes: "100vw",
    fetchPriority: "high",
  });

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Kvaornux',
    url: 'https://kvaornux.com',
    logo: 'https://kvaornux.com/assets/logo.webp',
    description:
      'Kvaornux is an iGaming technology company providing casino platforms, sportsbook technology, game aggregation, PAM and wallet systems, back-office tools, payment integrations and bespoke iGaming development.',
    email: 'info@kvaornux.com',
    telephone: '+917240328393',
    foundingDate: '2026-09-07',
    founder: {
      '@type': 'Person',
      name: 'Rajesh Kumar',
      jobTitle: 'Co-Founder & CEO',
      url: 'https://www.linkedin.com/in/rajesh-kumar-2055b83b7/',
      sameAs: ['https://www.linkedin.com/in/rajesh-kumar-2055b83b7/'],
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+917240328393',
      email: 'info@kvaornux.com',
      contactType: 'sales',
    },
    sameAs: ['https://www.linkedin.com/company/kvaornux/'],
  };

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Kvaornux',
    url: 'https://kvaornux.com',
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: homepageFaqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <div className="bg-[#0b0b0f]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <HeroSection />
      <FeaturesSection />
      <BrandValuesSection />
      <ProvidersSection />
      <PaymentGatewaysSection />
      <SolutionsSection />
      <StepsSection startFromFirst={true} />
      <TestimonialsSection />
      <BlogInsightsSection />
      <FAQSection customFaqData={homepageFaqs} />
      <OpportunitiesSection />
      <section id="contact-form-section">
        <ContactForm />
      </section>
    </div>
  );
}