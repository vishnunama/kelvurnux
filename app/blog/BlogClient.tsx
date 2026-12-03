'use client';

import React from 'react';
import Link from "next/link";
import PartnershipBanner from '@/src/components/partnershipbanner/PartnershipBanner';

const blogs = [
  {
    title: "White Label Casino Cost & Online Casino Pricing Guide (2026)",
    description:
      "Understand white label casino cost, white label casino pricing, and how much it costs to start an online casino across white label, turnkey, and custom builds.",
    href: "/blog/white-label-casino-cost",
    tag: "Casino Pricing",
    readTime: "7 min read",
    date: "03.12.2026",
    image: "/assets/features/gambling-software-for-sale-banner.webp",
  },
  {
    title: "Sportsbook Software Pricing: White Label, Turnkey & API Cost Guide",
    description:
      "Compare sportsbook software pricing, sportsbook software cost, and white label sportsbook cost across turnkey, white label, and API integration models.",
    href: "/blog/sportsbook-software-pricing",
    tag: "Sportsbook Pricing",
    readTime: "6 min read",
    date: "03.12.2026",
    image: "/assets/features/white-label-sportsbook-providers-banner.webp",
  },
  {
    title: "Sweepstakes Casino Development Cost: Turnkey vs. Custom Guide",
    description:
      "Understand sweepstakes casino development cost across turnkey and custom builds, including dual-currency wallets, AMOE, game integrations, KYC, and geolocation.",
    href: "/blog/sweepstakes-casino-development-cost",
    tag: "Sweepstakes Pricing",
    readTime: "6 min read",
    date: "03.12.2026",
    image: "/assets/features/choosing-sweepstakes-casino-software-provider-banner.webp",
  },
  {
    title: "White Label Sportsbook Providers: How to Compare",
    description:
      "Compare white label sportsbook providers by sports coverage, trading controls, fees, match-day support and player data access before signing.",
    href: "/blog/white-label-sportsbook-providers",
    tag: "Sportsbook Providers",
    readTime: "7 min read",
    date: "03.11.2026",
    image: "/assets/features/white-label-sportsbook-providers-banner.webp",
  },
  {
    title: "White Label Casino Integration: Games, Payments & Wallets",
    description:
      "Learn how white label casino integration connects games, payments and wallets. See what to confirm in your quote and test before launch.",
    href: "/blog/white-label-casino-integration",
    tag: "Casino Integration",
    readTime: "6 min read",
    date: "03.11.2026",
    image: "/assets/features/white-label-casino-integration-banner.webp",
  },
  {
    title: "White Label vs Turnkey Casino: Which Should You Choose?",
    description:
      "Compare white label and turnkey casino packages by launch time, upfront cost, sportsbook inclusion, source code rights and ongoing support.",
    href: "/blog/white-label-vs-turnkey-casino",
    tag: "White Label vs Turnkey",
    readTime: "5 min read",
    date: "03.11.2026",
    image: "/assets/features/white-label-vs-turnkey-casino-banner.webp",
  },
  {
    title: "Gambling Software for Sale: What to Check Before Buying a Casino Platform",
    description:
      "Buying gambling software? Compare casino platform quotes, source code rights, game API fees and support before you sign.",
    href: "/blog/gambling-software-for-sale",
    tag: "Gambling Software for Sale",
    readTime: "6 min read",
    date: "03.11.2026",
    image: "/assets/features/gambling-software-for-sale-banner.webp",
  },
  {
    title: "Sportsbook Integration: How to Add Sports Betting to an Existing Casino",
    description:
      "Adding sports betting to your casino? Compare sportsbook integration options and test player login, wallets, bet settlement and reporting before launch.",
    href: "/blog/sportsbook-integration",
    tag: "Sportsbook Integration",
    readTime: "6 min read",
    date: "03.11.2026",
    image: "/assets/features/sportsbook-integration-banner.webp",
  },
  {
    title: "How to Start Your Own iGaming Business: A Launch Checklist for Operators",
    description:
      "Start your own iGaming business with a practical operator checklist. Compare quotes, test games and payments, and decide when you’re ready to launch.",
    href: "/blog/start-your-own-igaming-business",
    tag: "iGaming Business",
    readTime: "7 min read",
    date: "03.11.2026",
    image: "/assets/features/start-your-own-igaming-business-banner.webp",
  },
  {
    title: "Crypto Casino White Label: 7 Checks Before You Sign",
    description:
      "Choosing a crypto casino white label provider? Use these seven demo and contract checks to compare wallets, games, fees, withdrawals and ownership.",
    href: "/blog/crypto-casino-white-label",
    tag: "Crypto Casino",
    readTime: "8 min read",
    date: "03.11.2026",
    image: "/assets/features/crypto-casino-white-label-banner.webp",
  },
  {
    title: "Sweepstakes Fraud Prevention in 2026: An Operator's Guide",
    description:
      "Learn how sweepstakes operators prevent fraud in 2026. Explore multi-accounting defense, payment chargeback mitigation, KYC workflows, and wallet protection.",
    href: "/blog/sweepstakes-fraud-prevention",
    tag: "Sweepstakes",
    readTime: "16 min read",
    date: "29.10.2026",
    image: "/assets/features/sweepstakes-fraud-prevention-banner.webp",
  },
  {
    title: "Game Aggregation for Sweepstakes Operators: A Complete Guide for 2026",
    description:
      "Learn how game aggregation works for sweepstakes operators in 2026. Explore game catalog sourcing, Gold Coin and Sweeps Coin availability, commercial pricing models, and studio licensing.",
    href: "/blog/sweepstakes-game-aggregation",
    tag: "Sweepstakes",
    readTime: "15 min read",
    date: "29.10.2026",
    image: "/assets/features/sweepstakes-game-aggregation-banner.webp",
  },
  {
    title: "Sweepstakes Casino Payments in 2026: Methods, Gateways & Redemptions",
    description:
      "Explore sweepstakes casino payment processing in 2026. Learn how operators handle Gold Coin purchases, Sweeps Coin prize redemptions, merchant gateways, and KYC verification.",
    href: "/blog/sweepstakes-casino-payments",
    tag: "Sweepstakes",
    readTime: "16 min read",
    date: "29.10.2026",
    image: "/assets/features/sweepstakes-casino-payments-banner.webp",
  },
  {
    title: "How to Choose a Sweepstakes Casino Software Provider",
    description:
      "Compare sweepstakes software providers on features, AMOE support, game integrations, development costs, contracts, and source code ownership.",
    href: "/blog/choosing-sweepstakes-casino-software-provider",
    tag: "Sweepstakes",
    readTime: "14 min read",
    date: "27.10.2026",
    image: "/assets/features/choosing-sweepstakes-casino-software-provider-banner.webp",
  },
  {
    title: "Sweepstakes Casino API Integration: How Games Connect to Dual-Currency Wallets",
    description:
      "Learn how sweepstakes casino API integration connects games, aggregators and dual-currency wallets, including Gold Coin and Sweeps Coin sessions, wallet callbacks, bet/win transactions, rollbacks and reconciliation.",
    href: "/blog/sweepstakes-casino-api-integration",
    tag: "API Integration",
    readTime: "15 min read",
    date: "06.10.2026",
    image: "/assets/features/sweepstakes-casino-api-integration-banner.webp",
  },
  {
    title: "What Is Sweepstakes Casino Software? A Complete Guide for Operators",
    description:
      "Learn how sweepstakes casino software works, including Gold Coins, Sweeps Coins, AMOE, dual-currency wallets, KYC, geolocation, game integrations, prize redemption and back-office technology.",
    href: "/blog/what-is-sweepstakes-casino-software",
    tag: "Sweepstakes",
    readTime: "16 min read",
    date: "06.10.2026",
    image: "/assets/features/what-is-sweepstakes-casino-software-banner.webp",
  },
  {
    title: "What Is a Casino Game Aggregator API?",
    description:
      "Learn how casino game aggregation connects an iGaming platform with multiple game providers through a single technical integration.",
    href: "/blog/what-is-casino-game-aggregator-api",
    tag: "Game Aggregation",
    readTime: "12 min read",
    date: "25.09.2026",
    image: "/assets/features/casino-game-providers-api-aggregator.webp",
  },
  {
    title: "Game Aggregator vs Direct Game Provider Integration",
    description:
      "Compare game aggregation and direct provider integrations across architecture, maintenance, commercial control and platform operations.",
    href: "/blog/game-aggregator-vs-direct-provider-integration",
    tag: "Game Aggregation",
    readTime: "14 min read",
    date: "25.09.2026",
    image: "/assets/features/online-casino-game-aggregation-10000-plus-slots.webp",
  },
  {
    title: "How Casino Game API Integration Works",
    description:
      "Understand the technical flow behind casino game APIs, including authentication, game launch, wallet communication, bets, wins, refunds and testing.",
    href: "/blog/how-casino-game-api-integration-works",
    tag: "API Integration",
    readTime: "15 min read",
    date: "25.09.2026",
    image: "/assets/features/turnkey-igaming-platform-infrastructure-services.webp",
  },
  {
    title: "Seamless Wallet vs Transfer Wallet in iGaming",
    description:
      "Understand how seamless and transfer wallet models handle player balances, gameplay transactions, fund movement and reconciliation.",
    href: "/blog/seamless-wallet-vs-transfer-wallet-igaming",
    tag: "Wallet Architecture",
    readTime: "14 min read",
    date: "28.09.2026",
    image: "/assets/features/igaming-financial-reconciliation-auto-invoices.webp",
  },
  {
    title: "iGaming Software Development: A Complete Guide to Building an iGaming Platform",
    description:
      "Learn how iGaming software development works, from platform architecture, PAM and wallets to casino, sportsbook, game aggregation, payments, security and integrations.",
    href: "/blog/igaming-software-development",
    tag: "iGaming Development",
    readTime: "18 min read",
    date: "01.10.2026",
    image: "/assets/features/igaming-software-development-banner.webp",
  },
];

// ✅ GLOBAL FUNCTION - Reset animations anywhere
const resetAllAnimations = () => {
  const allAnimElements = document.querySelectorAll('[data-anim]');
  
  // Remove visible class
  allAnimElements.forEach((el) => {
    el.classList.remove('visible');
  });

  // Re-trigger with delay
  setTimeout(() => {
    allAnimElements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      // If element is in viewport, add visible class
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        el.classList.add('visible');
      }
    });

    // Setup observer for rest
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

export default function BlogPage() {
  // ✅ ON MOUNT - Initialize animations
  React.useEffect(() => {
    // Immediate call
    resetAllAnimations();
    
    // Also call after short delay to ensure DOM is ready
    const timer = setTimeout(() => {
      resetAllAnimations();
    }, 200);

    return () => clearTimeout(timer);
  }, []);

  // ✅ BACK BUTTON DETECTION - popstate
  React.useEffect(() => {
    const handlePopState = () => {
      setTimeout(() => {
        resetAllAnimations();
      }, 100);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // ✅ TAB REFOCUS - visibilitychange
  React.useEffect(() => {
    const handleVisibilityChange = () => {
      if (!document.hidden) {
        setTimeout(() => {
          resetAllAnimations();
        }, 100);
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  // ✅ SCROLL LISTENER - Dynamic animations
  React.useEffect(() => {
    const handleScroll = () => {
      const allAnimElements = document.querySelectorAll('[data-anim]');
      allAnimElements.forEach((el) => {
        if (!el.classList.contains('visible')) {
          const rect = el.getBoundingClientRect();
          if (rect.top < window.innerHeight && rect.bottom > 0) {
            el.classList.add('visible');
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#0b0b0f] text-white">
      <style>{`
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        @keyframes from-bottom {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes from-top {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        /* ✅ FIX: Elements visible by default, then animate */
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

        .gradient-text {
          background: linear-gradient(147deg, rgba(255, 255, 255, 0.33) 10%, rgba(61, 75, 71, 0.33) 90%), #fff;
          background-blend-mode: darken, normal;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .border-line {
          position: relative;
          width: 80%;
          height: 2px;
          margin: 0 auto 3rem;
          background: linear-gradient(to right, rgba(255, 255, 255, 0) 0, rgba(88, 153, 152, 0.9) 49.8%, rgba(88, 153, 152, 0.9) 50.2%, rgba(255, 255, 255, 0) 100%);
        }



        .search-input {
          width: 100%;
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.5);
          border-radius: 10rem;
          padding: 0.8rem 3rem 0.8rem 3.5rem;
          color: #fff;
          font-size: 0.95rem;
          outline: 0;
          transition: border-color 0.3s;
        }

        .search-input::placeholder {
          color: rgba(255, 255, 255, 0.5);
        }

        .search-input:focus {
          border-color: rgba(88, 153, 152, 0.9);
        }

        .search-field {
          position: relative;
          display: flex;
          align-items: center;
        }

        .search-icon {
          position: absolute;
          left: 1.2rem;
          color: rgba(255, 255, 255, 0.4);
          pointer-events: none;
          width: 1.6rem;
          height: 1.6rem;
          flex-shrink: 0;
        }

        .search-clear {
          position: absolute;
          right: 1.2rem;
          background: none;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 1.6rem;
          height: 1.6rem;
          transition: all 0.3s ease-in-out;
          padding: 0;
          color: #fff;
        }

        .search-clear:hover {
          opacity: 0.7;
        }

        .search-clear svg {
          stroke: #fff;
          fill: #fff;
          width: 100%;
          height: 100%;
        }

        /* ===== RESPONSIVE STYLES ===== */
        
        /* Tablet & below - 840px */
        @media (max-width: 840px) {


          .border-line {
            margin: 0 auto 2rem;
          }
        }

        /* Mobile - 600px */
        @media (max-width: 600px) {
          .search-input {
            font-size: 0.9rem;
            padding: 0.7rem 2.5rem 0.7rem 3rem;
          }

          .search-icon {
            left: 1rem;
            width: 1.4rem;
            height: 1.4rem;
          }

          .search-clear {
            right: 1rem;
            width: 1.4rem;
            height: 1.4rem;
          }

          .border-line {
            width: 90%;
            margin: 0 auto 2rem;
          }
        }

        /* POSTS SECTION STYLES */
        .posts-container {
          max-width: 1050px;
          margin: 0 auto;
          padding: 0 4rem;
          position: relative;
          z-index: 2;
        }

        .section-title-gradient {
          background: linear-gradient(147deg, rgba(255, 255, 255, 0.33) 10%, rgba(61, 75, 71, 0.33) 90%), #fff;
          background-blend-mode: darken, normal;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .posts-list {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        @media (min-width: 768px) {
          .posts-list {
            gap: 1.75rem;
          }
        }

        .post-item {
          display: flex;
          flex-direction: row;
          align-items: stretch;
          background: linear-gradient(121deg, rgba(0, 235, 170, 0.25) 10.25%, rgba(0, 235, 170, 0.05) 99.99%), #0a141a;
          border: none;
          border-radius: 1.5rem;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.35);
          position: relative;
          overflow: hidden;
          padding: 0 !important;
          margin: 0;
          transition: none !important;
          transform: none !important;
          -webkit-mask-image: -webkit-radial-gradient(white, black);
        }

        .post-item:hover {
          transform: none !important;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.35);
          border: none !important;
        }

        .post-img-wrapper {
          position: relative;
          display: block;
          width: 360px;
          min-height: 220px;
          border-radius: 0;
          border-top-left-radius: 1.5rem;
          border-bottom-left-radius: 1.5rem;
          border-top-right-radius: 0;
          border-bottom-right-radius: 0;
          overflow: hidden;
          flex-shrink: 0;
          cursor: pointer;
          border: none;
          margin: 0 !important;
          padding: 0 !important;
          transform: none !important;
          transition: none !important;
        }

        .post-img-wrapper:hover,
        .post-item:hover .post-img-wrapper,
        .post-item:hover .post-img-wrapper img,
        .post-img-wrapper img:hover {
          transform: none !important;
          scale: 1 !important;
        }

        .post-img-wrapper img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          margin: 0 !important;
          padding: 0 !important;
          border: none;
          border-radius: 0;
          border-top-left-radius: 1.5rem;
          border-bottom-left-radius: 1.5rem;
          border-top-right-radius: 0;
          border-bottom-right-radius: 0;
          transform: none !important;
          transition: none !important;
        }

        .post-content {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          flex: 1;
          padding: 1.75rem 2rem;
          min-height: auto;
        }

        .post-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 1.5rem;
        }

        .post-title-link {
          text-decoration: none;
          flex: 1;
        }

        .post-title {
          color: #fff;
          font-size: 1.4rem;
          font-weight: 600;
          line-height: 1.35;
          margin-bottom: 0.75rem;
          transition: color 0.3s ease-in-out;
        }

        .post-item:hover .post-title {
          color: #00ebaa;
        }

        .post-description {
          color: #a5a5a5;
          font-size: 0.98rem;
          line-height: 1.55;
          margin-bottom: 0.5rem;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .post-arrow-icon {
          width: 1.5rem;
          height: 1.5rem;
          color: rgba(255, 255, 255, 0.4);
          flex-shrink: 0;
          transition: all 0.3s ease;
          margin-top: 0.2rem;
        }

        .post-item:hover .post-arrow-icon {
          color: #00ebaa;
          transform: translate(3px, -3px);
        }

        .post-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: auto;
          padding-top: 0.75rem;
        }

        .post-tags {
          display: flex;
          align-items: center;
          gap: 0.6rem;
        }

        .post-tag {
          border-radius: 0.8rem;
          background: rgba(0, 235, 170, 0.12);
          border: 1px solid rgba(0, 235, 170, 0.25);
          color: #00ebaa;
          font-size: 0.85rem;
          font-weight: 500;
          padding: 0.25rem 0.75rem;
        }

        .post-read-time-badge {
          color: rgba(255, 255, 255, 0.5);
          font-size: 0.85rem;
        }

        .post-date-meta {
          display: flex;
          align-items: center;
          gap: 1.2rem;
          color: #759296;
          font-size: 0.88rem;
          font-weight: 500;
          letter-spacing: 0.05em;
          text-transform: uppercase;
        }

        .hero-decor {
          position: absolute;
          pointer-events: none;
          z-index: 1;
        }

        .hero-decor-left {
          left: 4%;
          bottom: 1rem;
          width: 14rem;
          max-width: 22vw;
          opacity: 0.8;
        }

        .hero-decor-right {
          right: 4%;
          bottom: 1.5rem;
          width: 12rem;
          max-width: 18vw;
          opacity: 0.75;
        }

        @media (max-width: 1024px) {
          .hero-decor {
            display: none;
          }
        }

        /* RESPONSIVE */
        @media (max-width: 900px) and (min-width: 769px) {
          .posts-container {
            padding: 0 1.5rem;
          }
          .post-item {
            flex-direction: row;
            align-items: stretch;
            gap: 0;
            padding: 0 !important;
            margin: 0;
            border: none;
            border-radius: 1.35rem;
            overflow: hidden;
            -webkit-mask-image: -webkit-radial-gradient(white, black);
          }
          .post-img-wrapper {
            display: block;
            width: 260px;
            min-height: 180px;
            height: auto;
            border-radius: 0;
            border-top-left-radius: 1.35rem;
            border-bottom-left-radius: 1.35rem;
            border-top-right-radius: 0;
            border-bottom-right-radius: 0;
            margin: 0 !important;
            padding: 0 !important;
            border: none;
            overflow: hidden;
          }
          .post-img-wrapper img {
            border-top-left-radius: 1.35rem;
            border-bottom-left-radius: 1.35rem;
            border-top-right-radius: 0;
            border-bottom-right-radius: 0;
          }
          .post-content {
            padding: 1.25rem 1.5rem;
          }
          .post-title {
            font-size: 1.25rem;
          }
        }

        @media (max-width: 768px) {
          .posts-container {
            padding: 0 1rem;
          }
          .posts-list {
            gap: 1.25rem;
          }
          .post-item {
            flex-direction: column;
            align-items: stretch;
            gap: 0;
            padding: 0 !important;
            margin: 0;
            border: none;
            border-radius: 1.25rem;
            overflow: hidden;
            -webkit-mask-image: -webkit-radial-gradient(white, black);
          }
          .post-img-wrapper {
            display: block;
            width: 100% !important;
            height: clamp(200px, 52vw, 240px) !important;
            min-height: unset !important;
            border-radius: 0 !important;
            border-top-left-radius: 1.25rem !important;
            border-top-right-radius: 1.25rem !important;
            border-bottom-left-radius: 0 !important;
            border-bottom-right-radius: 0 !important;
            margin: 0 !important;
            padding: 0 !important;
            border: none !important;
            overflow: hidden;
          }
          .post-img-wrapper img {
            display: block;
            width: 100% !important;
            height: 100% !important;
            object-fit: cover;
            margin: 0 !important;
            padding: 0 !important;
            border: none !important;
            border-radius: 0 !important;
            border-top-left-radius: 1.25rem !important;
            border-top-right-radius: 1.25rem !important;
            border-bottom-left-radius: 0 !important;
            border-bottom-right-radius: 0 !important;
          }
          .post-content {
            min-height: auto;
            padding: 1.25rem 1.25rem 1.5rem 1.25rem;
          }
          .post-bottom {
            flex-wrap: wrap;
            gap: 0.8rem;
          }
        }
      `}</style>

      {/* HERO SECTION */}
      <section
        className="relative overflow-hidden"
        style={{
          padding: 'clamp(5.5rem, 7.5rem, 7.5rem) 0 2rem',
          background: 'radial-gradient(120% 100% at 50% 40%, rgba(0, 235, 170, 0.20) 0%, rgba(0, 235, 170, 0.06) 60%, rgba(11, 11, 15, 0) 100%), #0b0b0f',
        }}
      >
        {/* Decor Images (Left & Right Cubes) */}
        <div className="hero-decor hero-decor-left">
          <img
            src="/assets/about-us-el-1.webp"
            alt=""
            width={188}
            height={195}
            loading="lazy"
            decoding="async"
            className="w-full h-auto"
          />
        </div>
        <div className="hero-decor hero-decor-right">
          <img
            src="/assets/about-us-el-2.webp"
            alt=""
            width={165}
            height={156}
            loading="lazy"
            decoding="async"
            className="w-full h-auto"
          />
        </div>

        {/* Content Container */}
        <div 
          className="relative z-20"
          style={{
            maxWidth: '100%',
            margin: '0 auto',
            padding: '0 clamp(1.6rem, 5vw, 2rem)',
            width: '100%',
          }}
        >
          <div style={{ marginBottom: '2rem' }}>
            {/* Title */}
            <h1 
              data-anim="from-bottom"
              data-anim-delay="1"
              className="gradient-text"
              style={{
                fontSize: 'clamp(2.2rem, 4vw, 3.8rem)',
                fontStyle: 'normal',
                fontWeight: 700,
                lineHeight: 1.25,
                letterSpacing: '-0.03rem',
                margin: '0 auto 1.2rem',
                textAlign: 'center',
              }}
            >
              Kvaornux iGaming Blog
            </h1>

            {/* Subtitle */}
            <p 
              data-anim="from-bottom"
              data-anim-delay="2"
              style={{
                color: '#a5a5a5',
                maxWidth: '750px',
                margin: '0 auto 2rem',
                fontSize: 'clamp(0.95rem, 1.8vw, 1.125rem)',
                fontStyle: 'normal',
                fontWeight: 400,
                lineHeight: 1.55,
                textAlign: 'center',
                position: 'relative',
                zIndex: 2,
              }}
            >
              Explore practical perspectives on the technology and market shifts shaping the industry. Our iGaming blog provides a behind-the-scenes look at the operations and trends currently moving the sector.
            </p>
          </div>
        </div>
      </section>

      {/* POSTS LIST SECTION */}
      <section
        className="post-list-section relative"
        style={{
          padding: '1.5rem 0 6rem',
          background: '#0b0b0f',
        }}
      >
        {/* 🔵 Gradient Background */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(91.68% 48.4% at 29.55% 73.5%, rgba(43,255,191,0.13) 0%, rgba(13,11,16,0) 46.4%)',
            pointerEvents: 'none',
          }}
        />

        {/* 🟣 Grid Overlay */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.05]"
          style={{
            backgroundImage: 'url(/assets/grid-bg.svg)',
            backgroundRepeat: 'repeat',
            backgroundPosition: '50% 50%',
            backgroundSize: '8rem 6.3rem',
            WebkitMaskImage:
              'linear-gradient(to bottom, transparent, black 20%, black 80%, transparent)',
            maskImage:
              'linear-gradient(to bottom, transparent, black 20%, black 80%, transparent)',
          }}
        />

        <div className="posts-container">
          {/* Section Title */}
          <h2
            className="section-title-gradient text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight"
            style={{
              marginBottom: '2.5rem',
              textAlign: 'left',
              color: '#fff',
              position: 'relative',
              zIndex: 2,
            }}
          >
            All blogs
          </h2>

          {/* Posts List (Row by Row) */}
          <div className="posts-list">
            {blogs.map((blog, index) => (
              <article 
                key={blog.href} 
                className="post-item" 
                data-anim="from-bottom" 
                data-anim-delay={String((index % 3) + 1)}
              >
                {/* Left Side - Image */}
                <Link href={blog.href} className="post-img-wrapper">
                  <img
                    src={blog.image}
                    alt={blog.title}
                    loading="lazy"
                    decoding="async"
                  />
                </Link>

                {/* Right Side - Content */}
                <div className="post-content">
                  <div className="post-top">
                    <Link href={blog.href} className="post-title-link">
                      <h3 className="post-title">{blog.title}</h3>
                      <p className="post-description">{blog.description}</p>
                    </Link>
                    <Link href={blog.href} aria-label={`Read ${blog.title}`}>
                      <svg
                        className="post-arrow-icon"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <line x1="7" y1="17" x2="17" y2="7"></line>
                        <polyline points="7 7 17 7 17 17"></polyline>
                      </svg>
                    </Link>
                  </div>

                  <div className="post-bottom">
                    <div className="post-tags">
                      <span className="post-tag">{blog.tag}</span>
                      <span className="post-read-time-badge">• {blog.readTime}</span>
                    </div>

                    <div className="post-date-meta">
                      <span>{blog.date || "04.05.2026"}</span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PARTNERSHIP BANNER */}
      <PartnershipBanner />
    </div>
  );
}