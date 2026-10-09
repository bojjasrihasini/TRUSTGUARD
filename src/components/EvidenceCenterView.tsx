import React, { useState } from 'react';
import { 
  FileSearch, 
  Download, 
  Printer, 
  CheckCircle2, 
  ExternalLink, 
  ShieldAlert, 
  Lock, 
  Hash, 
  Copy, 
  FileText,
  X
} from 'lucide-react';
import { useRisk } from '../context/RiskContext';

export const EvidenceCenterView: React.FC = () => {
  const { selectedThreat, brandIdentity, mitigationApplied } = useRisk();
  const [showReportModal, setShowReportModal] = useState<boolean>(false);
  const [copiedHash, setCopiedHash] = useState<boolean>(false);

  const forensicHash = 'SHA-256: 7d4a98f10283c706d88f9104b901e9a263720fbc89124ae8019a4d8721c43201';

  const copyHash = () => {
    navigator.clipboard?.writeText(forensicHash);
    setCopiedHash(true);
    setTimeout(() => setCopiedHash(false), 2000);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200/80 dark:border-slate-800">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Forensic Evidence Center
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Immutable digital artifacts, captured DOM snapshots, pHash perceptual matches, and DNS records.
          </p>
        </div>

        <button
          onClick={() => setShowReportModal(true)}
          className="btn-hover flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-sm shadow-blue-500/20 cursor-pointer"
        >
          <FileText className="w-4 h-4" />
          <span>GENERATE INCIDENT REPORT</span>
        </button>
      </div>

      {/* Main Evidence Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left: Forensic Artifacts & DOM Capture (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          
          <div className="p-6 rounded-2xl bg-white dark:bg-[#0B1736] border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                Automated Headless Browser Capture (DOM Snapshot)
              </span>
              <span className="text-[10px] font-mono text-blue-600 font-bold">
                Captured: {selectedThreat.detectedAt}
              </span>
            </div>

            {/* Simulated UI Mockup of the Impersonating Account */}
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800 space-y-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-base shadow-xs">
                    ABC
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-slate-900 dark:text-white text-sm">ABC Bank Support (24x7 Helpdesk)</span>
                      <span className="text-[9px] px-1 py-0.2 rounded bg-red-100 text-red-700 font-bold font-mono">
                        UNVERIFIED
                      </span>
                    </div>
                    <div className="text-slate-500 font-mono text-xs">{selectedThreat.name}</div>
                  </div>
                </div>
                <span className="text-[10px] text-slate-400 font-mono">X / Twitter</span>
              </div>

              <div className="p-3 rounded-lg bg-white dark:bg-[#0B1736] border border-slate-200/80 dark:border-slate-800 text-slate-700 dark:text-slate-300 text-xs leading-relaxed">
                Official Helpdesk Portal for ABC Bank retail customers. If your transaction failed or account is locked, click immediately for urgent resolution: 
                <span className="text-blue-600 dark:text-blue-400 font-mono block mt-1 underline">https://abcbank-support-login.com/auth/verify-kyc.html</span>
              </div>

              <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1 border-t border-slate-200/60 dark:border-slate-800 font-mono">
                <span>Account Created: Oct 5, 2026 (48h ago)</span>
                <span>Followers: 1,240 (Synthetic Bots)</span>
              </div>
            </div>

            {/* Forensic SHA-256 Hash */}
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 truncate">
                <Hash className="w-4 h-4 text-blue-600 shrink-0" />
                <span className="text-[11px] font-mono text-slate-600 dark:text-slate-400 truncate">
                  {forensicHash}
                </span>
              </div>
              <button
                onClick={copyHash}
                className="btn-hover px-2.5 py-1 rounded-lg bg-white dark:bg-[#0B1736] border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-[10px] font-mono font-bold cursor-pointer shrink-0"
              >
                {copiedHash ? 'Copied!' : 'Copy Hash'}
              </button>
            </div>
          </div>

          {/* WHOIS Telemetry Details */}
          <div className="p-6 rounded-2xl bg-white dark:bg-[#0B1736] border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
              WHOIS & Network Infrastructure Telemetry
            </span>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800">
                <span className="text-[10px] text-slate-500">Destination Domain</span>
                <div className="font-mono font-bold text-slate-900 dark:text-white mt-0.5">abcbank-support-login.com</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800">
                <span className="text-[10px] text-slate-500">Hosting ASN</span>
                <div className="font-mono font-bold text-red-600 mt-0.5">ASN 49201 (Bulletproof Offshore)</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800">
                <span className="text-[10px] text-slate-500">SSL Certificate</span>
                <div className="font-mono text-slate-700 dark:text-slate-300 mt-0.5">Let's Encrypt (Issued 3d ago)</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800">
                <span className="text-[10px] text-slate-500">Cloaking Mechanism</span>
                <div className="font-mono text-amber-600 mt-0.5">Cloudflare Tunnel Proxy</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Similarity Matrix & Artifacts (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          
          <div className="p-6 rounded-2xl bg-white dark:bg-[#0B1736] border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
              Algorithmic Similarity Breakdown
            </span>

            <div className="space-y-3">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-slate-700 dark:text-slate-300 font-medium">Username Levenshtein Distance</span>
                  <span className="font-mono font-bold text-red-600">96%</span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-red-500 h-full w-[96%]" />
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-slate-700 dark:text-slate-300 font-medium">Logo Perceptual Hash (pHash)</span>
                  <span className="font-mono font-bold text-red-600">91%</span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-red-500 h-full w-[91%]" />
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-slate-700 dark:text-slate-300 font-medium">Cloned Website DOM Structure</span>
                  <span className="font-mono font-bold text-red-600">93%</span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-red-500 h-full w-[93%]" />
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-slate-700 dark:text-slate-300 font-medium">Bio Semantic Tone Alignment</span>
                  <span className="font-mono font-bold text-amber-600">88%</span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-amber-500 h-full w-[88%]" />
                </div>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-[#0B1736] border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
              Corroborating Telemetry Signals
            </span>

            <div className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
              {selectedThreat.evidence.map((ev, i) => (
                <div key={i} className="flex items-start gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" />
                  <span className="text-slate-700 dark:text-slate-300">{ev}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* REPORT MODAL */}
      {showReportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white dark:bg-[#0B1736] border border-slate-200 dark:border-slate-800 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 space-y-5 text-slate-800 dark:text-slate-200">
            
            <div className="flex items-start justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
              <div>
                <span className="font-extrabold font-mono text-blue-600 text-xs tracking-wider uppercase">
                  TRUSTGRAPH 360 · FORENSIC INCIDENT BRIEF
                </span>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white mt-1">
                  Incident Investigation Report: INC-2026-001
                </h2>
                <div className="text-xs text-slate-500 font-mono">
                  Generated: {new Date().toISOString()} · Status: {mitigationApplied ? 'MITIGATED' : 'OPEN'}
                </div>
              </div>

              <button
                onClick={() => setShowReportModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-1.5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-blue-600">
                1. Executive Threat Summary
              </h3>
              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-900 p-3.5 rounded-xl border border-slate-200/60 dark:border-slate-800">
                TrustGraph 360 autonomous surveillance systems identified an active brand impersonation campaign targeting {brandIdentity.brandName}. The threat actor deployed handle <strong>{selectedThreat.name}</strong>, establishing coordinated redirect links to a deceptive credential-harvesting portal and distributing trojanized APK droppers.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-blue-600">
                2. Forensic Telemetry & Indicators of Compromise (IoC)
              </h3>
              <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Classification</span>
                  <strong className="text-slate-900 dark:text-white">{selectedThreat.category} ({selectedThreat.severity})</strong>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <span className="text-[10px] text-slate-400 block">AI Risk Score</span>
                  <strong className="text-red-600">{selectedThreat.riskScore}/100</strong>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Financial Exposure</span>
                  <strong className="text-amber-600">₹{selectedThreat.financialExposure} Lakhs</strong>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Infrastructure</span>
                  <strong className="text-slate-900 dark:text-white">abcbank-support-login.com</strong>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <span className="text-[11px] text-slate-500 font-mono">
                Verified by TrustGraph 360 Core Security Engine
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => window.print()}
                  className="btn-hover flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs text-slate-700 dark:text-slate-200 font-semibold cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print Report</span>
                </button>
                <button
                  onClick={() => setShowReportModal(false)}
                  className="btn-hover px-4 py-1.5 rounded-xl bg-blue-600 text-white text-xs font-bold cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
