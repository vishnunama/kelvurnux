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
    id: 'sportsbook-cost-factors',
    title: 'What Drives Sportsbook Software Pricing in 2026?',
    content: (
      <>
        <p>
          Evaluating <strong className="text-white">sportsbook software pricing</strong> and total <strong className="text-white">sportsbook software cost</strong> is more nuanced than pricing a casino lobby. A sportsbook depends on real-time pre-match and in-play odds feeds, automated bet settlement, liability risk controls, and high-concurrency infrastructure during peak matchdays.
        </p>
        <p>
          Before comparing quotes, break every vendor proposal into four distinct cost buckets:
        </p>
        <ul>
          <li><strong className="text-white">Platform Model:</strong> Whether you are licensing a <Link href="/white-label-sportsbook" className="text-[#00ebaa] hover:underline">white label sportsbook</Link>, buying a <Link href="/turnkey-sportsbook-solutions" className="text-[#00ebaa] hover:underline">turnkey sportsbook solution</Link>, or integrating via <Link href="/sportsbook-api-integration" className="text-[#00ebaa] hover:underline">sportsbook API integration</Link>.</li>
          <li><strong className="text-white">Official Odds & Live Data Feeds:</strong> Pre-match and in-play feeds from providers such as Betradar, Genius Sports, or Pinnacle, billed by sport coverage and active events.</li>
          <li><strong className="text-white">Specialized Verticals:</strong> Adding <Link href="/cricket-betting-software" className="text-[#00ebaa] hover:underline">cricket betting software</Link> ball-by-ball session markets, esports, horse racing, or a P2P <Link href="/betting-exchange-software" className="text-[#00ebaa] hover:underline">betting exchange software</Link> engine.</li>
          <li><strong className="text-white">Risk & Trading Operations:</strong> Built-in automated liability caps versus 24/7 managed human trading desks.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'white-label-vs-turnkey-cost',
    title: '1. White Label Sportsbook Cost vs. Turnkey vs. API Integration',
    content: (
      <>
        <div className="overflow-x-auto my-6">
          <table>
            <thead>
              <tr>
                <th>Deployment Model</th>
                <th>Best Fit</th>
                <th>Cost & Ownership Profile</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="font-semibold text-white">White Label Sportsbook</td>
                <td>New operators seeking fast market entry</td>
                <td>Lower upfront setup + ongoing platform/GGR fee</td>
              </tr>
              <tr>
                <td className="font-semibold text-white">Turnkey Sportsbook</td>
                <td>Licensed operators wanting full autonomy</td>
                <td>Mid-tier setup + optional source code & direct feed contracts</td>
              </tr>
              <tr>
                <td className="font-semibold text-white">Sportsbook API / iFrame</td>
                <td>Existing casinos adding sports to their PAM</td>
                <td>Integration scope + feed usage or revenue share</td>
              </tr>
              <tr>
                <td className="font-semibold text-white">Custom Sportsbook Build</td>
                <td>Enterprise groups with unique trading/UI specs</td>
                <td>Scoped by engineering milestones + 100% IP handover</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Comparing <strong className="text-white">white label sportsbook cost</strong> against turnkey ownership over a 12-to-24-month horizon prevents surprises as your betting handle grows.
        </p>
      </>
    ),
  },
  {
    id: 'odds-feeds-and-risk',
    title: '2. Odds Feed Licensing & Risk Desk Costs Explained',
    content: (
      <>
        <p>
          Many operators assume the software setup fee covers official sports data feeds forever. In reality, odds feed providers charge based on the number of sports, live in-play coverage, and monthly turnover or active markets.
        </p>
        <p>
          Similarly, ask whether your quote includes automated risk rules (stake limits, market suspension, sharp-bettor tagging) or a managed human trading service—and whether you can bring your own feed agreements into a turnkey build.
        </p>
      </>
    ),
  },
  {
    id: 'payments-and-wallets',
    title: '3. Single-Wallet PAM, Casino Cross-Sell & Payment Costs',
    content: (
      <>
        <p>
          Running sportsbook and casino on separate wallets increases development and reconciliation overhead. A unified PAM lets players wager across sports, slots, and live dealers from one balance, while <Link href="/igaming-payment-solutions" className="text-[#00ebaa] hover:underline">iGaming payment solutions</Link> handle fiat cards, local bank rails, and crypto cashiers cleanly.
        </p>
      </>
    ),
    showCta: true,
    ctaText: 'Request Sportsbook Pricing Breakdown',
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

export default function SportsbookPricingClient() {
  const [activeSection, setActiveSection] = useState('sportsbook-cost-factors');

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
        title="Sportsbook Software Pricing: White Label, Turnkey & API Cost Guide"
        date="03.12.2026"
        readTime="6 min read"
        tags={['Sportsbook', 'Pricing', 'White Label']}
        bannerImage="/assets/features/white-label-sportsbook-providers-banner.webp"
        authorRole="Co-Founder & CEO"
        factCheckerName=""
        breadcrumbCurrent="Sportsbook Software Pricing"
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
      <BlogArticleFooter currentSlug="sportsbook-software-pricing" />
      <PartnershipBanner title="Scope Your Sportsbook Platform Quote" buttonText="Get Quote" />
    </>
  );
}
