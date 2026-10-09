import React from 'react';
import { 
  Play, 
  X, 
  ChevronLeft, 
  ChevronRight, 
  CheckCircle2, 
  Sparkles, 
  ShieldAlert, 
  Radar, 
  Network, 
  GitFork, 
  TrendingDown, 
  Layers
} from 'lucide-react';
import { useRisk, NavigationTab } from '../context/RiskContext';

export const PresentationModeModal: React.FC = () => {
  const { 
    isPresentationMode, 
    setPresentationMode, 
    presentationStep, 
    setPresentationStep, 
    setActiveTab, 
    applyMitigation, 
    mitigationApplied 
  } = useRisk();

  if (!isPresentationMode) return null;

  const presentationSteps: {
    step: number;
    title: string;
    targetTab: NavigationTab;
    duration: string;
    talkingPoints: string[];
    actionLabel?: string;
    onAction?: () => void;
  }[] = [
    {
      step: 1,
      title: 'Digital Risk Overview & Executive Posture',
      targetTab: 'dashboard',
      duration: '30s',
      talkingPoints: [
        'Welcome judges. TRUSTGRAPH 360 is an enterprise Digital Risk Protection platform built on one core principle: "Detect. Connect. Assess. Predict. Mitigate."',
        'We monitor 127 external digital assets for ABC Bank, tracking critical brand impersonators and potential financial exposure of ₹12.4 Lakhs.'
      ]
    },
    {
      step: 2,
      title: 'AI Threat Scanner: Ingestion & Multi-Vector Detection',
      targetTab: 'scanner',
      duration: '40s',
      talkingPoints: [
        'Rather than generic keywords, our engine ingests profiles, domains, APK binaries, and scam text messages.',
        'Here we detect @ABC_Bank_Support, an impersonation handle launched 48 hours ago replying to distressed customers.'
      ]
    },
    {
      step: 3,
      title: 'Explainable AI Risk Score (94 / 100 CRITICAL)',
      targetTab: 'scanner',
      duration: '30s',
      talkingPoints: [
        'We do not simply produce a black-box score. We quantify exact contributing weights (+25 brand mimicry, +20 phishing redirect, +18 logo perceptual hash).',
        'This gives legal and SOC teams clear, defensible evidence of malicious intent.'
      ]
    },
    {
      step: 4,
      title: 'Why It Was Flagged: Brand Identity Comparison',
      targetTab: 'scanner',
      duration: '30s',
      talkingPoints: [
        'We compare the attacker profile directly against ABC Bank\'s registered identity.',
        'Notice 96% username similarity, 91% logo pHash match, and 93% cloned net-banking login DOM structure.'
      ]
    },
    {
      step: 5,
      title: 'Digital Risk Graph: Discovering the Fraud Syndicate',
      targetTab: 'graph',
      duration: '45s',
      talkingPoints: [
        'This is our core differentiator: Threats do not operate in silos.',
        'TrustGraph 360 mapped 21 connected entities inside the "FinShadow Syndicate": the Twitter lure, offshore phishing domain, rogue APK, and mule UPI accounts.'
      ]
    },
    {
      step: 6,
      title: 'Attack Path Simulator: Predicting Lateral Compromise',
      targetTab: 'simulator',
      duration: '40s',
      talkingPoints: [
        'We predict the attack trajectory: Profile → Phishing URL → Credential Theft → SMS-Stealer APK → Account Takeover.',
        'Without mitigation, risk escalates from 72 to 94 across 72 hours, resulting in customer wire fraud.'
      ]
    },
    {
      step: 7,
      title: 'AI Mitigation Plan: 4-Tier Defensive Countermeasures',
      targetTab: 'simulator',
      duration: '30s',
      talkingPoints: [
        'The platform automatically constructs a 4-tier mitigation playbook: immediate API takedown, DNS firewall blacklisting, customer push advisories, and registrar dispute.'
      ]
    },
    {
      step: 8,
      title: 'Execution: Applying Defensive Mitigation',
      targetTab: 'simulator',
      duration: '20s',
      talkingPoints: [
        'Let\'s execute the mitigation playbook in one click. Watch the real-time telemetry update across the graph and risk engine.'
      ],
      actionLabel: 'Apply Defensive Mitigation Now',
      onAction: () => applyMitigation()
    },
    {
      step: 9,
      title: 'Proving ROI: Before vs After Risk (94 → 28 / LOW)',
      targetTab: 'management',
      duration: '35s',
      talkingPoints: [
        'Proof of protection: Risk score dropped from 94 to 28 (-66 points).',
        'Potential financial exposure was contained from ₹12.4 Lakhs to ₹2.1 Lakhs, preserving ₹10.3 Lakhs in customer assets.',
        'TrustGraph 360 doesn\'t just detect threats—it manages the complete risk lifecycle.'
      ]
    }
  ];

  const currentStep = presentationSteps[presentationStep - 1] || presentationSteps[0];

  const handleNext = () => {
    if (presentationStep < presentationSteps.length) {
      const next = presentationStep + 1;
      setPresentationStep(next);
      setActiveTab(presentationSteps[next - 1].targetTab);
    }
  };

  const handlePrev = () => {
    if (presentationStep > 1) {
      const prev = presentationStep - 1;
      setPresentationStep(prev);
      setActiveTab(presentationSteps[prev - 1].targetTab);
    }
  };

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 p-4 sm:p-6 bg-slate-900/90 backdrop-blur-md border-t border-slate-700 text-white shadow-2xl animate-in slide-in-from-bottom-5 duration-300">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        
        {/* Left: Step Info & Talking Points */}
        <div className="space-y-2 flex-1">
          <div className="flex items-center gap-3">
            <span className="px-2.5 py-0.5 rounded-full bg-blue-600 text-white text-[10px] font-mono font-bold tracking-wider">
              PITCH STEP {currentStep.step} OF {presentationSteps.length}
            </span>
            <span className="text-xs text-slate-400 font-mono">
              Target Time: {currentStep.duration}
            </span>
            <span className="text-xs text-blue-400 font-semibold">
              Module: {currentStep.targetTab.toUpperCase()}
            </span>
          </div>

          <h3 className="text-base font-extrabold text-white">
            {currentStep.title}
          </h3>

          <div className="space-y-1 text-xs text-slate-300 leading-relaxed bg-slate-950/60 p-3 rounded-xl border border-slate-800">
            <strong className="text-blue-400 block mb-0.5 font-mono text-[10px] uppercase">
              Speaker Talking Points:
            </strong>
            {currentStep.talkingPoints.map((pt, i) => (
              <p key={i} className="flex items-start gap-1.5">
                <span className="text-blue-400 font-bold">›</span>
                <span>{pt}</span>
              </p>
            ))}
          </div>
        </div>

        {/* Right: Pitch Actions & Navigation */}
        <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full md:w-auto">
          {currentStep.actionLabel && !mitigationApplied && (
            <button
              onClick={currentStep.onAction}
              className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md cursor-pointer transition-all"
            >
              {currentStep.actionLabel}
            </button>
          )}

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={handlePrev}
              disabled={presentationStep === 1}
              className="flex-1 sm:flex-none p-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-200 text-xs font-semibold cursor-pointer transition-colors flex items-center justify-center gap-1"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Back</span>
            </button>

            <button
              onClick={handleNext}
              disabled={presentationStep === presentationSteps.length}
              className="flex-1 sm:flex-none px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white text-xs font-bold cursor-pointer transition-colors flex items-center justify-center gap-1 shadow-xs"
            >
              <span>Next Step</span>
              <ChevronRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => setPresentationMode(false)}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white cursor-pointer transition-colors"
              title="Exit Presentation Mode"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
