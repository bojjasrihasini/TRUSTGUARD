import React, { useState } from 'react';
import { 
  GitFork, 
  ArrowDown, 
  ShieldCheck, 
  ShieldAlert, 
  Play, 
  Clock, 
  CheckCircle2, 
  TrendingDown, 
  Sparkles,
  Info
} from 'lucide-react';
import { useRisk } from '../context/RiskContext';

export const AttackSimulatorView: React.FC = () => {
  const { mitigationApplied, applyMitigation, resetDemo, setActiveTab } = useRisk();

  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [activeStep, setActiveStep] = useState<number>(5);

  const steps = [
    {
      id: 1,
      title: 'Fake Profile',
      desc: 'Impersonator account @ABC_Bank_Support created on X/Twitter',
      riskUnmitigated: 72,
      riskMitigated: 28,
    },
    {
      id: 2,
      title: 'Phishing URL',
      desc: 'Victim routed to deceptive portal abcbank-support-login.com',
      riskUnmitigated: 79,
      riskMitigated: 28,
    },
    {
      id: 3,
      title: 'Victim Interaction',
      desc: 'Customer misled into inputting debit card & internet banking PIN',
      riskUnmitigated: 87,
      riskMitigated: 28,
    },
    {
      id: 4,
      title: 'Credential Theft',
      desc: 'Net-banking login tokens and passwords exfiltrated over WebSocket',
      riskUnmitigated: 91,
      riskMitigated: 28,
    },
    {
      id: 5,
      title: 'Account Takeover',
      desc: 'Rogue APK intercepts incoming SMS OTPs bypassing MFA',
      riskUnmitigated: 94,
      riskMitigated: 28,
    },
    {
      id: 6,
      title: 'Potential Financial Fraud',
      desc: 'Unauthorized funds transfer to mule UPI account abcbankkyc@ybl',
      riskUnmitigated: 94,
      riskMitigated: 28,
    },
  ];

  const handleRunSimulation = async () => {
    setIsRunning(true);
    for (let i = 0; i < steps.length; i++) {
      setActiveStep(i);
      await new Promise(r => setTimeout(r, 400));
    }
    setIsRunning(false);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      
      {/* Header (Section 22) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200/80 dark:border-slate-800">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Attack Path Simulator
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Simulate step-by-step lateral threat progression and predict organizational exposure.
          </p>
        </div>

        {/* Modelled Scenario Label */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 text-xs font-bold">
          <Info className="w-3.5 h-3.5" />
          <span>Modelled Scenario</span>
        </div>
      </div>

      {/* Two Large Comparison Cards (Section 22) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Card 1: WITHOUT MITIGATION */}
        <div className="p-6 rounded-2xl bg-white dark:bg-[#0B1736] border border-red-200 dark:border-red-900/60 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-wider text-red-600 dark:text-red-400 font-mono">
              WITHOUT MITIGATION
            </span>
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-300">
              UNPROTECTED
            </span>
          </div>

          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-extrabold font-mono text-red-600 dark:text-red-400">
              94
            </span>
            <span className="text-base text-slate-500">/ 100</span>
          </div>

          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Passive inaction leads to rapid credential harvesting, SMS OTP bypass, and an estimated digital exposure of <strong>₹12.4 Lakhs</strong>.
          </p>
        </div>

        {/* Card 2: WITH MITIGATION */}
        <div className="p-6 rounded-2xl bg-white dark:bg-[#0B1736] border border-emerald-200 dark:border-emerald-900/60 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 font-mono">
              WITH MITIGATION
            </span>
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
              PROTECTED
            </span>
          </div>

          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-extrabold font-mono text-emerald-600 dark:text-emerald-400">
              28
            </span>
            <span className="text-base text-slate-500">/ 100</span>
          </div>

          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Immediate abuse takedown + DNS firewall sinkhole reduces attack surface by <strong>66 points</strong>, containing financial risk to ₹2.1 Lakhs.
          </p>
        </div>

      </div>

      {/* Simulator Control Cockpit */}
      <div className="p-6 rounded-2xl bg-white dark:bg-[#0B1736] border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            Attack Simulation Engine
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Run real-time predictive model across the full 6-stage compromise path.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleRunSimulation}
            disabled={isRunning}
            className="btn-hover px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-xs font-bold tracking-wider uppercase shadow-xs flex items-center gap-2 cursor-pointer transition-all"
          >
            <Play className={`w-3.5 h-3.5 fill-white ${isRunning ? 'animate-spin' : ''}`} />
            <span>{isRunning ? 'SIMULATING...' : 'RUN SIMULATION'}</span>
          </button>

          {!mitigationApplied ? (
            <button
              onClick={() => applyMitigation()}
              className="btn-hover px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs cursor-pointer"
            >
              Apply Mitigation
            </button>
          ) : (
            <button
              onClick={resetDemo}
              className="px-3 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold cursor-pointer"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Step-by-Step Visual Flow with Animated Arrows (Section 22) */}
      <div className="space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          CHRONOLOGICAL ATTACK CHAIN TRAJECTORY
        </h3>

        <div className="space-y-3">
          {steps.map((st, idx) => {
            const isReached = activeStep >= idx;
            const isLast = idx === steps.length - 1;

            return (
              <React.Fragment key={st.id}>
                {/* Step Card */}
                <div 
                  className={`p-4 rounded-2xl border transition-all duration-300 ${
                    isReached
                      ? mitigationApplied
                        ? 'bg-emerald-50/60 dark:bg-emerald-950/20 border-emerald-300 dark:border-emerald-800 shadow-xs'
                        : 'bg-red-50/60 dark:bg-red-950/20 border-red-300 dark:border-red-800 shadow-xs'
                      : 'bg-white dark:bg-[#0B1736] border-slate-200 dark:border-slate-800 opacity-60'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-mono font-bold text-xs ${
                        mitigationApplied
                          ? 'bg-emerald-600 text-white'
                          : 'bg-red-600 text-white'
                      }`}>
                        0{st.id}
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                          {st.title}
                        </h4>
                        <p className="text-[11px] text-slate-600 dark:text-slate-400">
                          {st.desc}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-6 text-xs font-mono shrink-0">
                      <div>
                        <span className="text-[10px] text-slate-400 block">Scenario Risk</span>
                        <strong className={mitigationApplied ? 'text-emerald-600 font-bold' : 'text-red-600 font-bold'}>
                          {mitigationApplied ? `${st.riskMitigated}/100` : `${st.riskUnmitigated}/100`}
                        </strong>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Animated Arrow Connector */}
                {!isLast && (
                  <div className="flex justify-center py-0.5">
                    <ArrowDown className={`w-4 h-4 transition-colors ${
                      isReached ? 'text-blue-600 dark:text-blue-400 animate-bounce' : 'text-slate-300 dark:text-slate-700'
                    }`} />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

    </div>
  );
};
