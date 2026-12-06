'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

interface InsightPost {
  title: string;
  description: string;
  href: string;
  tag: string;
  readTime: string;
  date: string;
  image: string;
  alt: string;
}

const featuredInsights: InsightPost[] = [
  {
    title: 'White Label Casino Cost & Online Casino Pricing Guide (2026)',
    description:
      'Understand white label casino cost, white label casino pricing, and how much it costs to start an online casino across white label, turnkey, and custom builds.',
    href: '/blog/white-label-casino-cost',
    tag: 'Casino Pricing',
    readTime: '7 min read',
    date: '03.12.2026',
    image: '/assets/features/gambling-software-for-sale-banner.webp',
    alt: 'White Label Casino Cost & Online Casino Pricing Guide',
  },
  {
    title: 'Sportsbook Software Pricing: White Label, Turnkey & API Cost Guide',
    description:
      'Compare sportsbook software pricing, sportsbook software cost, and white label sportsbook cost across turnkey, white label, and API integration models.',
    href: '/blog/sportsbook-software-pricing',
    tag: 'Sportsbook Pricing',
    readTime: '6 min read',
    date: '03.12.2026',
    image: '/assets/features/white-label-sportsbook-providers-banner.webp',
    alt: 'Sportsbook Software Pricing Guide',
  },
  {
    title: 'Sweepstakes Casino Development Cost: Turnkey vs. Custom Guide',
    description:
      'Understand sweepstakes casino development cost across turnkey and custom builds, including dual-currency wallets, AMOE, game integrations, KYC, and geolocation.',
    href: '/blog/sweepstakes-casino-development-cost',
    tag: 'Sweepstakes Pricing',
    readTime: '6 min read',
    date: '03.12.2026',
    image: '/assets/features/choosing-sweepstakes-casino-software-provider-banner.webp',
    alt: 'Sweepstakes Casino Development Cost Guide',
  },
  {
    title: 'White Label vs Turnkey Casino: Which Should You Choose?',
    description:
      'Compare white label and turnkey casino packages by launch time, upfront cost, sportsbook inclusion, source code rights and ongoing support.',
    href: '/blog/white-label-vs-turnkey-casino',
    tag: 'White Label vs Turnkey',
    readTime: '5 min read',
    date: '03.11.2026',
    image: '/assets/features/white-label-vs-turnkey-casino-banner.webp',
    alt: 'White Label vs Turnkey Casino Comparison',
  },
  {
    title: 'Crypto Casino White Label: 7 Checks Before You Sign',
    description:
      'Choosing a crypto casino white label provider? Use these seven demo and contract checks to compare wallets, games, fees, withdrawals and ownership.',
    href: '/blog/crypto-casino-white-label',
    tag: 'Crypto Casino',
    readTime: '8 min read',
    date: '03.11.2026',
    image: '/assets/features/crypto-casino-white-label-banner.webp',
    alt: 'Crypto Casino White Label Checklist',
  },
  {
    title: 'What Is a Casino Game Aggregator API? Architecture & Integration',
    description:
      'Explore how a casino game aggregator API connects thousands of slots, live dealer tables, and crash games through one unified wallet integration.',
    href: '/blog/what-is-casino-game-aggregator-api',
    tag: 'API Integration',
    readTime: '10 min read',
    date: '25.09.2026',
    image: '/assets/features/casino-game-providers-api-aggregator.webp',
    alt: 'Casino Game Aggregator API Guide',
  },
];

export default function BlogInsightsSection() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const elementsRef = useRef<(HTMLElement | null)[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const dragState = useRef({ startX: 0, scrollLeft: 0, moved: false });

  useEffect(() => {
    const elements = elementsRef.current.filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.target instanceof HTMLElement) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.15 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = sliderRef.current;
    if (!el) return;
    setIsDragging(true);
    dragState.current = {
      startX: e.pageX - el.offsetLeft,
      scrollLeft: el.scrollLeft,
      moved: false,
    };
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging || !sliderRef.current) return;
    e.preventDefault();
    const x = e.pageX - sliderRef.current.offsetLeft;
    const walk = (x - dragState.current.startX) * 1.2;
    if (Math.abs(walk) > 5) dragState.current.moved = true;
    sliderRef.current.scrollLeft = dragState.current.scrollLeft - walk;
  };

  const stopDragging = () => setIsDragging(false);

  return (
    <section
      className="relative overflow-hidden py-16 sm:py-20 md:py-24"
      style={{
        background:
          'radial-gradient(55% 70% at 8% 12%, rgba(0, 235, 170, 0.11) 0%, rgba(12, 52, 42, 0.28) 38%, rgba(11, 11, 15, 0) 75%), linear-gradient(90deg, #071a15 0%, #081512 42%, #0b0b0f 85%)',
      }}
    >
      <style>{`
        @keyframes blogFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes blogFromBottom {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .blog-section [data-anim="fade-in"] { opacity: 0; }
        .blog-section [data-anim="fade-in"].visible { animation: blogFadeIn 0.6s ease-out forwards; }
        .blog-section [data-anim="from-bottom"] { opacity: 0; }
        .blog-section [data-anim="from-bottom"].visible { animation: blogFromBottom 0.6s ease-out forwards; }
        .blog-section [data-anim-delay="1"].visible { animation-delay: 0.1s; }
        .blog-section [data-anim-delay="2"].visible { animation-delay: 0.2s; }
      `}</style>

      <div className="blog-section relative z-10">
        {/* Title aligned to main container */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-12">
          <h2
            ref={(el) => {
              elementsRef.current[0] = el;
            }}
            data-anim="from-bottom"
            className="mb-10 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight sm:mb-12"
            style={{
              background:
                'linear-gradient(147deg, rgba(255, 255, 255, 0.33) 10%, rgba(61, 75, 71, 0.33) 90%), #fff',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Kvaornux Blog
          </h2>
        </div>

        {/* Full-bleed Horizontal Peek Slider (no left clip on scroll) */}
        <div
          ref={(el) => {
            elementsRef.current[1] = el;
          }}
          data-anim="fade-in"
          data-anim-delay="1"
          className="relative w-full"
        >
          <div
            ref={sliderRef}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={stopDragging}
            onMouseLeave={stopDragging}
            className={`flex gap-5 overflow-x-auto pb-2 pl-4 pr-12 select-none [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-6 sm:pl-6 md:pl-12 xl:pl-[calc((100vw-80rem)/2+3rem)] ${
              isDragging ? 'cursor-grabbing' : 'cursor-grab'
            }`}
          >
            {featuredInsights.map((post) => (
              <Link
                key={post.href}
                href={post.href}
                draggable={false}
                onClick={(e) => {
                  if (dragState.current.moved) e.preventDefault();
                }}
                className="flex w-[88%] shrink-0 flex-col overflow-hidden rounded-[20px] sm:w-[48%] lg:w-[416px]"
                style={{
                  background:
                    'linear-gradient(180deg, #0d3a30 0%, #092922 100%)',
                }}
              >
                {/* Flush Full-Bleed Top Image */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#081512]">
                  <img
                    src={post.image}
                    alt={post.alt}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* Card Content */}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="mb-3 flex items-start justify-between gap-3">
                      <h3 className="text-[19px] font-bold leading-snug text-white line-clamp-3">
                        {post.title}
                      </h3>
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        className="mt-1 shrink-0 text-white/60"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M7 17L17 7M7 7h10v10"
                        />
                      </svg>
                    </div>

                    <p className="mb-5 text-sm leading-relaxed text-white/65 line-clamp-2">
                      {post.description}
                    </p>
                  </div>

                  {/* Bottom Meta Row */}
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-block rounded-full border border-[#00ebaa]/35 bg-[#00ebaa]/10 px-3 py-1 font-medium text-[#00ebaa]">
                        {post.tag}
                      </span>
                      <span className="text-white/65">• {post.readTime}</span>
                    </div>
                    <span className="shrink-0 text-white/60">{post.date}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Right-edge dark fade mask for peeking card */}
          <div
            className="pointer-events-none absolute inset-y-0 right-0 hidden w-24 sm:block"
            style={{
              background:
                'linear-gradient(90deg, rgba(11, 11, 15, 0) 0%, #0b0b0f 95%)',
            }}
          />
        </div>

        {/* Bottom-Right "All Articles" Button */}
        <div
          ref={(el) => {
            elementsRef.current[2] = el;
          }}
          data-anim="from-bottom"
          data-anim-delay="2"
          className="mx-auto mt-8 flex max-w-7xl justify-end px-4 sm:px-6 md:px-12"
        >
          <Link
            href="/blog"
            className="inline-flex items-center justify-center rounded-full border border-white/25 bg-transparent px-7 py-2.5 text-sm font-medium text-white"
          >
            All Articles
          </Link>
        </div>
      </div>
    </section>
  );
}
