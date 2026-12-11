'use client';

import React, { useMemo, useState } from 'react';
import {
  Check,
  ChevronRight,
  Clock,
  Cpu,
  DollarSign,
  Globe,
  Layers,
  ShieldCheck,
} from 'lucide-react';

type ModelId =
  | 'white-label'
  | 'turnkey'
  | 'crypto'
  | 'sweepstakes'
  | 'sportsbook'
  | 'bespoke';

interface ModelOption {
  id: ModelId;
  label: string;
  desc: string;
  weeksMin: number;
  weeksMax: number;
  budgetLevel: number;
}

const MODELS: ModelOption[] = [
  {
    id: 'white-label',
    label: 'White Label Casino',
    desc: 'Fastest & lowest-budget launch with pre-integrated games and payments.',
    weeksMin: 1,
    weeksMax: 2,
    budgetLevel: 0,
  },
  {
    id: 'crypto',
    label: 'Crypto / Web3 Casino',
    desc: 'Multi-chain wallets (BTC, ETH, USDT), instant settlements & provably fair.',
    weeksMin: 1,
    weeksMax: 3,
    budgetLevel: 1,
  },
  {
    id: 'sweepstakes',
    label: 'Sweepstakes Social Casino',
    desc: 'Dual-currency Gold & Sweeps Coin architecture with redemption flows.',
    weeksMin: 2,
    weeksMax: 4,
    budgetLevel: 2,
  },
  {
    id: 'sportsbook',
    label: 'Sportsbook Platform / API',
    desc: 'Real-time pre-match & live odds feeds, bet-slip engine & risk tools.',
    weeksMin: 2,
    weeksMax: 4,
    budgetLevel: 2,
  },
  {
    id: 'turnkey',
    label: 'Turnkey Casino Platform',
    desc: 'Full ownership, custom back-office, and your own gaming license.',
    weeksMin: 2,
    weeksMax: 4,
    budgetLevel: 3,
  },
  {
    id: 'bespoke',
    label: 'Bespoke / Custom Platform',
    desc: '100% custom-engineered architecture, source ownership & unique features.',
    weeksMin: 4,
    weeksMax: 6,
    budgetLevel: 5,
  },
];

const MODULES = [
  { id: 'aggregator', label: 'Game Aggregator (150+ Studios)', weeks: 1 },
  { id: 'sportsbook-addon', label: 'Sportsbook Engine Add-On', weeks: 2 },
  { id: 'payments', label: 'Fiat + Crypto Payment Gateways', weeks: 1 },
  { id: 'custom-ui', label: 'Custom Frontend UI/UX Design', weeks: 2 },
  { id: 'kyc-fraud', label: 'KYC, AML & Anti-Fraud Suite', weeks: 1 },
];

const LICENSES = [
  { id: 'own', label: 'I already have / am arranging my own license' },
  { id: 'curacao-anjouan', label: 'Anjouan / Curacao Licensing Guidance' },
  { id: 'sweepstakes-legal', label: 'Sweepstakes Compliance Setup (US/CA)' },
  { id: 'tier1', label: 'Tier-1 Regulated Market Architecture (MGA / UKGC)' },
];

const TIMELINES = [
  { id: 'express', label: 'Express (1–2 Weeks)' },
  { id: 'standard', label: 'Standard (2–4 Weeks)' },
  { id: 'custom', label: 'Enterprise (4–6 Weeks)' },
];

export default function CostCalculatorClient() {
  const [selectedModel, setSelectedModel] = useState<ModelId>('white-label');
  const [selectedModules, setSelectedModules] = useState<string[]>([
    'aggregator',
    'payments',
  ]);
  const [selectedLicense, setSelectedLicense] =
    useState<string>('curacao-anjouan');
  const [selectedTimeline, setSelectedTimeline] = useState<string>('express');

  const [contactInfo, setContactInfo] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const estimate = useMemo(() => {
    const model = MODELS.find((m) => m.id === selectedModel) || MODELS[0];
    const license =
      LICENSES.find((l) => l.id === selectedLicense) || LICENSES[0];
    const mods = MODULES.filter((m) => selectedModules.includes(m.id));
    const timeline =
      TIMELINES.find((t) => t.id === selectedTimeline)?.label ||
      selectedTimeline;

    const extraWeeks = mods.length >= 4 ? 2 : mods.length >= 3 ? 1 : 0;
    const weeksMin = model.weeksMin + (mods.length >= 4 ? 1 : 0);
    const weeksMax = model.weeksMax + extraWeeks;

    let budgetTier = 'Low';
    if (model.id === 'bespoke') {
      budgetTier = 'Very High';
    } else if (model.id === 'white-label') {
      budgetTier =
        mods.length >= 4 || selectedLicense === 'tier1' ? 'Low' : 'Very Low';
    } else {
      const score =
        model.budgetLevel +
        (mods.length >= 4 ? 2 : mods.length >= 2 ? 1 : 0) +
        (selectedLicense === 'tier1' ? 2 : selectedLicense === 'own' ? 0 : 1);

      budgetTier =
        score <= 1
          ? 'Very Low'
          : score <= 2
            ? 'Low'
            : score <= 4
              ? 'Moderate'
              : score <= 5
                ? 'Moderate – High'
                : score <= 6
                  ? 'High'
                  : 'Very High';
    }

    return {
      modelLabel: model.label,
      licenseLabel: license.label,
      moduleLabels: mods.map((m) => m.label),
      timelineLabel: timeline,
      weeksMin,
      weeksMax,
      budgetTier,
    };
  }, [selectedModel, selectedModules, selectedLicense, selectedTimeline]);

  function toggleModule(id: string) {
    setSelectedModules((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  async function handleQuickSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg('');
    setSubmitting(true);

    const requestSummary = [
      `[Launch Blueprint Quick Lead]`,
      `Model: ${estimate.modelLabel}`,
      `Estimated Cost Tier: ${estimate.budgetTier}`,
      `Estimated Go-Live: ${estimate.weeksMin}-${estimate.weeksMax} Weeks`,
      `Target Speed: ${estimate.timelineLabel}`,
      `Modules: ${estimate.moduleLabels.length ? estimate.moduleLabels.join(', ') : 'Core Platform Only'}`,
      `Licensing: ${estimate.licenseLabel}`,
    ].join('\n');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          quickLead: true,
          contactInfo,
          category: estimate.modelLabel,
          request: requestSummary,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setErrorMsg(data.error || 'Please enter a valid Email, Telegram, or WhatsApp.');
      } else {
        setSubmitted(true);
      }
    } catch {
      setErrorMsg('Network error. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#0b0b0f] text-white selection:bg-[#00ebaa] selection:text-black">
      <style>{`
        .calc-hero {
          position: relative;
          padding: clamp(118px, 10vw, 150px) 16px 54px;
          background: radial-gradient(71.13% 100% at 50% 0, rgba(0, 235, 170, 0.15) 0%, rgba(13, 11, 16, 0.2) 65.41%), #0b0b0f;
          text-align: center;
          overflow: hidden;
        }
        .calc-heading {
          font-size: clamp(32px, 4.5vw, 56px);
          font-weight: 800;
          line-height: 1.12;
          letter-spacing: -0.025em;
          color: #ffffff;
          margin-bottom: 16px;
        }
        .calc-panel {
          position: relative;
          width: 100%;
          padding: 56px 24px 92px;
          border-radius: 64px 64px 0 0;
          background: linear-gradient(180deg, rgba(14, 46, 41, 0.82) 0%, rgba(10, 34, 31, 0.72) 78%, rgba(9, 25, 24, 0.55) 92%, #0b0b0f 100%);
        }
        .calc-glass-box {
          -webkit-backdrop-filter: blur(44px);
          backdrop-filter: blur(44px);
          background: rgba(255, 255, 255, 0.06);
          border: none;
          border-radius: 24px;
          padding: 26px;
        }
        .calc-inner-glass {
          -webkit-backdrop-filter: blur(44px);
          backdrop-filter: blur(44px);
          background: rgba(255, 255, 255, 0.08);
          border: none;
          border-radius: 20px;
          padding: 20px;
        }
        @media (max-width: 768px) {
          .calc-panel {
            border-radius: 36px 36px 0 0;
            padding: 36px 16px 64px;
          }
          .calc-glass-box {
            padding: 18px;
          }
        }
      `}</style>

      {/* Hero matching SolutionsHubClient */}
      <section className="calc-hero">
        <div className="max-w-3xl mx-auto">
          <p className="text-xs sm:text-sm uppercase tracking-[0.2em] text-[#00ebaa] font-semibold mb-4">
            iGaming Project Scope &amp; Timeline Estimator
          </p>
          <h1 className="calc-heading">
            Plan Your Casino &amp; Sportsbook Launch
          </h1>
          <p className="text-gray-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Select your platform model, integrations, and licensing scope to get a tailored launch timeline and custom quotation from our engineering team.
          </p>
        </div>
      </section>

      {/* Curved Emerald Glass Panel matching site */}
      <section className="calc-panel">
        <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: 4 Steps */}
          <div className="lg:col-span-7 space-y-6">
            {/* Step 1 */}
            <div className="calc-glass-box">
              <div className="flex items-center gap-2.5 text-white font-bold text-lg mb-4">
                <Layers className="w-5 h-5 text-[#00ebaa]" />
                1. Choose Your Platform Model
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {MODELS.map((m) => {
                  const active = selectedModel === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setSelectedModel(m.id)}
                      className={`text-left rounded-[20px] p-4 transition-all duration-200 cursor-pointer ${
                        active
                          ? 'bg-[#00ebaa]/20 ring-1 ring-[#00ebaa]'
                          : 'bg-white/[0.08] hover:bg-white/[0.12]'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="font-bold text-white text-sm sm:text-base">
                          {m.label}
                        </span>
                        {active && <Check className="w-4 h-4 text-[#00ebaa]" />}
                      </div>
                      <p className="text-xs text-gray-300 leading-relaxed">
                        {m.desc}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2 */}
            <div className="calc-glass-box">
              <div className="flex items-center gap-2.5 text-white font-bold text-lg mb-4">
                <Cpu className="w-5 h-5 text-[#00ebaa]" />
                2. Select Integrations &amp; Add-Ons
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {MODULES.map((mod) => {
                  const checked = selectedModules.includes(mod.id);
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => toggleModule(mod.id)}
                      className={`flex items-center justify-between gap-3 text-left rounded-[16px] px-4 py-3.5 transition-all duration-200 cursor-pointer ${
                        checked
                          ? 'bg-[#00ebaa]/20 ring-1 ring-[#00ebaa]'
                          : 'bg-white/[0.08] hover:bg-white/[0.12]'
                      }`}
                    >
                      <span className="text-xs sm:text-sm font-medium text-white">
                        {mod.label}
                      </span>
                      <span
                        className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 border ${
                          checked
                            ? 'bg-[#00ebaa] border-[#00ebaa] text-[#0b0b0f]'
                            : 'border-white/30'
                        }`}
                      >
                        {checked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3 */}
            <div className="calc-glass-box">
              <div className="flex items-center gap-2.5 text-white font-bold text-lg mb-4">
                <Globe className="w-5 h-5 text-[#00ebaa]" />
                3. Licensing &amp; Target Market
              </div>
              <div className="space-y-2.5">
                {LICENSES.map((lic) => {
                  const active = selectedLicense === lic.id;
                  return (
                    <button
                      key={lic.id}
                      type="button"
                      onClick={() => setSelectedLicense(lic.id)}
                      className={`w-full flex items-center justify-between text-left rounded-[16px] px-4 py-3.5 transition-all duration-200 cursor-pointer ${
                        active
                          ? 'bg-[#00ebaa]/20 ring-1 ring-[#00ebaa]'
                          : 'bg-white/[0.08] hover:bg-white/[0.12]'
                      }`}
                    >
                      <span className="text-xs sm:text-sm text-white font-medium">
                        {lic.label}
                      </span>
                      {active && <Check className="w-4 h-4 text-[#00ebaa] shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 4 */}
            <div className="calc-glass-box">
              <div className="flex items-center gap-2.5 text-white font-bold text-lg mb-4">
                <Clock className="w-5 h-5 text-[#00ebaa]" />
                4. Preferred Launch Timeline
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {TIMELINES.map((t) => {
                  const active = selectedTimeline === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setSelectedTimeline(t.id)}
                      className={`text-center rounded-[16px] px-3 py-3 text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                        active
                          ? 'bg-[#00ebaa]/20 text-[#00ebaa] ring-1 ring-[#00ebaa]'
                          : 'bg-white/[0.08] text-gray-200 hover:bg-white/[0.12]'
                      }`}
                    >
                      {t.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Launch Blueprint + 1-Field Instant Lead Capture */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="calc-glass-box space-y-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#00ebaa]">
                  Your Launch Blueprint
                </span>
                <ShieldCheck className="w-5 h-5 text-[#00ebaa]" />
              </div>

              <div className="calc-inner-glass">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs text-gray-300 mb-1">
                      <Clock className="w-3.5 h-3.5 text-[#00ebaa]" />
                      Go-Live Timeline
                    </div>
                    <div className="text-xl sm:text-2xl font-extrabold text-white">
                      {estimate.weeksMin}–{estimate.weeksMax} Weeks
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5 text-xs text-gray-300 mb-1">
                      <DollarSign className="w-3.5 h-3.5 text-[#00ebaa]" />
                      Estimated Cost
                    </div>
                    <div className="text-xl sm:text-2xl font-extrabold text-[#00ebaa]">
                      {estimate.budgetTier}
                    </div>
                  </div>
                </div>
                <div className="mt-3 pt-3 border-t border-white/10 flex items-center gap-2 text-xs text-gray-300">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#00ebaa]" />
                  Flexible pricing tailored to your exact scope
                </div>
              </div>

              <div className="space-y-2.5 text-xs sm:text-sm text-gray-300 border-b border-white/10 pb-5">
                <div className="flex justify-between gap-3">
                  <span className="text-gray-400">Model:</span>
                  <span className="font-semibold text-white text-right">
                    {estimate.modelLabel}
                  </span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-gray-400">Integrations:</span>
                  <span className="font-semibold text-white text-right">
                    {estimate.moduleLabels.length
                      ? estimate.moduleLabels.join(', ')
                      : 'Core Platform Only'}
                  </span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-gray-400">Licensing:</span>
                  <span className="font-semibold text-white text-right">
                    {estimate.licenseLabel}
                  </span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-gray-400">Target Speed:</span>
                  <span className="font-semibold text-white text-right">
                    {estimate.timelineLabel}
                  </span>
                </div>
              </div>

              {submitted ? (
                <div className="calc-inner-glass text-center space-y-2.5">
                  <div className="w-10 h-10 rounded-full bg-[#00ebaa] text-[#0b0b0f] flex items-center justify-center mx-auto">
                    <Check className="w-5 h-5 stroke-[3]" />
                  </div>
                  <h3 className="text-base font-bold text-white">
                    Quote Request Received!
                  </h3>
                  <p className="text-xs text-gray-300 leading-relaxed">
                    Our team has received your selected blueprint and will message you shortly with exact pricing &amp; live demo access.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleQuickSubmit} className="space-y-3">
                  <label className="block text-xs text-gray-200 font-medium">
                    Where should we send your custom quote &amp; demo?
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Email, Telegram @username, or WhatsApp *"
                    value={contactInfo}
                    onChange={(e) => setContactInfo(e.target.value)}
                    className="w-full rounded-xl bg-white/[0.08] px-4 py-3 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#00ebaa]"
                  />
                  {errorMsg && (
                    <p className="text-xs text-red-400">{errorMsg}</p>
                  )}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-main w-full text-sm disabled:opacity-60"
                  >
                    {submitting ? 'Sending...' : 'Get Instant Quote & Demo'}
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
