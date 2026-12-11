'use client';

import React, { useMemo, useState } from 'react';
import {
  Check,
  ChevronRight,
  Clock,
  Cpu,
  Globe,
  Layers,
  Lock,
  Send,
  ShieldCheck,
} from 'lucide-react';

type ModelId =
  | 'white-label'
  | 'turnkey'
  | 'crypto'
  | 'sweepstakes'
  | 'sportsbook';

interface ModelOption {
  id: ModelId;
  label: string;
  desc: string;
  baseMin: number;
  baseMax: number;
  weeksMin: number;
  weeksMax: number;
}

const MODELS: ModelOption[] = [
  {
    id: 'white-label',
    label: 'White Label Casino',
    desc: 'Fastest go-live with pre-integrated games, payments & branding.',
    baseMin: 15000,
    baseMax: 30000,
    weeksMin: 2,
    weeksMax: 4,
  },
  {
    id: 'turnkey',
    label: 'Turnkey Casino Platform',
    desc: 'Full ownership, custom back-office, and your own gaming license.',
    baseMin: 30000,
    baseMax: 65000,
    weeksMin: 5,
    weeksMax: 9,
  },
  {
    id: 'crypto',
    label: 'Crypto / Web3 Casino',
    desc: 'Multi-chain wallets (BTC, ETH, USDT), instant settlements & provably fair.',
    baseMin: 20000,
    baseMax: 45000,
    weeksMin: 3,
    weeksMax: 6,
  },
  {
    id: 'sweepstakes',
    label: 'Sweepstakes Social Casino',
    desc: 'Dual-currency Gold & Sweeps Coin architecture with redemption flows.',
    baseMin: 22000,
    baseMax: 48000,
    weeksMin: 4,
    weeksMax: 7,
  },
  {
    id: 'sportsbook',
    label: 'Sportsbook Platform / API',
    desc: 'Real-time pre-match & live odds feeds, bet-slip engine & risk tools.',
    baseMin: 25000,
    baseMax: 55000,
    weeksMin: 4,
    weeksMax: 8,
  },
];

const MODULES = [
  {
    id: 'aggregator',
    label: 'Game Aggregator (150+ Studios)',
    costMin: 3000,
    costMax: 6000,
    weeks: 1,
  },
  {
    id: 'sportsbook-addon',
    label: 'Sportsbook Engine Add-On',
    costMin: 6000,
    costMax: 12000,
    weeks: 2,
  },
  {
    id: 'payments',
    label: 'Fiat + Crypto Payment Gateways',
    costMin: 2500,
    costMax: 5000,
    weeks: 1,
  },
  {
    id: 'custom-ui',
    label: 'Custom Frontend UI/UX Design',
    costMin: 4000,
    costMax: 9000,
    weeks: 2,
  },
  {
    id: 'kyc-fraud',
    label: 'KYC, AML & Anti-Fraud Suite',
    costMin: 2000,
    costMax: 4500,
    weeks: 1,
  },
];

const LICENSES = [
  {
    id: 'own',
    label: 'I already have / am arranging my own license',
    costMin: 0,
    costMax: 0,
  },
  {
    id: 'curacao-anjouan',
    label: 'Anjouan / Curacao Licensing Guidance',
    costMin: 5000,
    costMax: 12000,
  },
  {
    id: 'sweepstakes-legal',
    label: 'Sweepstakes Compliance Setup (US/CA)',
    costMin: 4000,
    costMax: 9000,
  },
  {
    id: 'tier1',
    label: 'Tier-1 Regulated Market Architecture (MGA / UKGC)',
    costMin: 10000,
    costMax: 22000,
  },
];

const TIMELINES = [
  { id: 'express', label: 'Express (2–4 Weeks)' },
  { id: 'standard', label: 'Standard (4–8 Weeks)' },
  { id: 'custom', label: 'Enterprise (8–12+ Weeks)' },
];

function formatUsd(val: number) {
  return `$${val.toLocaleString('en-US')}`;
}

export default function CostCalculatorClient() {
  const [selectedModel, setSelectedModel] = useState<ModelId>('turnkey');
  const [selectedModules, setSelectedModules] = useState<string[]>([
    'aggregator',
    'payments',
  ]);
  const [selectedLicense, setSelectedLicense] = useState<string>('curacao-anjouan');
  const [selectedTimeline, setSelectedTimeline] = useState<string>('standard');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [contact, setContact] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const estimate = useMemo(() => {
    const model = MODELS.find((m) => m.id === selectedModel) || MODELS[0];
    const license =
      LICENSES.find((l) => l.id === selectedLicense) || LICENSES[0];
    const mods = MODULES.filter((m) => selectedModules.includes(m.id));

    const minUsd =
      model.baseMin +
      license.costMin +
      mods.reduce((sum, m) => sum + m.costMin, 0);
    const maxUsd =
      model.baseMax +
      license.costMax +
      mods.reduce((sum, m) => sum + m.costMax, 0);

    const extraWeeks = Math.min(
      4,
      Math.ceil(mods.reduce((sum, m) => sum + m.weeks, 0) / 2)
    );
    const weeksMin = model.weeksMin + Math.max(0, extraWeeks - 1);
    const weeksMax = model.weeksMax + extraWeeks;

    return {
      modelLabel: model.label,
      licenseLabel: license.label,
      moduleLabels: mods.map((m) => m.label),
      minUsd,
      maxUsd,
      weeksMin,
      weeksMax,
    };
  }, [selectedModel, selectedModules, selectedLicense]);

  function toggleModule(id: string) {
    setSelectedModules((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg('');
    setSubmitting(true);

    const timelineLabel =
      TIMELINES.find((t) => t.id === selectedTimeline)?.label ||
      selectedTimeline;

    const requestSummary = [
      `[Cost Calculator Estimate]`,
      `Model: ${estimate.modelLabel}`,
      `Modules: ${estimate.moduleLabels.length ? estimate.moduleLabels.join(', ') : 'Core Only'}`,
      `Licensing: ${estimate.licenseLabel}`,
      `Target Timeline: ${timelineLabel}`,
      `Estimated Range: ${formatUsd(estimate.minUsd)} - ${formatUsd(estimate.maxUsd)} (${estimate.weeksMin}-${estimate.weeksMax} weeks)`,
      notes.trim() ? `Notes: ${notes.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          phone: contact,
          category: estimate.modelLabel,
          request: requestSummary,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setErrorMsg(data.error || 'Something went wrong. Please try again.');
      } else {
        setSubmitted(true);
      }
    } catch {
      setErrorMsg('Network error. Please try again or chat on Telegram.');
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
          background: linear-gradient(143deg, rgba(4, 16, 17, 0.88) 52.5%, rgba(11, 52, 46, 0.72) 93.02%);
          border: 1px solid rgba(0, 235, 170, 0.22);
          border-radius: 24px;
          padding: 26px;
        }
        .calc-inner-glass {
          -webkit-backdrop-filter: blur(44px);
          backdrop-filter: blur(44px);
          background: rgba(255, 255, 255, 0.08);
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
            iGaming Cost &amp; Timeline Estimator
          </p>
          <h1 className="calc-heading">
            Calculate Your Casino &amp; Sportsbook Launch Budget
          </h1>
          <p className="text-gray-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Select your platform model, integrations, and licensing scope to get an instant investment estimate and tailored architecture roadmap.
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
                      className={`text-left rounded-[20px] p-4 border transition-all duration-200 cursor-pointer ${
                        active
                          ? 'border-[#00ebaa] bg-[#00ebaa]/15'
                          : 'border-white/10 bg-white/[0.06] hover:border-[#00ebaa]/45'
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
                      className={`flex items-center justify-between gap-3 text-left rounded-[16px] px-4 py-3.5 border transition-all duration-200 cursor-pointer ${
                        checked
                          ? 'border-[#00ebaa] bg-[#00ebaa]/15'
                          : 'border-white/10 bg-white/[0.06] hover:border-[#00ebaa]/45'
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
                      className={`w-full flex items-center justify-between text-left rounded-[16px] px-4 py-3.5 border transition-all duration-200 cursor-pointer ${
                        active
                          ? 'border-[#00ebaa] bg-[#00ebaa]/15'
                          : 'border-white/10 bg-white/[0.06] hover:border-[#00ebaa]/45'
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
                      className={`text-center rounded-[16px] px-3 py-3 border text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                        active
                          ? 'border-[#00ebaa] bg-[#00ebaa]/15 text-[#00ebaa]'
                          : 'border-white/10 bg-white/[0.06] text-gray-200 hover:border-[#00ebaa]/45'
                      }`}
                    >
                      {t.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Live Estimate + Lead Capture */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="calc-glass-box">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-[#00ebaa]">
                  Live Project Estimate
                </span>
                <ShieldCheck className="w-5 h-5 text-[#00ebaa]" />
              </div>

              <div className="calc-inner-glass mb-5">
                <div className="text-xs text-gray-300 mb-1">
                  Estimated Budget Range
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold text-white">
                  {formatUsd(estimate.minUsd)} – {formatUsd(estimate.maxUsd)}
                </div>
                <div className="mt-2 flex items-center gap-2 text-xs text-[#00ebaa] font-semibold">
                  <Clock className="w-3.5 h-3.5" />
                  Estimated Go-Live: {estimate.weeksMin}–{estimate.weeksMax} Weeks
                </div>
              </div>

              <div className="space-y-2 text-xs text-gray-300 mb-6 border-b border-white/10 pb-5">
                <div className="flex justify-between gap-2">
                  <span className="text-gray-400">Model:</span>
                  <span className="font-semibold text-white text-right">
                    {estimate.modelLabel}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-gray-400">Add-ons:</span>
                  <span className="font-semibold text-white text-right">
                    {estimate.moduleLabels.length} selected
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-gray-400">Licensing:</span>
                  <span className="font-semibold text-white text-right">
                    {estimate.licenseLabel}
                  </span>
                </div>
              </div>

              {submitted ? (
                <div className="calc-inner-glass text-center space-y-3 border border-[#00ebaa]/40">
                  <div className="w-11 h-11 rounded-full bg-[#00ebaa] text-[#0b0b0f] flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6 stroke-[3]" />
                  </div>
                  <h3 className="text-lg font-bold text-white">
                    Breakdown &amp; Demo Request Sent!
                  </h3>
                  <p className="text-xs text-gray-300 leading-relaxed">
                    Our solutions architect has received your configuration and will reach out shortly with an itemized quote.
                  </p>
                  <a
                    href="https://t.me/kvaornux"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-main w-full text-sm"
                  >
                    <Send className="w-4 h-4 mr-2" />
                    Chat Faster on Telegram (@kvaornux)
                  </a>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3.5">
                  <div className="flex items-center gap-2 text-xs text-gray-200 mb-1">
                    <Lock className="w-3.5 h-3.5 text-[#00ebaa]" />
                    Get your itemized PDF breakdown &amp; live platform demo:
                  </div>

                  <input
                    type="text"
                    required
                    placeholder="Your Name *"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-xl bg-black/40 border border-white/15 px-4 py-2.5 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-[#00ebaa]"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Business Email *"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl bg-black/40 border border-white/15 px-4 py-2.5 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-[#00ebaa]"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Telegram @username or WhatsApp *"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    className="w-full rounded-xl bg-black/40 border border-white/15 px-4 py-2.5 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-[#00ebaa]"
                  />
                  <textarea
                    rows={2}
                    placeholder="Target countries or specific game providers (optional)"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full rounded-xl bg-black/40 border border-white/15 px-4 py-2.5 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-[#00ebaa]"
                  />

                  {errorMsg && (
                    <p className="text-xs text-red-400">{errorMsg}</p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-main w-full text-sm disabled:opacity-60"
                  >
                    {submitting ? 'Sending Estimate...' : 'Get Detailed Quote & Demo'}
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </button>

                  <a
                    href="https://t.me/kvaornux"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary w-full text-xs"
                  >
                    <Send className="w-3.5 h-3.5 mr-2" />
                    Prefer instant chat? DM @kvaornux on Telegram
                  </a>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
