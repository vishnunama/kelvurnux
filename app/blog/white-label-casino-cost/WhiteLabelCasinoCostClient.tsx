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
    id: 'what-drives-cost',
    title: 'What Drives White Label Casino Cost in 2026?',
    content: (
      <>
        <p>
          When operators ask <strong className="text-white">how much does it cost to start an online casino</strong>, two vendor quotes can differ by tens of thousands of dollars—even when both promise a “complete casino launch.” One quote may cover only a skinned template on shared hosting, while the other includes custom UI/UX work, payment orchestration, game aggregator setup, and contractual source-code rights.
        </p>
        <p>
          Understanding <strong className="text-white">white label casino cost</strong> and <strong className="text-white">white label casino pricing</strong> requires separating one-time software setup from ongoing monthly operations and third-party provider fees.
        </p>
        <div className="overflow-x-auto my-6">
          <table>
            <thead>
              <tr>
                <th>Cost Category</th>
                <th>What It Covers</th>
                <th>Billing Structure</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="font-semibold text-white">Platform Setup & Branding</td>
                <td>Frontend theme, domain setup, localization, back-office configuration</td>
                <td>One-time setup fee</td>
              </tr>
              <tr>
                <td className="font-semibold text-white">Ongoing Platform & Support</td>
                <td>Hosting, security patches, uptime monitoring, technical support SLA</td>
                <td>Monthly fee or % GGR minimum</td>
              </tr>
              <tr>
                <td className="font-semibold text-white">Game Content & Aggregator</td>
                <td>Slots, live dealer tables, crash games, studio royalties</td>
                <td>Setup + monthly % of GGR</td>
              </tr>
              <tr>
                <td className="font-semibold text-white">Payment Gateways & KYC</td>
                <td>Card/bank PSPs, crypto gateways, identity verification checks</td>
                <td>Per-transaction / check fees</td>
              </tr>
            </tbody>
          </table>
        </div>
      </>
    ),
  },
  {
    id: 'model-comparison',
    title: '1. White Label vs. Turnkey vs. Custom Casino Development Cost',
    content: (
      <>
        <p>
          Your choice of deployment model is the single biggest factor in <strong className="text-white">online casino development cost</strong>. Each model trades off upfront capital against long-term control and codebase ownership:
        </p>
        <ul>
          <li>
            <strong className="text-white">White Label Casino:</strong> Lowest upfront software cost and fastest launch timeline because you start from a proven, pre-integrated platform core customized for your brand.
          </li>
          <li>
            <strong className="text-white">Turnkey Casino & Sportsbook:</strong> Mid-tier upfront investment that delivers a complete, standalone gaming ecosystem with broader configuration autonomy and contractual source-code options.
          </li>
          <li>
            <strong className="text-white">Custom iGaming Development:</strong> Scoped by engineering hours for operators needing bespoke game mechanics, proprietary wallet logic, or 100% custom UX from scratch.
          </li>
        </ul>
        <p>
          Compare deliverables directly on our{' '}
          <Link href="/white-label-casino-solutions" className="text-[#00ebaa] hover:underline">
            white label casino software
          </Link>
          ,{' '}
          <Link href="/turnkey-casino-software-solutions" className="text-[#00ebaa] hover:underline">
            turnkey casino software
          </Link>
          , and{' '}
          <Link href="/custom-igaming-solution" className="text-[#00ebaa] hover:underline">
            custom iGaming software
          </Link>{' '}
          pages.
        </p>
      </>
    ),
  },
  {
    id: 'first-year-budget',
    title: '2. How to Compare the First-Year Bill (Not Just the Setup Fee)',
    content: (
      <>
        <p>
          A low setup fee can still produce a higher 12-month total if monthly minimums or revenue-share floors are steep. When evaluating <strong className="text-white">how much does casino software cost</strong>, always calculate Year 1 Total Cost of Ownership (TCO) on the exact same scope.
        </p>
        <p>
          For example, a hypothetical quote of $5,000 setup + $1,500/month support totals $23,000 in Year 1 (excluding third-party game and PSP fees). Another quote at $10,000 setup + $800/month totals $19,600 in Year 1—and gives you lower fixed overhead as you scale.
        </p>
        <p>
          Ask every vendor whether monthly support fees are fixed, whether any GGR revenue share is credited against a monthly minimum, and when monthly billing starts (at contract signing or at live launch).
        </p>
      </>
    ),
  },
  {
    id: 'games-payments-fees',
    title: '3. Separate Platform Pricing from Game Studio & Payment Fees',
    content: (
      <>
        <p>
          Software vendors and third-party content or payment providers bill differently. Buying or licensing a casino platform does not automatically cover third-party studio GGR royalties or merchant acquiring reserves.
        </p>
        <ul>
          <li><strong className="text-white">Game Aggregator vs. Direct Studio Deals:</strong> Using a unified <Link href="/casino-aggregator-api-solution" className="text-[#00ebaa] hover:underline">casino aggregator API</Link> reduces integration engineering costs compared to building studio-by-studio contracts.</li>
          <li><strong className="text-white">Payment Gateway & Multi-Currency Wallets:</strong> Confirm how many fiat PSPs and crypto gateways are included at launch, and what it costs to add regional rails later via <Link href="/igaming-payment-solutions" className="text-[#00ebaa] hover:underline">iGaming payment solutions</Link>.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'source-code-exit',
    title: '4. Source Code Rights, Hosting & Exit Terms',
    content: (
      <>
        <p>
          Before signing any <strong className="text-white">iGaming software pricing</strong> proposal, clarify what happens if your brand outgrows a managed setup. Check whether platform source code can be licensed or purchased (and which modules—frontend, PAM, back office—are included), who holds the cloud hosting accounts, and how player databases can be exported cleanly.
        </p>
        <p>
          At Kvaornux, platform source code is included in our turnkey package and available for an additional fee on white-label builds, with delivery and ownership terms defined clearly in your agreement.
        </p>
      </>
    ),
    showCta: true,
    ctaText: 'Request Itemized White Label Quote',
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

export default function WhiteLabelCasinoCostClient() {
  const [activeSection, setActiveSection] = useState('what-drives-cost');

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
        title="White Label Casino Cost & Online Casino Pricing Guide (2026)"
        date="03.12.2026"
        readTime="7 min read"
        tags={['White Label', 'Casino Pricing', 'B2B Guide']}
        bannerImage="/assets/features/gambling-software-for-sale-banner.webp"
        authorRole="Co-Founder & CEO"
        factCheckerName=""
        breadcrumbCurrent="White Label Casino Cost"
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
      <BlogArticleFooter currentSlug="white-label-casino-cost" />
      <PartnershipBanner title="Get a Transparent White Label or Turnkey Quote" buttonText="Request Quote" />
    </>
  );
}
