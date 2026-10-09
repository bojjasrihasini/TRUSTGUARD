import React from 'react';
import { 
  Briefcase, 
  ShieldAlert, 
  ShieldCheck, 
  TrendingDown, 
  TrendingUp, 
  IndianRupee, 
  CheckCircle2, 
  Building2, 
  FileText,
  AlertTriangle
} from 'lucide-react';
import { useRisk } from '../context/RiskContext';

export const ExecutiveView: React.FC = () => {
  const { stats, mitigationApplied, brandIdentity, applyMitigation, resetDemo } = useRisk();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-5 rounded-xl bg-gradient-to-r from-slate-900 via-[#0e1628] to-slate-900 border border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-extrabold text-white">Executive Digital Risk Posture</h1>
            <span className="px-2 py-0.5 text-[10px] font-mono font-semibold rounded bg-amber-950/80 text-amber-300 border border-amber-800/60">
              Board of Directors & CISO Brief
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            High-level executive summary of brand reputation exposure, financial loss prevention, and compliance standing for <strong className="text-slate-200">{brandIdentity.brandName}</strong>.
          </p>
        </div>

        <div>
          {!mitigationApplied ? (
            <button
              onClick={() => applyMitigation()}
              className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-900/30 cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>AUTHORIZE DEFENSIVE MITIGATION</span>
            </button>
          ) : (
            <button
              onClick={() => resetDemo()}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs cursor-pointer"
            >
              Reset Posture
            </button>
          )}
        </div>
      </div>

      {/* Primary Executive Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Overall Digital Risk */}
        <div className={`p-5 rounded-xl border text-center transition-all ${
          mitigationApplied 
            ? 'bg-emerald-950/20 border-emerald-900/40' 
            : 'bg-rose-950/20 border-rose-900/40'
        }`}>
          <span className="text-xs uppercase font-mono tracking-wider text-slate-400 font-semibold">
            Overall Enterprise Digital Risk
          </span>
          <div className={`text-4xl font-extrabold font-mono mt-2 ${
            mitigationApplied ? 'text-emerald-400' : 'text-rose-400'
          }`}>
            {mitigationApplied ? 'LOW' : 'HIGH'}
          </div>
          <div className="text-xs text-slate-300 mt-1 font-medium">
            {mitigationApplied ? 'Posture stabilized post-takedown' : 'Active brand impersonation campaign'}
          </div>
        </div>

        {/* Critical Threats */}
        <div className="p-5 rounded-xl bg-slate-900/80 border border-slate-800 text-center">
          <span className="text-xs uppercase font-mono tracking-wider text-slate-400 font-semibold">
            Critical Severity Threats
          </span>
          <div className="text-4xl font-extrabold font-mono text-white mt-2">
            {stats.criticalThreats}
          </div>
          <div className="text-xs text-slate-400 mt-1">
            {mitigationApplied ? 'Down from 12 initial vectors' : 'Immediate executive attention'}
          </div>
        </div>

        {/* Potential Financial Exposure */}
        <div className="p-5 rounded-xl bg-slate-900/80 border border-slate-800 text-center">
          <span className="text-xs uppercase font-mono tracking-wider text-slate-400 font-semibold">
            Estimated Fraud Exposure
          </span>
          <div className="text-4xl font-extrabold font-mono text-amber-300 mt-2 flex items-center justify-center gap-0.5">
            <span>₹{stats.estimatedExposure}</span>
            <span className="text-lg font-normal">L</span>
          </div>
          <div className="text-xs text-slate-400 mt-1">
            {mitigationApplied ? 'Contained from ₹12.4 Lakhs' : 'At-risk customer funds'}
          </div>
        </div>

        {/* Risk Reduction Rate */}
        <div className="p-5 rounded-xl bg-slate-900/80 border border-slate-800 text-center">
          <span className="text-xs uppercase font-mono tracking-wider text-slate-400 font-semibold">
            Mitigation Success Index
          </span>
          <div className="text-4xl font-extrabold font-mono text-emerald-400 mt-2">
            {stats.mitigationRate}%
          </div>
          <div className="text-xs text-slate-400 mt-1">
            {mitigationApplied ? '+9% improvement achieved' : 'Benchmark target: 80%'}
          </div>
        </div>
      </div>

      {/* Strategic Board Brief Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Executive Action Summary */}
        <div className="p-5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-4">
          <div className="flex items-center gap-2">
            <Building2 className="w-5 h-5 text-cyan-400" />
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              Strategic Threat Landscape Overview
            </h3>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/60 p-3.5 rounded-lg border border-slate-800">
            During Q4 2026, an external syndicate deployed targeted digital brand impersonation operations against <strong>ABC Bank</strong>. By combining lookalike social profiles, cloned login forms on offshore servers, and trojanized utility APKs, attackers attempted to intercept retail customer authentication tokens.
          </p>

          <div className="space-y-2 text-xs">
            <div className="flex items-center justify-between p-2 rounded bg-slate-950/60 border border-slate-800">
              <span className="text-slate-400">Primary Risk Vector:</span>
              <strong className="text-white">Customer Support Brand Hijacking (@ABC_Bank_Support)</strong>
            </div>
            <div className="flex items-center justify-between p-2 rounded bg-slate-950/60 border border-slate-800">
              <span className="text-slate-400">Total Monitored Threats:</span>
              <strong className="text-white font-mono">{stats.totalThreats} Digital Assets</strong>
            </div>
            <div className="flex items-center justify-between p-2 rounded bg-slate-950/60 border border-slate-800">
              <span className="text-slate-400">Financial Loss Averted:</span>
              <strong className="text-emerald-400 font-mono">₹10.3 Lakhs Preserved</strong>
            </div>
          </div>
        </div>

        {/* Board Recommendations */}
        <div className="p-5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-4">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-amber-400" />
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              Boardroom Recommendations & Action Items
            </h3>
          </div>

          <div className="space-y-2.5 text-xs">
            <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800/80 flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
              <div>
                <strong className="text-slate-200">1. Maintain Continuous Proactive Brand Crawling</strong>
                <p className="text-slate-400 mt-0.5">Keep autonomous crawler scanning lookalike permutations on Telegram, X, and new registrar logs.</p>
              </div>
            </div>

            <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800/80 flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
              <div>
                <strong className="text-slate-200">2. Customer Education & Security Advisory</strong>
                <p className="text-slate-400 mt-0.5">Broadcast recurring push reminders clarifying that official bank representatives never ask for OTPs or APK installations.</p>
              </div>
            </div>

            <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800/80 flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
              <div>
                <strong className="text-slate-200">3. Legal Registrar & UDRP Enforcement</strong>
                <p className="text-slate-400 mt-0.5">Pursue formal domain transfers for trademark-infringing typosquats through WIPO dispute channels.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
