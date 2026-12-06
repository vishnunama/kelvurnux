'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import PartnershipBanner from '@/src/components/partnershipbanner/PartnershipBanner';
import BlogHeaderBanner from '@/src/components/blogheaderbanner/BlogHeaderBanner';
import BlogArticleFooter from '@/src/components/blogfooternav/BlogArticleFooter';
import { faqList } from './faqData';

const styles = `
  .gradient-text {
    background: linear-gradient(147deg, rgba(255,255,255,0.33) 10%, rgba(61,75,71,0.33) 90%), #fff;
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }
  .toc-card {
    background: linear-gradient(121deg, rgba(0, 235, 170, 0.2) 10.25%, rgba(0, 235, 170, 0.03) 99.99%), #0a141a;
    border: 1px solid rgba(0, 235, 170, 0.3);
    border-radius: 16px;
    padding: 24px;
    position: sticky;
    top: 100px;
  }
  .toc-title { font-size: 16px; font-weight: 700; margin-bottom: 16px; color: #fff; }
  .toc-list { list-style: none; padding: 0; margin: 0; }
  .toc-list li { margin-bottom: 10px; }
  .toc-link-item { color: #a5a5a5; text-decoration: none; font-size: 14px; transition: color 0.2s; display: block; padding: 4px 0; }
  .toc-link-item:hover, .toc-link-item.active { color: #00ebaa; }
  .blog-content { color: #c5c5c5; font-size: 17px; line-height: 1.75; }
  .blog-content p { margin-bottom: 20px; }
  .blog-content ul { list-style-type: disc; padding-left: 24px; margin-bottom: 24px; }
  .blog-content li { margin-bottom: 10px; }
  .blog-content table { width: 100%; border-collapse: collapse; margin: 24px 0; font-size: 15px; }
  .blog-content th { background: rgba(0, 235, 170, 0.12); color: #fff; text-align: left; padding: 12px 16px; border-bottom: 1px solid rgba(0, 235, 170, 0.3); }
  .blog-content td { padding: 12px 16px; border-bottom: 1px solid rgba(255, 255, 255, 0.08); }
`;

const blogSections = [
  {
    id: 'sweepstakes-cost-breakdown',
    title: 'What Drives Sweepstakes Casino Development Cost in 2026?',
    content: (
      <>
        <p>
          Launching a <strong className="text-white">sweepstakes casino software USA</strong> or social gaming platform involves different engineering and compliance requirements than a standard real-money casino. Total <strong className="text-white">sweepstakes casino development cost</strong> depends on five core architectural pillars:
        </p>
        <ul>
          <li><strong className="text-white">Dual-Currency Wallet Logic:</strong> Isolated Gold Coins (GC) and Sweeps Coins (SC) ledgers with playthrough tracking and non-withdrawable coin rules.</li>
          <li><strong className="text-white">AMOE & Compliance Workflows:</strong> Automated Alternative Method of Entry (AMOE) request tracking, state-level geofencing, and KYC-gated prize redemptions.</li>
          <li><strong className="text-white">Game Aggregator Wrapping:</strong> Connecting sweepstakes-compatible slots, fish games, and instant-win titles via <Link href="/casino-aggregator-api-solution" className="text-[#00ebaa] hover:underline">casino aggregator APIs</Link>.</li>
          <li><strong className="text-white">Checkout & Prize Redemptions:</strong> Card/wallet Gold Coin package purchases alongside bank/gift-card redemption queues via <Link href="/igaming-payment-solutions" className="text-[#00ebaa] hover:underline">iGaming payment solutions</Link>.</li>
          <li><strong className="text-white">Web & Mobile Apps:</strong> Responsive web lobbies or native iOS/Android builds via <Link href="/casino-app-development" className="text-[#00ebaa] hover:underline">casino app development</Link>.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'turnkey-vs-custom-sweepstakes',
    title: '1. Turnkey vs. Custom Sweepstakes Software Cost',
    content: (
      <>
        <div className="overflow-x-auto my-6">
          <table>
            <thead>
              <tr>
                <th>Approach</th>
                <th>Cost & Timeline Profile</th>
                <th>Best Fit</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="font-semibold text-white">
                  <Link href="/turnkey-sweepstakes-casino-software" className="text-[#00ebaa] hover:underline">Turnkey Sweepstakes Casino</Link>
                </td>
                <td>Predictable setup + faster launch</td>
                <td>Operators launching on a proven dual-currency core</td>
              </tr>
              <tr>
                <td className="font-semibold text-white">
                  <Link href="/custom-sweepstakes-casino-development" className="text-[#00ebaa] hover:underline">Custom Sweepstakes Development</Link>
                </td>
                <td>Scoped by custom features & IP</td>
                <td>Brands needing proprietary coin logic & bespoke UI</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Starting with a turnkey core keeps initial engineering costs predictable, while custom builds let established brands differentiate with proprietary VIP tiers, referral mechanics, and native mobile apps.
        </p>
      </>
    ),
  },
  {
    id: 'kyc-geo-fraud-costs',
    title: '2. Budget for KYC, Geolocation & Fraud Prevention',
    content: (
      <>
        <p>
          In social and sweepstakes operations, free-entry abuse and multi-accounting can quickly erode prize budgets if ignored. Factor third-party KYC verification checks, state geofencing APIs, and <Link href="/igaming-compliance-risk-software" className="text-[#00ebaa] hover:underline">iGaming fraud prevention</Link> tools into your ongoing monthly operating budget from day one.
        </p>
      </>
    ),
  },
  {
    id: 'legal-and-launch-planning',
    title: '3. Separate Software Costs from Legal & Merchant Setup',
    content: (
      <>
        <p>
          Always separate software engineering quotes from legal review and merchant acquiring setup. Kvaornux engineers the dual-currency <Link href="/sweepstakes-casino-software" className="text-[#00ebaa] hover:underline">sweepstakes casino software</Link>, while operators work with qualified legal counsel to confirm state-by-state eligibility and official rules before launch.
        </p>
      </>
    ),
    showCta: true,
    ctaText: 'Request Sweepstakes Cost Estimate',
  },
  {
    id: 'frequently-asked-questions',
    title: 'Frequently Asked Questions',
    content: (
      <div className="space-y-6">
        {faqList.map((faq, index) => (
          <div key={index} className="border-b border-white/10 pb-6">
            <h3 className="text-xl font-medium text-white mb-2">{faq.question}</h3>
            <p className="text-gray-300 leading-relaxed">{faq.answer}</p>
          </div>
        ))}
      </div>
    ),
  },
];

export default function SweepstakesCostClient() {
  const [activeSection, setActiveSection] = useState('sweepstakes-cost-breakdown');

  useEffect(() => {
    const handleScroll = () => {
      const pos = window.scrollY + 200;
      for (const s of blogSections) {
        const el = document.getElementById(s.id);
        if (el && pos >= el.offsetTop && pos < el.offsetTop + el.offsetHeight) {
          setActiveSection(s.id);
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: styles }} />
      <BlogHeaderBanner
        title="Sweepstakes Casino Development Cost: Turnkey vs. Custom Guide"
        date="03.12.2026"
        readTime="6 min read"
        tags={['Sweepstakes', 'Pricing', 'Dual Currency']}
        bannerImage="/assets/features/choosing-sweepstakes-casino-software-provider-banner.webp"
        authorRole="Co-Founder & CEO"
        factCheckerName=""
        breadcrumbCurrent="Sweepstakes Casino Development Cost"
      />
      <section className="relative bg-[#0b0b0f] py-9">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
            <article className="lg:col-span-8 blog-content">
              {blogSections.map((section) => (
                <div key={section.id} id={section.id} className="mb-12">
                  <h2 className="text-2xl font-bold text-white mb-6">{section.title}</h2>
                  {section.content}
                  {section.showCta && (
                    <div className="mt-8 pt-8 border-t border-gray-700/50">
                      <Link href="/#contact-form-section" className="gradient-button px-6 py-3 rounded-lg font-bold text-black inline-block text-base">
                        {section.ctaText}
                      </Link>
                    </div>
                  )}
                </div>
              ))}
            </article>
            <aside className="lg:col-span-4 hidden lg:block">
              <div className="toc-card">
                <h3 className="toc-title gradient-text">Table of Contents</h3>
                <ul className="toc-list">
                  {blogSections.map((s) => (
                    <li key={s.id}>
                      <a href={`#${s.id}`} className={`toc-link-item ${activeSection === s.id ? 'active' : ''}`}>
                        {s.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
      <BlogArticleFooter currentSlug="sweepstakes-casino-development-cost" />
      <PartnershipBanner title="Scope Your Sweepstakes Casino Platform" buttonText="Get Quote" />
    </>
  );
}
