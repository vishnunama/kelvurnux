'use client';

import React, { useRef, useEffect } from 'react';
import Link from 'next/link';

const col1 = [
  '3oaks.svg', 'tada.svg', 'spribe.svg', 'ruby.svg', 'octo.svg', 'blueprint.svg',
  'global.svg', 'ela-s2b.svg', 'pariplay.webp', 'ggames.svg', 'netgaming.svg',
  'tomhorn.svg', 'pg.svg', 'leap.svg', 'inspired.svg', 'spinomenal.svg', 'redrake.svg',
  'goldenhero.svg', 'givme.svg', 'oryxgaming2.svg', 'oryxgaming1.svg', 'casinotechnology.svg',
  'irondog.svg', '1x2.svg', 'betsoft.svg', 'playson.svg', 'nolimitcity.svg', 'playson1.svg',
  'wazdan.svg', 'skywind.svg', 'bf.svg', 'relaxgaming.svg', 'playtech.svg', 'elk.svg',
  'yggdrasil.svg', 'quickspin.svg', 'amatic.svg', 'redtiger.svg', 'novomatic.svg',
  'netent.svg', 'pragmaticplay.svg', 'playngo.svg', 'evolutiongaming.svg'
];

const col2 = [
  'global.svg', 'blueprint.svg', 'octo.svg', 'ruby.svg', 'spribe.svg', 'tada.svg',
  '3oaks.svg', 'pragmaticplay.svg', 'netent.svg', 'evolutiongaming.svg', 'playngo.svg',
  'spinomenal.svg', 'elk.svg', 'quickspin.svg', 'nolimitcity.svg', 'yggdrasil.svg',
  'pg.svg', 'redtiger.svg', 'relaxgaming.svg', 'bf.svg', '1x2.svg', 'skywind.svg',
  'wazdan.svg', 'tomhorn.svg', 'ela-s2b.svg', 'novomatic.svg', 'amatic.svg', 'playtech.svg',
  'playson1.svg', 'playson.svg', 'betsoft.svg', 'irondog.svg', 'casinotechnology.svg',
  'oryxgaming1.svg', 'oryxgaming2.svg', 'givme.svg', 'goldenhero.svg', 'redrake.svg',
  'inspired.svg', 'leap.svg', 'netgaming.svg', 'ggames.svg', 'pariplay.webp'
];

const col3 = [
  'yggdrasil.svg', 'wazdan.svg', 'tomhorn.svg', 'tada.svg', 'spribe.svg', 'spinomenal.svg',
  'skywind.svg', 'ruby.svg', 'relaxgaming.svg', 'pariplay.webp', 'redtiger.svg', 'redrake.svg',
  'quickspin.svg', 'pragmaticplay.svg', 'playtech.svg', 'playson.svg', 'playngo.svg',
  'oryxgaming1.svg', 'octo.svg', 'nolimitcity.svg', 'netgaming.svg', 'netent.svg', 'leap.svg',
  'oryxgaming2.svg', 'irondog.svg', 'inspired.svg', 'pg.svg', 'novomatic.svg',
  'goldenhero.svg', 'givme.svg', 'ggames.svg', 'playson1.svg', 'global.svg',
  'evolutiongaming.svg', 'elk.svg', 'ela-s2b.svg', 'casinotechnology.svg', 'blueprint.svg',
  'bf.svg', 'betsoft.svg', 'amatic.svg', '3oaks.svg', '1x2.svg'
];

const col4 = [
  'pragmaticplay.svg', 'netent.svg', 'evolutiongaming.svg', 'playngo.svg', 'spinomenal.svg',
  'elk.svg', 'quickspin.svg', 'nolimitcity.svg', 'yggdrasil.svg', 'pg.svg', 'redtiger.svg',
  'relaxgaming.svg', 'bf.svg', '1x2.svg', 'skywind.svg', 'wazdan.svg', 'tomhorn.svg',
  'ela-s2b.svg', 'novomatic.svg', 'amatic.svg', 'playtech.svg', 'playson1.svg', 'playson.svg',
  'betsoft.svg', 'irondog.svg', 'casinotechnology.svg', 'oryxgaming1.svg', 'oryxgaming2.svg',
  'givme.svg', 'goldenhero.svg', 'redrake.svg', 'inspired.svg', 'leap.svg', 'netgaming.svg',
  'ggames.svg', 'pariplay.webp', 'global.svg', 'blueprint.svg', 'octo.svg', 'ruby.svg',
  'spribe.svg', 'tada.svg', '3oaks.svg'
];

const PROVIDER_NAMES: Record<string, string> = {
  '3oaks.svg': '3 Oaks Gaming',
  'tada.svg': 'TaDa Gaming',
  'spribe.svg': 'Spribe',
  'ruby.svg': 'RubyPlay',
  'octo.svg': 'Octoplay',
  'blueprint.svg': 'Blueprint Gaming',
  'global.svg': 'Games Global',
  'ela-s2b.svg': 'ELA Games',
  'pariplay.webp': 'Pariplay',
  'ggames.svg': 'G.Games',
  'netgaming.svg': 'NetGaming',
  'tomhorn.svg': 'Tom Horn Gaming',
  'pg.svg': 'PG Soft',
  'leap.svg': 'Leap Gaming',
  'inspired.svg': 'Inspired Entertainment',
  'spinomenal.svg': 'Spinomenal',
  'redrake.svg': 'Red Rake Gaming',
  'goldenhero.svg': 'Golden Hero',
  'givme.svg': 'Givme Games',
  'oryxgaming1.svg': 'ORYX Gaming',
  'oryxgaming2.svg': 'ORYX Gaming',
  'casinotechnology.svg': 'CT Interactive',
  'irondog.svg': 'Iron Dog Studio',
  '1x2.svg': '1X2gaming',
  'betsoft.svg': 'Betsoft Gaming',
  'playson.svg': 'Playson',
  'playson1.svg': 'Playson',
  'nolimitcity.svg': 'Nolimit City',
  'wazdan.svg': 'Wazdan',
  'skywind.svg': 'Skywind Group',
  'bf.svg': 'BF Games',
  'relaxgaming.svg': 'Relax Gaming',
  'playtech.svg': 'Playtech',
  'elk.svg': 'ELK Studios',
  'yggdrasil.svg': 'Yggdrasil Gaming',
  'quickspin.svg': 'Quickspin',
  'amatic.svg': 'Amatic Industries',
  'redtiger.svg': 'Red Tiger',
  'novomatic.svg': 'Novomatic',
  'netent.svg': 'NetEnt',
  'pragmaticplay.svg': 'Pragmatic Play',
  'playngo.svg': "Play'n GO",
  'evolutiongaming.svg': 'Evolution Gaming',
};

const ProviderCard = ({ fileName, isDuplicate = false }: { fileName: string; isDuplicate?: boolean }) => {
  const providerName = PROVIDER_NAMES[fileName] ?? fileName.replace(/\.(svg|webp|png|avif)$/i, '');
  return (
    <div
      aria-hidden={isDuplicate || undefined}
      className="providers-card relative flex items-center justify-center w-full h-[3.4rem] xs:h-[3.8rem] sm:h-[5.2rem] lg:h-[6.5rem] border border-[rgba(0,235,170,0.3)] rounded-[0.5rem] overflow-hidden bg-[#0a141a] transition-all duration-300 hover:border-[#00ebaa]/70 hover:shadow-[0_0_20px_rgba(0,235,170,0.25)] shrink-0 group cursor-pointer"
      style={{
        background: 'linear-gradient(121deg, rgba(0, 235, 170, 0.25) 10.25%, rgba(0, 235, 170, 0.05) 99.99%), #0a141a',
      }}
    >
      <img
        src="/assets/providers/prov-bg.webp?v=2"
        alt=""
        className="providers-card-bg absolute inset-0 w-full h-full object-cover z-0 opacity-80 group-hover:opacity-100 transition-opacity"
        loading="lazy"
      />
      <img
        src={`/assets/providers/${fileName}`}
        alt={isDuplicate ? '' : `${providerName} casino game provider`}
        className="providers-card-img relative z-10 max-w-[78%] max-h-[62%] object-contain filter invert mix-blend-luminosity opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300"
        loading="lazy"
      />
    </div>
  );
};

export default function ProvidersSection() {
  const elementsRef = useRef<(HTMLElement | null)[]>([]);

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
    return () => elements.forEach((el) => observer.unobserve(el));
  }, []);

  return (
    <section className="section bg-[#0b0b0f] text-white relative pt-6 pb-12 sm:pt-8 sm:pb-16 lg:pt-12 lg:pb-24 overflow-hidden">
      <style jsx global>{`
        @keyframes logoScrollUp {
          0% {
            transform: translateY(0);
          }
          100% {
            transform: translateY(-50%);
          }
        }

        @keyframes logoScrollDown {
          0% {
            transform: translateY(-50%);
          }
          100% {
            transform: translateY(0);
          }
        }

        .logo-scroll-up {
          animation: logoScrollUp 90s linear infinite;
          will-change: transform;
        }

        .logo-scroll-down {
          animation: logoScrollDown 90s linear infinite;
          will-change: transform;
        }

        @media (max-width: 478px) {
          .logo-scroll-up {
            animation: logoScrollUp 60s linear infinite;
          }
          .logo-scroll-down {
            animation: logoScrollDown 60s linear infinite;
          }
        }

        .logo-scroll-up:hover,
        .logo-scroll-down:hover {
          animation-play-state: paused;
        }

        .section-gradient-title {
          background: linear-gradient(147deg, rgba(255, 255, 255, 0.33) 10%, rgba(61, 75, 71, 0.33) 90%), #fff;
          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        @keyframes prov-from-bottom {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes prov-fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        [data-anim] { opacity: 0; }
        [data-anim="from-bottom"].visible { animation: prov-from-bottom 0.6s ease-out forwards; }
        [data-anim="fade-in"].visible { animation: prov-fade-in 0.6s ease-out forwards; }
        [data-anim-delay="1"].visible { animation-delay: 0.1s; }
        [data-anim-delay="2"].visible { animation-delay: 0.2s; }
      `}</style>

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(60% 65% at 72% 55%, rgba(43,255,191,0.16) 0%, rgba(13,11,16,0) 55%)'
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.08]"
        style={{
          backgroundImage: 'url(/assets/grid-bg.svg)',
          backgroundRepeat: 'repeat',
          backgroundPosition: '50% 50%',
          backgroundSize: '8rem 6.3rem',
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent, black 20%, black 80%, transparent)',
          maskImage:
            'linear-gradient(to bottom, transparent, black 20%, black 80%, transparent)'
        }}
      />

      <div className="section-padding w-full h-full relative z-10">
        <div className="container-new max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative">

          {/* Main Container: Stacked Flex on Mobile, 2-Column Grid on Desktop */}
          <div
            className="home_providers flex flex-col lg:grid lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-0 relative overflow-hidden items-center lg:items-stretch"
          >
            {/* Left Side on Desktop, Bottom on Mobile: 3-4 Vertical Columns Infinite Wall */}
            <div
              ref={(el) => { elementsRef.current[1] = el; }}
              data-anim="fade-in"
              data-anim-delay="1"
              className="home_providers-wr z-10 flex justify-between items-start w-full h-[19rem] xs:h-[22rem] sm:h-[30rem] lg:h-[38rem] relative overflow-hidden gap-[0.4rem] xs:gap-[0.63rem] order-2 lg:order-1"
              style={{
                WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, #000 4%, #000 96%, transparent 100%)',
                maskImage: 'linear-gradient(to bottom, transparent 0%, #000 4%, #000 96%, transparent 100%)',
              }}
            >
              {/* Top & Bottom Gradient Fades for Infinite Scroll Wall */}
              <div className="absolute inset-x-0 top-0 h-10 sm:h-16 bg-gradient-to-b from-[#0b0b0f] via-[#0b0b0f]/60 to-transparent z-20 pointer-events-none" />
              <div className="absolute inset-x-0 bottom-0 h-10 sm:h-16 bg-gradient-to-t from-[#0b0b0f] via-[#0b0b0f]/60 to-transparent z-20 pointer-events-none" />

              {/* Column 1 - Scroll Up */}
              <div className="home_providers-item flex-1 min-w-0 flex flex-col justify-start items-center gap-[0.4rem] xs:gap-[0.63rem]">
                <div className="providers-cl-wr logo-scroll-up w-full flex flex-col gap-[0.4rem] xs:gap-[0.63rem]">
                  {[...col1, ...col1].map((file, idx) => (
                    <ProviderCard key={`c1-${idx}`} fileName={file} isDuplicate={idx >= col1.length} />
                  ))}
                </div>
              </div>

              {/* Column 2 - Scroll Down */}
              <div className="home_providers-item flex-1 min-w-0 flex flex-col justify-start items-center gap-[0.4rem] xs:gap-[0.63rem]">
                <div className="providers-cl-wr logo-scroll-down w-full flex flex-col gap-[0.4rem] xs:gap-[0.63rem]">
                  {[...col2, ...col2].map((file, idx) => (
                    <ProviderCard key={`c2-${idx}`} fileName={file} isDuplicate={idx >= col2.length} />
                  ))}
                </div>
              </div>

              {/* Column 3 - Scroll Up (Visible on all screens including Mobile) */}
              <div className="home_providers-item flex-1 min-w-0 flex flex-col justify-start items-center gap-[0.4rem] xs:gap-[0.63rem]">
                <div className="providers-cl-wr logo-scroll-up w-full flex flex-col gap-[0.4rem] xs:gap-[0.63rem]">
                  {[...col3, ...col3].map((file, idx) => (
                    <ProviderCard key={`c3-${idx}`} fileName={file} isDuplicate={idx >= col3.length} />
                  ))}
                </div>
              </div>

              {/* Column 4 - Scroll Down (Visible on XL screens) */}
              <div className="home_providers-item hidden xl:flex flex-1 min-w-0 flex-col justify-start items-center gap-[0.4rem] xs:gap-[0.63rem]">
                <div className="providers-cl-wr logo-scroll-down w-full flex flex-col gap-[0.4rem] xs:gap-[0.63rem]">
                  {[...col4, ...col4].map((file, idx) => (
                    <ProviderCard key={`c4-${idx}`} fileName={file} isDuplicate={idx >= col4.length} />
                  ))}
                </div>
              </div>

            </div>

            {/* Right Side on Desktop, Top on Mobile: Text Content & CTA */}
            <div
              ref={(el) => { elementsRef.current[2] = el; }}
              data-anim="from-bottom"
              data-anim-delay="2"
              className="home_providers-content flex flex-col justify-center items-center lg:items-start py-6 px-2 sm:p-8 lg:p-14 min-h-auto lg:min-h-[40rem] relative overflow-hidden w-full order-1 lg:order-2"
            >

              {/* Background Graphic */}
              <img
                src="/assets/providers/providers-bg.webp"
                alt=""
                className="home_providers-bg-img absolute inset-0 z-0 h-full w-full object-cover opacity-30 pointer-events-none"
                style={{
                  WebkitMaskImage: 'radial-gradient(ellipse at center, #000 40%, transparent 100%)',
                  maskImage: 'radial-gradient(ellipse at center, #000 40%, transparent 100%)',
                }}
                loading="lazy"
              />

              {/* Content Wrap */}
              <div className="home_providers-top relative z-20 max-w-xl my-auto flex flex-col items-center lg:items-start gap-4 sm:gap-5 text-center lg:text-left">

                <h3 className="flex flex-wrap items-baseline justify-center lg:justify-start gap-x-2.5 sm:gap-x-3 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                  <span className="text-white">150+</span>
                  <span className="section-gradient-title">Game Providers</span>
                </h3>

                <p className="text-base md:text-lg text-[#a5a5a5] font-normal leading-relaxed">
                  Game content through one integration. Connect slots, live casino, crash and table games via technical API integration with your licensed provider or aggregator agreements.
                </p>

                {/* CTA Button (Desktop) */}
                <div className="hidden lg:block mt-4 sm:mt-6">
                  <Link
                    href="/casino-aggregator-api-solution"
                    className="btn-main"
                  >
                    <span>Explore Aggregator</span>
                  </Link>
                </div>

              </div>

            </div>

            {/* CTA Button (Mobile - below cards wall) */}
            <div className="lg:hidden order-3 flex justify-center w-full mt-2">
              <Link
                href="/casino-aggregator-api-solution"
                className="btn-main"
              >
                <span>Explore Aggregator</span>
              </Link>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

