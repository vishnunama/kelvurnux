'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Compass, FileCheck2, Landmark, RefreshCw, Globe, ShieldCheck, Clock, BadgeDollarSign, ListChecks, Megaphone } from 'lucide-react';
import ContactForm from '@/src/components/contactform/ContactForm';
import DiscoverMore from '@/src/components/Discovermore/Discovermore';
import FAQSection from '@/src/components/FAQSection/FAQSection';

// Global function to initialize or reset animations consistent with Kvaornux Portfolio & Blog
const resetAllAnimations = () => {
  const allAnimElements = document.querySelectorAll('[data-anim]');

  allAnimElements.forEach((el) => {
    el.classList.remove('visible');
  });

  setTimeout(() => {
    allAnimElements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        el.classList.add('visible');
      }
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.05 }
    );

    allAnimElements.forEach((el) => {
      observer.observe(el);
    });
  }, 50);
};

export default function LicensingHubClient() {
  useEffect(() => {
    resetAllAnimations();
    const timer = setTimeout(() => {
      resetAllAnimations();
    }, 200);
    return () => clearTimeout(timer);
  }, []);

  const handleScrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    const section = document.getElementById('contact-us') || document.getElementById('contact-form-section');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.href = '/#contact-form-section';
    }
  };

  const jurisdictions = [
    {
      id: 'curacao',
      title: 'Curaçao Gaming Licence',
      link: '/igaming-licensing/curacao',
      ctaLabel: 'More about Curaçao Licence',
      flag: '/assets/licensing/flags/curacao-flag.webp',
      flagAlt: 'Curaçao Gaming Licence',
      timeframe: '6 months',
      cost: 'High',
      scope: 'All iGaming',
      positioning: 'Global Standard',
    },
    {
      id: 'anjouan',
      title: 'Anjouan Gaming Licence',
      link: '/igaming-licensing/anjouan',
      ctaLabel: 'More about Anjouan Licence',
      flag: '/assets/licensing/flags/anjouan-flag.webp',
      flagAlt: 'Anjouan Gaming Licence',
      timeframe: '1–2 months',
      cost: 'Low',
      scope: 'All iGaming',
      positioning: 'Fast-growing',
    },
    {
      id: 'nevis',
      title: 'Nevis Gaming Licence',
      link: '/igaming-licensing/nevis',
      ctaLabel: 'More about Nevis Licence',
      flag: '/assets/licensing/flags/nevis-flag.webp',
      flagAlt: 'Nevis Gaming Licence',
      timeframe: '1–2 months',
      cost: 'Moderate',
      scope: 'Casino & Betting',
      positioning: 'Government-Backed',
    },
    {
      id: 'mwali',
      title: 'Mwali Gaming Licence',
      link: '/igaming-licensing/mwali',
      ctaLabel: 'More about Mwali Licence',
      flag: '/assets/licensing/flags/mwali-flag.webp',
      flagAlt: 'Moheli (Mwali) Gaming Licence',
      timeframe: '~ 1 month',
      cost: 'Very Low',
      scope: 'All iGaming',
      positioning: 'Expanding presence',
    },
    {
      id: 'tobique',
      title: 'Tobique Gaming Licence',
      link: '/igaming-licensing/tobique',
      ctaLabel: 'More about Tobique Licence',
      flag: '/assets/licensing/flags/tobique-flag.webp',
      flagAlt: 'Tobique Gaming Licence',
      timeframe: '1–2 months',
      cost: 'Low',
      scope: 'Casino & Sportsbook',
      positioning: 'Flexible choice',
    },
    {
      id: 'kahnawake',
      title: 'Kahnawake Gaming Licence',
      link: '/igaming-licensing/kahnawake',
      ctaLabel: 'More about Kahnawake Licence',
      flag: '/assets/licensing/flags/kahnawake-flag.webp',
      flagAlt: 'Kahnawake Gaming Licence',
      timeframe: 'Case-dependent',
      cost: 'Moderate',
      scope: 'Casino, Sportsbook, Poker',
      positioning: 'Trusted authority',
    },
    {
      id: 'ontario',
      title: 'Ontario Gaming Licence',
      link: '/igaming-licensing/ontario',
      ctaLabel: 'More about Ontario Licence',
      flag: '/assets/licensing/flags/ontario-flag.webp',
      flagAlt: 'Ontario iGaming Licensing',
      timeframe: '~6–9 months',
      cost: 'Ultra High',
      scope: 'iGaming, Sportsbook',
      positioning: 'Tier-1 Market',
    },
  ];

  const licensingFaqs = [
    {
      question: 'Why do I need an iGaming licence before launching an online casino or sportsbook?',
      answer:
        'A valid iGaming licence legitimizes your operation, enables onboarding with reputable payment gateways and corporate banks, unlocks tier-1 game aggregator and studio partnerships, and builds trust with players while reducing regulatory and operational risk.',
    },
    {
      question: 'Which iGaming jurisdiction is best for a startup vs. an established operator?',
      answer:
        'Startups and fast-launch operators often look at Anjouan, Mwali, or Tobique for lower upfront fees and 1–2 month timelines. Operators seeking broader B2B/PSP acceptance or regulated market credibility often choose Curaçao (LOK), Kahnawake, Malta (MGA), Isle of Man (OGRA), or Ontario depending on their target markets and budget.',
    },
    {
      question: 'How long does it typically take to obtain an iGaming licence?',
      answer:
        'Timelines vary by jurisdiction: Mwali (~1 month), Anjouan, Nevis, and Tobique (1–2 months), Curaçao (around 6 months under LOK), and Tier-1 frameworks like Isle of Man or Ontario (~6–9 months), depending on document readiness and due diligence.',
    },
    {
      question: 'What documents and preparation are required before submitting an application?',
      answer:
        'Regulators typically require corporate incorporation documents, UBO and director KYC/background checks, source-of-funds declarations, AML/KYC and responsible gaming policies, business plans, and technical/platform compliance specifications.',
    },
    {
      question: 'Does one iGaming licence allow me to operate in every country?',
      answer:
        'No. A licence records approval in its issuing jurisdiction and does not override local gambling laws in restricted or locally regulated markets. Operators must implement geo-blocking and check local market-access rules before accepting players in any territory.',
    },
    {
      question: 'What is included in Kvaornux’s licensing & platform readiness support?',
      answer:
        'We help align your platform architecture, RNG/game integrations, player-fund and KYC workflows, corporate/banking readiness, and regulator technical checklists so your software and licensing application move forward together.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#0b0b0f] text-white selection:bg-[#00ebaa] selection:text-black">
      <style>{`
        @keyframes from-bottom {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes from-top {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        [data-anim] { 
          opacity: 1 !important;
        }

        [data-anim="from-bottom"] { 
          animation: from-bottom 0.6s ease-out forwards !important;
          opacity: 1 !important;
        }

        [data-anim="from-top"] { 
          animation: from-top 0.6s ease-out forwards !important;
          opacity: 1 !important;
        }

        [data-anim-delay="1"] { animation-delay: 0.1s !important; }
        [data-anim-delay="2"] { animation-delay: 0.2s !important; }
        [data-anim-delay="3"] { animation-delay: 0.3s !important; }

        /* =========================================================================
           EVENTS HERO STYLES (2nd Image Layout + 1st Image Emerald Color Theme)
           Full-width background image, edge-to-edge, NO card borders, pure clean hero
           ========================================================================= */
        .events-hero-section {
          padding: clamp(7.5rem, 11vw, 11rem) 0 4rem;
          position: relative;
          background: #0b0b0f;
          overflow: hidden;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .events-hero-bg {
          z-index: 1;
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          overflow: hidden;
          -webkit-mask-image: linear-gradient(to bottom, #000 0%, #000 72%, transparent 100%);
          mask-image: linear-gradient(to bottom, #000 0%, #000 72%, transparent 100%);
        }

        .events-hero-bg img,
        .events-hero-bg-img {
          object-fit: cover;
          object-position: center 25%;
          width: 100% !important;
          height: 100% !important;
          display: block;
          opacity: 0.85;
          filter: hue-rotate(-95deg) saturate(1.2) brightness(0.48) contrast(1.22);
        }

        /* Subtle emerald glow matching exact user specification */
        .events-hero-bg:before {
          content: "";
          z-index: 2;
          position: absolute;
          inset: 0;
          pointer-events: none;
          background: radial-gradient(120% 100% at 50% 40%, rgba(0, 235, 170, 0.2) 0%, rgba(0, 235, 170, 0.06) 60%, rgba(11, 11, 15, 0) 100%);
        }

        /* Top header dark vignette and bottom smooth fade into #0b0b0f */
        .events-hero-bg:after {
          content: "";
          z-index: 3;
          position: absolute;
          inset: 0;
          pointer-events: none;
          background: linear-gradient(180deg, #0b0b0f 0%, rgba(11, 11, 15, 0.85) 12%, transparent 35%, transparent 68%, rgba(11, 11, 15, 0.85) 90%, #0b0b0f 100%);
        }

        .events-hero-container {
          max-width: 1240px;
          width: 100%;
          margin: 0 auto;
          padding: 0 clamp(1.2rem, 3vw, 2.5rem);
          position: relative;
          z-index: 10;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }

        .events-hero-title {
          letter-spacing: -0.04em;
          color: #fff;
          font-size: clamp(2.4rem, 5.2vw, 4.6rem);
          font-weight: 700;
          line-height: 1.15;
          margin: 0 auto 2.2rem;
          text-align: center;
          text-shadow: 0 4px 20px rgba(0, 0, 0, 0.85), 0 2px 6px rgba(0, 0, 0, 0.9);
        }

        .events-hero-logo {
          justify-content: center;
          align-items: center;
          height: auto;
          display: flex;
          margin-bottom: 1.25rem;
        }

        .events-hero-logo img {
          width: auto;
          max-width: 340px;
          height: clamp(3.2rem, 5.5vw, 4.8rem);
          display: block;
          filter: drop-shadow(0 4px 18px rgba(0, 0, 0, 0.8)) drop-shadow(0 0 25px rgba(0, 235, 170, 0.45));
        }

        .events-hero-name {
          color: #fff;
          font-size: clamp(1.35rem, 2.5vw, 2rem);
          font-weight: 600;
          line-height: 1.3;
          letter-spacing: -0.015em;
          margin-bottom: 0.85rem;
          text-shadow: 0 3px 12px rgba(0, 0, 0, 0.85);
        }

        .events-hero-desc {
          font-size: clamp(1rem, 1.4vw, 1.15rem);
          line-height: 1.6;
          color: #bdf6eb !important;
          max-width: 680px;
          margin: 0 auto 2.2rem;
          text-shadow: 0 2px 10px rgba(0, 0, 0, 0.9);
        }

        .events-hero-btn {
          font-family: 'Gabarito', sans-serif;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border: none;
          outline: none;
          width: fit-content;
          max-width: 100%;
          border-radius: 9999px;
          padding: 0.75rem 2.25rem;
          min-height: 3.25rem;
          background: radial-gradient(65% 140% at 50% -10%, #46ffc8 0%, #00eb9f 40%, #00c984 75%, #02a86e 100%);
          cursor: pointer;
          color: #04160f;
          font-weight: 700;
          font-size: 1.05rem;
          line-height: 1.2;
          text-decoration: none;
          text-align: center;
          overflow: hidden;
          transition: filter 0.25s ease;
          box-shadow: 0 1px 1.5px 0 rgba(255, 255, 255, 0.65) inset, 0 -2px 3.5px 0 rgba(0, 130, 85, 0.3) inset;
          box-sizing: border-box;
          margin-bottom: 0.5rem;
        }

        .events-hero-btn:hover {
          transform: none;
          filter: brightness(0.92);
          color: #04160f;
          box-shadow: 0 1px 1.5px 0 rgba(255, 255, 255, 0.65) inset, 0 -2px 3.5px 0 rgba(0, 130, 85, 0.3) inset;
        }

        .events-hero-btn:active {
          transform: none;
          filter: brightness(0.86);
        }

        .events-hero-meta {
          border-top: 1px solid rgba(255, 255, 255, 0.18);
          width: 100%;
          padding-top: 2rem;
          margin-top: 2.75rem;
        }

        .event-info-wrapper {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 1.25rem;
          width: 100%;
          flex-wrap: wrap;
        }

        .event-location {
          display: flex;
          align-items: center;
          gap: 0.85rem;
          flex-wrap: wrap;
        }

        .event-chip {
          color: #fff;
          white-space: nowrap;
          background: rgba(11, 15, 18, 0.72);
          border: 1px solid rgba(255, 255, 255, 0.18);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border-radius: 9999px;
          justify-content: center;
          align-items: center;
          gap: 0.75rem;
          height: 3rem;
          padding: 0 1.5rem;
          font-size: 0.95rem;
          font-weight: 500;
          display: inline-flex;
          box-shadow: 0 4px 18px rgba(0, 0, 0, 0.35);
        }
          border: 1px solid rgba(255, 255, 255, 0.14);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border-radius: 9999px;
          justify-content: center;
          align-items: center;
          gap: 0.75rem;
          height: 3rem;
          padding: 0 1.5rem;
          font-size: 0.95rem;
          font-weight: 500;
          display: inline-flex;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
        }

        .event-chip-icon {
          width: 1.25rem;
          height: 1.25rem;
          color: #00ebaa;
          flex-shrink: 0;
        }

        .event-chip--accent {
          color: #04160f;
          background: #00ebaa;
          border-color: #00ebaa;
          font-weight: 700;
          box-shadow: 0 0 18px rgba(0, 235, 170, 0.4);
        }

        @media (max-width: 768px) {
          .events-hero-section {
            padding: 8.5rem 0 3.5rem;
          }
          .events-hero-title {
            margin-bottom: 1.6rem;
          }
          .events-hero-meta {
            padding-top: 1.5rem;
            margin-top: 2rem;
          }
          .event-info-wrapper {
            flex-direction: column;
            align-items: stretch;
            gap: 0.85rem;
          }
          .event-location {
            flex-direction: column;
            width: 100%;
            gap: 0.85rem;
          }
          .event-chip {
            width: 100%;
            justify-content: center;
            height: 2.85rem;
            font-size: 0.9rem;
          }
          .events-hero-btn {
            width: 100%;
          }
        }

        /* =========================================================================
           JURISDICTIONS GRID SECTION (Image 2 Panel Style + Image 3 Card Layout)
           ========================================================================= */
        .lic-hub-panel {
          position: relative;
          width: 100%;
          padding: 56px 28px 92px;
          border-radius: 64px 64px 0 0;
          border: none;
          background: linear-gradient(180deg, rgba(14, 46, 41, 0.82) 0%, rgba(10, 34, 31, 0.72) 78%, rgba(9, 25, 24, 0.55) 92%, #0b0b0f 100%);
        }

        .lic-hub-container {
          max-width: 1320px;
          margin: 0 auto;
        }

        .lic-card {
          position: relative;
          display: flex;
          flex-direction: column;
          background: linear-gradient(143deg, rgba(4, 16, 17, 0.9) 52.5%, rgba(11, 52, 46, 0.76) 93.02%);
          border: none;
          outline: none;
          border-radius: 24px;
          padding: 24px;
          height: 100%;
        }

        .lic-card-header {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-bottom: 20px;
        }

        .lic-card-flag {
          width: 64px;
          height: 64px;
          border-radius: 9999px;
          object-fit: cover;
          flex-shrink: 0;
          border: none;
          background: transparent;
        }

        .lic-card-title {
          color: #ffffff;
          font-size: clamp(19px, 1.5vw, 22px);
          font-weight: 700;
          line-height: 1.25;
          letter-spacing: -0.015em;
          margin: 0;
        }

        .lic-card-meta-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 14px 16px;
          padding: 16px;
          margin-bottom: 20px;
          border-radius: 16px;
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
        }

        .lic-card-meta-item {
          display: flex;
          align-items: center;
          gap: 10px;
          min-width: 0;
        }

        .lic-card-meta-icon {
          color: #00ebaa;
          flex-shrink: 0;
        }

        .lic-card-meta-text {
          color: #d6ebe7;
          font-size: 13.5px;
          font-weight: 500;
          line-height: 1.35;
          margin: 0;
        }

        .lic-card-btn {
          margin-top: auto;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          padding: 12px 18px;
          border-radius: 12px;
          font-size: 14px;
          font-weight: 600;
          color: #04160f;
          background: radial-gradient(65% 140% at 50% -10%, #46ffc8 0%, #00eb9f 40%, #00c984 75%, #02a86e 100%);
          text-decoration: none;
          transition: filter 0.2s ease, transform 0.2s ease;
        }

        .lic-card-btn:hover {
          filter: brightness(1.08);
        }

        @media (max-width: 768px) {
          .lic-hub-panel {
            padding: 36px 16px 56px;
            border-radius: 36px 36px 0 0;
          }

          .lic-card {
            padding: 20px;
          }

          .lic-card-flag {
            width: 56px;
            height: 56px;
          }
        }

      `}</style>

      {/* =========================================================================
          HERO SECTION (2nd Image Layout + 1st Image Emerald Color Theme)
          Full-width background image, edge-to-edge, NO card borders
          ========================================================================= */}
      <section className="events-hero-section">
        {/* Full-width Background Image & Dark Emerald Overlay */}
        <div className="events-hero-bg">
          <Image
            src="/assets/event-hero-1-scaled.webp"
            alt=""
            aria-hidden="true"
            fill
            priority
            className="events-hero-bg-img"
          />
        </div>

        {/* Hero Content Container directly over full-width background */}
        <div className="events-hero-container">
          <h1 className="events-hero-title" data-anim="from-top">
            iGaming Licensing &amp; Regulations
          </h1>

          <div className="events-hero-logo" data-anim="from-bottom" data-anim-delay="1">
            <Image
              src="/assets/logo.webp"
              alt="Kvaornux"
              width={320}
              height={80}
              className="w-auto h-12 sm:h-14 md:h-16 object-contain"
              priority
            />
          </div>

          <div className="events-hero-name" data-anim="from-bottom" data-anim-delay="2">
            Global Compliance &amp; Jurisdiction Architecture
          </div>

          <p className="events-hero-desc" data-anim="from-bottom" data-anim-delay="2">
            Compare licensing requirements, timelines, fees and application steps across leading iGaming jurisdictions. Use our verified guides to evaluate your options, then plan the software for your casino or sportsbook.
          </p>
        </div>
      </section>

      {/* =========================================================================
          JURISDICTIONS GRID SECTION (Image 2 Panel Style + Image 3 Card Layout)
          ========================================================================= */}
      <section className="w-full pb-8">
        <div className="lic-hub-panel">
          <div className="lic-hub-container">
            <div data-anim="from-bottom" className="mb-10 max-w-3xl">
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-4">
                iGaming Licensing
              </h2>
              <p className="text-sm sm:text-base text-[#b7dad4] leading-relaxed">
                We undertake the full process of preparing and submitting your iGaming licence application in the most favourable gaming jurisdictions worldwide. Click the links below to learn more about each licence.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
              {jurisdictions.map((item, index) => (
                <div
                  key={item.id}
                  data-anim="fade-in"
                  data-anim-delay={String((index % 3) + 1)}
                  className="lic-card"
                >
                  <div className="lic-card-header">
                    <img
                      src={item.flag}
                      alt={item.flagAlt}
                      width={64}
                      height={64}
                      loading="lazy"
                      className="lic-card-flag"
                    />
                    <h3 className="lic-card-title">{item.title}</h3>
                  </div>

                  <div className="lic-card-meta-grid">
                    <div className="lic-card-meta-item">
                      <Clock size={16} className="lic-card-meta-icon" aria-hidden="true" />
                      <p className="lic-card-meta-text">{item.timeframe}</p>
                    </div>
                    <div className="lic-card-meta-item">
                      <BadgeDollarSign size={16} className="lic-card-meta-icon" aria-hidden="true" />
                      <p className="lic-card-meta-text">{item.cost}</p>
                    </div>
                    <div className="lic-card-meta-item">
                      <ListChecks size={16} className="lic-card-meta-icon" aria-hidden="true" />
                      <p className="lic-card-meta-text">{item.scope}</p>
                    </div>
                    <div className="lic-card-meta-item">
                      <Megaphone size={16} className="lic-card-meta-icon" aria-hidden="true" />
                      <p className="lic-card-meta-text">{item.positioning}</p>
                    </div>
                  </div>

                  <Link href={item.link} className="lic-card-btn">
                    {item.ctaLabel}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          WHY LICENSING IS VITAL & WHAT'S INCLUDED (DiscoverMore Design)
          ========================================================================= */}
      <DiscoverMore
        customTitle="Why an iGaming Licence Is Vital for Your Success"
        customSubtitle="Obtaining the right iGaming licence legitimizes your online gambling business, strengthens credibility with players and payment providers, unlocks tier-1 game studios, and establishes a compliant foundation for long-term growth."
        customItems={[
          {
            id: 1,
            title: 'Customized Licensing Strategy',
            description:
              'Match your business model, target markets, and launch budget to the right jurisdiction—whether casino, sportsbook, poker, or crypto iGaming.',
            icon: Compass,
            span: 2,
          },
          {
            id: 2,
            title: 'Application & Dossier Preparation',
            description:
              'Structured preparation of corporate records, ownership disclosures, AML/KYC policies, and platform technical briefs for regulator review.',
            icon: FileCheck2,
            span: 2,
          },
          {
            id: 3,
            title: 'Payment & Banking Readiness',
            description:
              'Align corporate structuring and compliance documentation early so you can onboard fiat PSPs, crypto rails, and corporate bank accounts smoothly.',
            icon: Landmark,
            span: 2,
          },
          {
            id: 4,
            title: 'Platform & Technical Compliance',
            description:
              'Ensure single-wallet PAM, RNG certification, geo-blocking, responsible gaming limits, and audit logs meet regulatory checklists.',
            icon: ShieldCheck,
            span: 2,
          },
          {
            id: 5,
            title: 'Post-Licensing & Renewal Support',
            description:
              'Stay ahead of regulatory updates, domain additions, and annual renewal obligations as your operation scales into new markets.',
            icon: RefreshCw,
            span: 2,
          },
          {
            id: 6,
            title: 'Global Jurisdiction Coverage',
            description:
              'Navigate Curaçao, Anjouan, Nevis, Mwali, Tobique, Kahnawake, Malta, Isle of Man, and Ontario with clear cost and timeline visibility.',
            icon: Globe,
            span: 2,
          },
        ]}
      />

      {/* Frequently Asked Questions */}
      <FAQSection customFaqData={licensingFaqs} hideBgImage />

      {/* Contact Section */}
      <section id="contact-us" className="py-16 bg-[#0b0b0f] relative z-10">
        <ContactForm />
      </section>
    </div>
  );
}

