'use client';

import React, { useRef, useEffect } from 'react';
import Link from 'next/link';

const col1 = [
  'applepay.svg',
  'mobilepay.svg',
  'klarna2.svg',
  'paysafecard.svg',
  'klarna.svg',
  'boleto.svg',
  'zimpler.svg',
  'mastercard.svg',
  'visa.svg',
  'inpay-bank.svg',
  'switch.webp',
  'volttechnologies1.webp',
  'sofort.svg',
  'trustly.svg',
  'skrill.svg',
  'siru1.svg',
  'neteller1.svg',
  'neosurf.svg',
  'interaconline.svg',
  'ezeewallet1.webp',
  'ecopayz.svg'
];

const col2 = [
  'ecopayz.svg',
  'ezeewallet1.webp',
  'interaconline.svg',
  'neosurf.svg',
  'neteller1.svg',
  'siru1.svg',
  'skrill.svg',
  'trustly.svg',
  'sofort.svg',
  'volttechnologies1.webp',
  'switch.webp',
  'inpay-bank.svg',
  'visa.svg',
  'mastercard.svg',
  'zimpler.svg',
  'boleto.svg',
  'klarna.svg',
  'paysafecard.svg',
  'klarna2.svg',
  'mobilepay.svg',
  'applepay.svg'
];

const col3 = [
  'zimpler.svg',
  'volttechnologies1.webp',
  'visa.svg',
  'trustly.svg',
  'switch.webp',
  'sofort.svg',
  'skrill.svg',
  'siru1.svg',
  'paysafecard.svg',
  'neteller1.svg',
  'neosurf.svg',
  'mobilepay.svg',
  'mastercard.svg',
  'klarna.svg',
  'interaconline.svg',
  'inpay-bank.svg',
  'ezeewallet1.webp',
  'ecopayz.svg',
  'boleto.svg',
  'klarna2.svg',
  'applepay.svg'
];

const col4 = [
  'mastercard.svg',
  'visa.svg',
  'applepay.svg',
  'skrill.svg',
  'neteller1.svg',
  'trustly.svg',
  'paysafecard.svg',
  'sofort.svg',
  'klarna.svg',
  'interaconline.svg',
  'boleto.svg',
  'zimpler.svg',
  'switch.webp',
  'volttechnologies1.webp',
  'siru1.svg',
  'neosurf.svg',
  'inpay-bank.svg',
  'ezeewallet1.webp',
  'ecopayz.svg',
  'mobilepay.svg',
  'klarna2.svg'
];

const PAYMENT_NAMES: Record<string, string> = {
  'applepay.svg': 'Apple Pay',
  'mobilepay.svg': 'MobilePay',
  'klarna.svg': 'Klarna',
  'klarna2.svg': 'Klarna',
  'paysafecard.svg': 'Paysafecard',
  'boleto.svg': 'Boleto',
  'zimpler.svg': 'Zimpler',
  'mastercard.svg': 'Mastercard',
  'visa.svg': 'Visa',
  'inpay-bank.svg': 'Inpay',
  'switch.webp': 'Switch',
  'volttechnologies1.webp': 'Volt',
  'sofort.svg': 'Sofort',
  'trustly.svg': 'Trustly',
  'skrill.svg': 'Skrill',
  'siru1.svg': 'Siru Mobile',
  'neteller1.svg': 'Neteller',
  'neosurf.svg': 'Neosurf',
  'interaconline.svg': 'Interac Online',
  'ezeewallet1.webp': 'eZeeWallet',
  'ecopayz.svg': 'ecoPayz',
};

const PaymentCard = ({ fileName, isDuplicate = false }: { fileName: string; isDuplicate?: boolean }) => {
  const paymentName = PAYMENT_NAMES[fileName] ?? fileName.replace(/\.(svg|webp|png|avif)$/i, '');
  return (
    <div
      aria-hidden={isDuplicate || undefined}
      className="providers-card relative flex items-center justify-center w-full h-[3.4rem] xs:h-[3.8rem] sm:h-[5.2rem] lg:h-[6.5rem] border border-[rgba(0,235,170,0.3)] rounded-[0.5rem] overflow-hidden bg-[#0a141a] transition-all duration-300 hover:border-[#00ebaa]/70 hover:shadow-[0_0_20px_rgba(0,235,170,0.25)] shrink-0 group cursor-pointer"
      style={{
        background: 'linear-gradient(121deg, rgba(0, 235, 170, 0.25) 10.25%, rgba(0, 235, 170, 0.05) 99.99%), #0a141a',
      }}
    >
      <img
        src="/assets/payments/prov-bg.avif?v=2"
        alt=""
        className="providers-card-bg absolute inset-0 w-full h-full object-cover z-0 opacity-80 group-hover:opacity-100 transition-opacity"
        loading="lazy"
      />
      <img
        src={`/assets/payments/${fileName}`}
        alt={isDuplicate ? '' : `${paymentName} iGaming payment gateway`}
        className="providers-card-img relative z-10 max-w-[78%] max-h-[62%] object-contain filter brightness-0 invert opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300"
        loading="lazy"
      />
    </div>
  );
};

export default function PaymentGatewaysSection() {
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

  const handleScrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    const section = document.getElementById('contact-form-section');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.href = '/#contact-form-section';
    }
  };

  return (
    <section className="section bg-[#0b0b0f] text-white relative py-12 sm:py-16 lg:py-24 overflow-hidden">
      <style jsx global>{`
        @keyframes paymentScrollUp {
          0% {
            transform: translateY(0);
          }
          100% {
            transform: translateY(-50%);
          }
        }

        @keyframes paymentScrollDown {
          0% {
            transform: translateY(-50%);
          }
          100% {
            transform: translateY(0);
          }
        }

        .payment-scroll-up {
          animation: paymentScrollUp 90s linear infinite;
          will-change: transform;
        }

        .payment-scroll-down {
          animation: paymentScrollDown 90s linear infinite;
          will-change: transform;
        }

        @media (max-width: 478px) {
          .payment-scroll-up {
            animation: paymentScrollUp 60s linear infinite;
          }
          .payment-scroll-down {
            animation: paymentScrollDown 60s linear infinite;
          }
        }

        .payment-scroll-up:hover,
        .payment-scroll-down:hover {
          animation-play-state: paused;
        }

        @keyframes pay-from-bottom {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pay-fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        [data-anim] { opacity: 0; }
        [data-anim="from-bottom"].visible { animation: pay-from-bottom 0.6s ease-out forwards; }
        [data-anim="fade-in"].visible { animation: pay-fade-in 0.6s ease-out forwards; }
        [data-anim-delay="1"].visible { animation-delay: 0.1s; }
        [data-anim-delay="2"].visible { animation-delay: 0.2s; }
      `}</style>

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(60% 65% at 28% 55%, rgba(43,255,191,0.16) 0%, rgba(13,11,16,0) 55%)'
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
          <div className="home_providers flex flex-col lg:grid lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-0 relative overflow-hidden items-center lg:items-stretch">

            {/* Left Side on Desktop, Top on Mobile: Content & CTA */}
            <div
              ref={(el) => { elementsRef.current[1] = el; }}
              data-anim="from-bottom"
              data-anim-delay="1"
              className="home_providers-content flex flex-col justify-center items-center lg:items-start py-6 px-2 sm:p-8 lg:p-14 min-h-auto lg:min-h-[40rem] relative overflow-hidden w-full order-1 lg:order-1"
            >

              {/* Background Graphic */}
              <img
                src="/assets/payments/providers-bg.avif"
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

                <h3 className="section-gradient-title text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                  50+ Global &amp; Local Payment Providers
                </h3>

                <p className="text-base md:text-lg text-[#a5a5a5] font-normal leading-relaxed">
                  Connect cards, e-wallets, bank transfers and regional payment methods via technical API integration with your licensed payment providers, synced to your back office.
                </p>

                {/* CTA Button (Desktop) */}
                <div className="hidden lg:block mt-4 sm:mt-6">
                  <Link
                    href="#contact-form-section"
                    onClick={handleScrollToContact}
                    className="btn-main"
                  >
                    <span>Discuss Payment Integration</span>
                  </Link>
                </div>

              </div>

            </div>

            {/* Right Side on Desktop, Bottom on Mobile: 3-4 Vertical Columns Infinite Wall */}
            <div
              ref={(el) => { elementsRef.current[2] = el; }}
              data-anim="fade-in"
              data-anim-delay="2"
              className="home_providers-wr z-10 flex justify-between items-start w-full h-[19rem] xs:h-[22rem] sm:h-[30rem] lg:h-[38rem] relative overflow-hidden gap-[0.4rem] xs:gap-[0.63rem] order-2 lg:order-2"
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
                <div className="providers-cl-wr payment-scroll-up w-full flex flex-col gap-[0.4rem] xs:gap-[0.63rem]">
                  {[...col1, ...col1].map((file, idx) => (
                    <PaymentCard key={`p1-${idx}`} fileName={file} isDuplicate={idx >= col1.length} />
                  ))}
                </div>
              </div>

              {/* Column 2 - Scroll Down */}
              <div className="home_providers-item flex-1 min-w-0 flex flex-col justify-start items-center gap-[0.4rem] xs:gap-[0.63rem]">
                <div className="providers-cl-wr payment-scroll-down w-full flex flex-col gap-[0.4rem] xs:gap-[0.63rem]">
                  {[...col2, ...col2].map((file, idx) => (
                    <PaymentCard key={`p2-${idx}`} fileName={file} isDuplicate={idx >= col2.length} />
                  ))}
                </div>
              </div>

              {/* Column 3 - Scroll Up (Visible on all screens) */}
              <div className="home_providers-item flex-1 min-w-0 flex flex-col justify-start items-center gap-[0.4rem] xs:gap-[0.63rem]">
                <div className="providers-cl-wr payment-scroll-up w-full flex flex-col gap-[0.4rem] xs:gap-[0.63rem]">
                  {[...col3, ...col3].map((file, idx) => (
                    <PaymentCard key={`p3-${idx}`} fileName={file} isDuplicate={idx >= col3.length} />
                  ))}
                </div>
              </div>

              {/* Column 4 - Scroll Down (Visible on XL screens) */}
              <div className="home_providers-item hidden xl:flex flex-1 min-w-0 flex-col justify-start items-center gap-[0.4rem] xs:gap-[0.63rem]">
                <div className="providers-cl-wr payment-scroll-down w-full flex flex-col gap-[0.4rem] xs:gap-[0.63rem]">
                  {[...col4, ...col4].map((file, idx) => (
                    <PaymentCard key={`p4-${idx}`} fileName={file} isDuplicate={idx >= col4.length} />
                  ))}
                </div>
              </div>

            </div>

            {/* CTA Button (Mobile - below cards wall) */}
            <div className="lg:hidden order-3 flex justify-center w-full mt-2">
              <Link
                href="#contact-form-section"
                onClick={handleScrollToContact}
                className="btn-main"
              >
                <span>Discuss Payment Integration</span>
              </Link>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
