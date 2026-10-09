import React from 'react';
import { 
  ShieldCheck, 
  TrendingDown, 
  CheckCircle2, 
  Clock, 
  ArrowRight, 
  Sparkles, 
  Check
} from 'lucide-react';
import { useRisk } from '../context/RiskContext';

export const MitigationCenterView: React.FC = () => {
  const { selectedThreat, mitigationApplied, applyMitigation, resetDemo } = useRisk();

  const recommendations = [
    {
      id: '01',
      title: 'Verify identity & platform attribution',
      priority: 'Immediate',
      channel: 'Social Threat Desk',
      action: 'Confirm official brand ownership credentials and compile forensic timestamp bundle.'
    },
    {
      id: '02',
      title: 'Flag impersonating profile for deletion',
      priority: 'Immediate',
      channel: 'X/Twitter Abuse API',
      action: 'File emergency platform takedown notice under trademark infringement & phishing policies.'
    },
    {
      id: '03',
      title: 'Block suspicious destination URL',
      priority: 'Immediate',
      channel: 'DNS Firewall & PhishTank',
      action: 'Blacklist abcbank-support-login.com across enterprise gateways and global threat feeds.'
    },
    {
      id: '04',
      title: 'Warn affected banking users',
      priority: 'Within 24 Hours',
      channel: 'Mobile App Gateway',
      action: 'Broadcast in-app security advisory informing customers of fake customer care handles.'
    },
    {
      id: '05',
      title: 'Investigate connected syndicate entities',
      priority: 'Within 7 Days',
      channel: 'Fraud Threat Intelligence',
      action: 'Track lateral infrastructure on ASN 49201 to isolate auxiliary scam handles and rogue APKs.'
    },
    {
      id: '06',
      title: 'Enable continuous automated monitoring',
      priority: 'Continuous',
      channel: 'TrustGraph 360 Radar',
      action: 'Maintain automated brand radar scraping for permutations of ABC Bank handles and typosquats.'
    },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200/80 dark:border-slate-800">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            AI Mitigation Plan
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Prioritized defensive countermeasures and verified post-mitigation exposure containment.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {!mitigationApplied ? (
            <button
              onClick={() => applyMitigation()}
              className="btn-hover flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Execute All Mitigation Actions</span>
            </button>
          ) : (
            <button
              onClick={resetDemo}
              className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold cursor-pointer"
            >
              Reset Plan
            </button>
          )}
        </div>
      </div>

      {/* BEFORE / AFTER RISK COMPONENT (Section 24) */}
      <div className="p-6 rounded-2xl bg-white dark:bg-[#0B1736] border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Target Threat: @ABC_Bank_Support Mitigation Delta
        </span>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          <div className="p-5 rounded-2xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 text-center space-y-1">
            <span className="text-[11px] font-bold uppercase text-red-700 dark:text-red-400 font-mono">
              BEFORE
            </span>
            <div className="text-4xl font-extrabold font-mono text-red-600 dark:text-red-400">
              94
            </div>
            <span className="text-xs font-extrabold text-red-700 dark:text-red-400">
              CRITICAL
            </span>
          </div>

          <div className="p-5 rounded-2xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 text-center flex flex-col items-center justify-center space-y-1">
            <span className="text-[11px] font-bold uppercase text-blue-700 dark:text-blue-300 font-mono">
              MITIGATION OUTCOME
            </span>
            <div className="text-3xl font-extrabold font-mono text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
              <TrendingDown className="w-7 h-7" />
              <span>-66 PTS</span>
            </div>
            <div className="text-xs font-bold text-slate-900 dark:text-white">
              Risk Reduced by 66 points
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-center space-y-1">
            <span className="text-[11px] font-bold uppercase text-emerald-700 dark:text-emerald-400 font-mono">
              AFTER
            </span>
            <div className="text-4xl font-extrabold font-mono text-emerald-600 dark:text-emerald-400">
              28
            </div>
            <span className="text-xs font-extrabold text-emerald-700 dark:text-emerald-400">
              LOW
            </span>
          </div>
        </div>
      </div>

      {/* Numbered Recommendation Cards (Section 23) */}
      <div className="space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
          ORDERED DEFENSIVE PLAYBOOK ACTIONS
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {recommendations.map((rec) => (
            <div
              key={rec.id}
              className={`p-5 rounded-2xl border transition-all duration-200 space-y-3 ${
                mitigationApplied
                  ? 'bg-emerald-50/40 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800'
                  : 'bg-white dark:bg-[#0B1736] border-slate-200 dark:border-slate-800'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-lg bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 font-mono font-bold text-xs flex items-center justify-center">
                    {rec.id}
                  </span>
                  <span className="text-xs font-bold text-slate-900 dark:text-white">
                    {rec.title}
                  </span>
                </div>

                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                  {rec.priority}
                </span>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {rec.action}
              </p>

              <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
                <span className="text-[11px] text-slate-500 font-medium">
                  Channel: <strong>{rec.channel}</strong>
                </span>

                <div className="flex items-center gap-2">
                  {mitigationApplied ? (
                    <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" />
                      <span>Completed</span>
                    </span>
                  ) : (
                    <button
                      onClick={() => applyMitigation()}
                      className="btn-hover px-3 py-1 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 hover:bg-blue-100 font-bold text-[11px] cursor-pointer"
                    >
                      Start Action
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
