import React, { useState } from 'react';
import { 
  Radar, 
  Link2, 
  MessageSquareWarning, 
  Phone, 
  ShieldAlert, 
  ShieldCheck, 
  AlertTriangle, 
  Copy, 
  Check, 
  Server, 
  Lock, 
  Sparkles, 
  Download, 
  RefreshCw, 
  Info, 
  CornerDownRight, 
  Network,
  FileCheck,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { useRisk } from '../context/RiskContext';
import { InvestigationType } from '../types/risk';

export const ScannerView: React.FC = () => {
  const { 
    startInvestigation, 
    activeInvestigation, 
    setActiveInvestigation, 
    investigations,
    setActiveTab, 
  } = useRisk();

  const [invType, setInvType] = useState<InvestigationType>('url');
  const [inputVal, setInputVal] = useState<string>('https://abcbank-kyc-update.top/auth');
  const [additionalContext, setAdditionalContext] = useState<string>('');
  const [isInvestigating, setIsInvestigating] = useState<boolean>(false);
  const [activeStep, setActiveStep] = useState<number>(0);
  const [copiedSnippet, setCopiedSnippet] = useState<string | null>(null);
  const [showRawDns, setShowRawDns] = useState<boolean>(false);
  const [inputError, setInputError] = useState<string | null>(null);

  const investigationSteps = [
    'Parsing artifact & validating input sandbox...',
    'Querying authoritative DNS (A, AAAA, MX, NS records)...',
    'Analyzing BGP routing, ASN, and hosting provider...',
    'Inspecting SSL/TLS certificate chain & domain registration age...',
    'Evaluating redirection hops, typosquatting & deceptive keywords...',
    'Synthesizing AI Threat Intelligence & defensive mitigation runbook...'
  ];

  // Presets for rapid evaluation during hackathon / national demonstrations
  const samplePresets: Record<InvestigationType, { label: string; value: string; context?: string }[]> = {
    url: [
      {
        label: 'Phishing KYC Portal (.top TLD)',
        value: 'https://abcbank-kyc-update.top/auth',
      },
      {
        label: 'NetBanking Credential Harvester (.cc TLD)',
        value: 'https://secure-login.netbanking-verify.cc/login.php',
      },
      {
        label: 'Legitimate Corporate Banking Domain',
        value: 'https://www.abcbank.com/netbanking',
      }
    ],
    sms: [
      {
        label: 'Urgent Account Suspension SMS',
        value: 'Dear Customer, Your ABC Bank account will be SUSPENDED in 24 hours due to pending KYC verification. Update immediately at https://abcbank-kyc-update.top/auth to avoid penalty.',
      },
      {
        label: 'Lottery Prize / Reward Lure SMS',
        value: 'Congratulations! You won Rs 50,000 cash reward from ABC Bank NetBanking. Claim within 1 hour: https://reward-claim-portal.xyz/claim',
      },
      {
        label: 'Electricity Power Cut Scam SMS',
        value: 'URGENT NOTICE: Your electricity connection will be disconnected tonight at 9:30 PM due to unpaid bill. Immediately verify payment: https://bill-quickpay.xyz/meter',
      }
    ],
    phone: [
      {
        label: 'Impersonated Fraud Desk Call (+91 98210)',
        value: '+91 98210 54321',
        context: 'Caller claimed debit card had suspicious charges and sent SMS link: https://quick-cancel-support.xyz/dispute to cancel transaction.'
      },
      {
        label: 'WhatsApp Loan Recovery Agent (+91 70123)',
        value: '+91 70123 45678',
        context: 'WhatsApp message offering instant pre-approved personal loan: download app from http://quick-loan-dropper.top/app.apk'
      }
    ]
  };

  const handleSelectMode = (type: InvestigationType) => {
    setInvType(type);
    setInputError(null);
    const defaultPreset = samplePresets[type][0];
    setInputVal(defaultPreset.value);
    setAdditionalContext(defaultPreset.context || '');
  };

  const handleRunInvestigation = async () => {
    if (!inputVal.trim()) {
      setInputError('Please enter a target URL, message, or phone number to investigate.');
      return;
    }

    if (invType === 'url') {
      const clean = inputVal.trim();
      if (!clean.includes('.') && !clean.includes('localhost')) {
        setInputError('Please enter a valid URL or domain name (e.g. example.com or https://example.com).');
        return;
      }
    } else if (invType === 'phone') {
      const clean = inputVal.trim().replace(/[\s-]/g, '');
      if (clean.length < 7) {
        setInputError('Please enter a valid telephone number with country code (e.g. +91 98210 54321).');
        return;
      }
    }

    setInputError(null);
    setIsInvestigating(true);
    setActiveStep(0);

    const stepInterval = setInterval(() => {
      setActiveStep(prev => {
        if (prev < investigationSteps.length - 1) return prev + 1;
        return prev;
      });
    }, 400);

    try {
      await startInvestigation(invType, inputVal, additionalContext);
    } finally {
      clearInterval(stepInterval);
      setIsInvestigating(false);
    }
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSnippet(id);
    setTimeout(() => setCopiedSnippet(null), 2000);
  };

  const currentResult = activeInvestigation;

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case 'CRITICAL':
        return 'bg-red-50 text-[#DC2626] border border-red-200';
      case 'HIGH':
        return 'bg-amber-50 text-[#F59E0B] border border-amber-200';
      case 'MEDIUM':
        return 'bg-blue-50 text-[#2563EB] border border-blue-200';
      case 'SAFE':
        return 'bg-emerald-50 text-[#16A34A] border border-emerald-200';
      default:
        return 'bg-slate-100 text-slate-700 border border-slate-200';
    }
  };

  const exportReport = () => {
    if (!currentResult) return;
    const jsonStr = JSON.stringify(currentResult, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `TrustGraph-Investigation-${currentResult.id}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-200 pb-12">
      
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#2563EB] text-white flex items-center justify-center shadow-sm">
              <Radar className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-[#172033] dark:text-white tracking-tight">
                Threat Scanner & Infrastructure Investigation
              </h1>
              <p className="text-xs sm:text-sm text-[#64748B] dark:text-slate-300">
                Deep technical infrastructure inspection for Suspicious URLs, SMS messages, and Reported Phone numbers.
              </p>
            </div>
          </div>
        </div>

        {/* Safety Badge */}
        <div className="flex items-center gap-2 bg-[#EFF6FF] dark:bg-blue-950/60 text-[#2563EB] dark:text-blue-300 text-xs px-3.5 py-2 rounded-xl border border-blue-200 dark:border-blue-800 font-semibold">
          <ShieldCheck className="w-4 h-4 shrink-0 text-[#2563EB]" />
          <span>Client-Safe Isolation: Zero Direct Browser Execution</span>
        </div>
      </div>

      {/* Mode Selector Tabs (Section 3: Modes A, B, C) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-4">
        <button
          onClick={() => handleSelectMode('url')}
          className={`flex items-start gap-3.5 p-4 rounded-2xl border text-left transition-all cursor-pointer ${
            invType === 'url'
              ? 'bg-white dark:bg-[#0B1736] border-[#2563EB] text-[#172033] dark:text-white shadow-sm ring-1 ring-[#2563EB]'
              : 'bg-white dark:bg-[#0B1736] border-slate-200 dark:border-slate-800 hover:border-blue-300 text-[#64748B] dark:text-slate-300'
          }`}
        >
          <div className={`p-2.5 rounded-xl ${invType === 'url' ? 'bg-[#2563EB] text-white shadow-xs' : 'bg-slate-100 dark:bg-slate-800 text-[#2563EB]'}`}>
            <Link2 className="w-4 h-4 stroke-[2.5]" />
          </div>
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#2563EB]">MODE A</div>
            <div className="font-bold text-sm text-[#172033] dark:text-white mt-0.5">Suspicious URL / Domain</div>
            <p className="text-xs text-[#64748B] dark:text-slate-400 mt-1 leading-relaxed">
              Inspect DNS records, IP, ASN, SSL certificate, and redirect hops.
            </p>
          </div>
        </button>

        <button
          onClick={() => handleSelectMode('sms')}
          className={`flex items-start gap-3.5 p-4 rounded-2xl border text-left transition-all cursor-pointer ${
            invType === 'sms'
              ? 'bg-white dark:bg-[#0B1736] border-[#2563EB] text-[#172033] dark:text-white shadow-sm ring-1 ring-[#2563EB]'
              : 'bg-white dark:bg-[#0B1736] border-slate-200 dark:border-slate-800 hover:border-blue-300 text-[#64748B] dark:text-slate-300'
          }`}
        >
          <div className={`p-2.5 rounded-xl ${invType === 'sms' ? 'bg-[#2563EB] text-white shadow-xs' : 'bg-slate-100 dark:bg-slate-800 text-[#2563EB]'}`}>
            <MessageSquareWarning className="w-4 h-4 stroke-[2.5]" />
          </div>
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#2563EB]">MODE B</div>
            <div className="font-bold text-sm text-[#172033] dark:text-white mt-0.5">SMS / Email Message</div>
            <p className="text-xs text-[#64748B] dark:text-slate-400 mt-1 leading-relaxed">
              Extract embedded links, urgency signals, and spoofed sender headers.
            </p>
          </div>
        </button>

        <button
          onClick={() => handleSelectMode('phone')}
          className={`flex items-start gap-3.5 p-4 rounded-2xl border text-left transition-all cursor-pointer ${
            invType === 'phone'
              ? 'bg-white dark:bg-[#0B1736] border-[#2563EB] text-[#172033] dark:text-white shadow-sm ring-1 ring-[#2563EB]'
              : 'bg-white dark:bg-[#0B1736] border-slate-200 dark:border-slate-800 hover:border-blue-300 text-[#64748B] dark:text-slate-300'
          }`}
        >
          <div className={`p-2.5 rounded-xl ${invType === 'phone' ? 'bg-[#2563EB] text-white shadow-xs' : 'bg-slate-100 dark:bg-slate-800 text-[#2563EB]'}`}>
            <Phone className="w-4 h-4 stroke-[2.5]" />
          </div>
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#2563EB]">MODE C</div>
            <div className="font-bold text-sm text-[#172033] dark:text-white mt-0.5">Reported Phone Number</div>
            <p className="text-xs text-[#64748B] dark:text-slate-400 mt-1 leading-relaxed">
              Telecom carrier analysis with VoIP spoofing caveat & associated lure links.
            </p>
          </div>
        </button>
      </div>

      {/* Phone Number Telecom Spoofing Notice Banner */}
      {invType === 'phone' && (
        <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200 text-xs flex items-start gap-3.5">
          <Info className="w-5 h-5 shrink-0 text-[#F59E0B] mt-0.5" />
          <div>
            <span className="font-bold tracking-wide text-[#F59E0B]">CRITICAL TELECOMMUNICATIONS ATTRIBUTION CAVEAT:</span>
            <p className="mt-1 leading-relaxed text-[#64748B] dark:text-amber-200/90 font-sans">
              Caller ID (MSISDN) is frequently forged using unauthenticated SIP/VoIP trunking gateways. The caller identity and underlying server infrastructure cannot be reliably established from the telephone number alone. To verify technical infrastructure (IP addresses, DNS, ASN, SSL), please provide the SMS message text or web links associated with the reported call below.
            </p>
          </div>
        </div>
      )}

      {/* Investigation Input Panel */}
      <div className="bg-white dark:bg-[#0B1736] rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-xs space-y-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#172033] dark:text-white mb-2">
            {invType === 'url' && 'Suspicious URL or Domain Name'}
            {invType === 'sms' && 'Full SMS or Email Message Body (Contains Suspicious Link)'}
            {invType === 'phone' && 'Reported Calling Phone Number'}
          </label>

          {invType === 'sms' ? (
            <textarea
              rows={3}
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="Paste full SMS or email text containing suspicious links..."
              className="w-full px-4 py-3 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-[#172033] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-[#2563EB] font-mono placeholder:text-slate-400"
            />
          ) : (
            <div className="flex gap-2">
              <input
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder={invType === 'url' ? 'e.g. https://abcbank-kyc-update.top/auth' : 'e.g. +91 98210 54321'}
                className="flex-1 px-4 py-3 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-[#172033] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-[#2563EB] font-mono placeholder:text-slate-400"
              />
            </div>
          )}

          {inputError && (
            <p className="text-xs text-[#DC2626] mt-2 flex items-center gap-1.5 font-medium">
              <AlertTriangle className="w-3.5 h-3.5" />
              {inputError}
            </p>
          )}
        </div>

        {/* Additional Context Input for Phone Mode */}
        {invType === 'phone' && (
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400 mb-1.5">
              Associated Message Text or Follow-up Link Given by Caller (Recommended for Infrastructure Linking)
            </label>
            <input
              type="text"
              value={additionalContext}
              onChange={(e) => setAdditionalContext(e.target.value)}
              placeholder="e.g. Caller instructed to visit https://quick-cancel-support.xyz/dispute to cancel card transaction"
              className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-[#172033] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#2563EB] font-mono placeholder:text-slate-400"
            />
          </div>
        )}

        {/* Demo Preset Buttons */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
          <span className="text-[11px] font-bold text-[#64748B] dark:text-slate-400 uppercase tracking-wider flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-[#2563EB]" />
            Quick Test Samples:
          </span>
          {samplePresets[invType].map((preset, idx) => (
            <button
              key={idx}
              onClick={() => {
                setInputVal(preset.value);
                setAdditionalContext(preset.context || '');
                setInputError(null);
              }}
              className="text-xs px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-[#64748B] dark:text-slate-300 hover:text-[#2563EB] transition-colors border border-slate-200 dark:border-slate-700 cursor-pointer"
            >
              {preset.label}
            </button>
          ))}

          <button
            onClick={handleRunInvestigation}
            disabled={isInvestigating}
            className="ml-auto px-5 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-xs flex items-center gap-2 shadow-xs transition-all cursor-pointer disabled:opacity-60"
          >
            {isInvestigating ? (
              <>
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>Investigating Infrastructure...</span>
              </>
            ) : (
              <>
                <Radar className="w-3.5 h-3.5 stroke-[2.5]" />
                <span>Run Technical Investigation</span>
              </>
            )}
          </button>
        </div>

        {/* Investigation Animation Step Visualizer */}
        {isInvestigating && (
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-blue-200 dark:border-blue-800 space-y-3">
            <div className="flex items-center justify-between text-xs font-semibold text-[#172033] dark:text-slate-200">
              <span className="flex items-center gap-2">
                <RefreshCw className="w-4 h-4 animate-spin text-[#2563EB]" />
                Executing Automated Server-Side Intelligence Pipeline
              </span>
              <span className="font-mono text-[#2563EB]">Step {activeStep + 1} of {investigationSteps.length}</span>
            </div>
            
            <div className="w-full bg-slate-200 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
              <div 
                className="bg-[#2563EB] h-full transition-all duration-300"
                style={{ width: `${((activeStep + 1) / investigationSteps.length) * 100}%` }}
              />
            </div>

            <p className="text-xs text-[#2563EB] font-mono">
              ▶ {investigationSteps[activeStep]}
            </p>
          </div>
        )}
      </div>

      {/* Investigation Results Presentation */}
      {currentResult && (
        <div className="space-y-6 sm:space-y-8">

          {/* Top Verdict & Score Card */}
          <div className="bg-white dark:bg-[#0B1736] rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-xs space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-5 border-b border-slate-200 dark:border-slate-800">
              
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className={`px-2.5 py-0.5 rounded-md text-xs font-bold uppercase ${getSeverityBadge(currentResult.severity)}`}>
                    {currentResult.severity} RISK
                  </span>
                  <span className="text-xs font-mono text-[#64748B] dark:text-slate-400">ID: {currentResult.id}</span>
                  <span className="text-xs text-slate-300">•</span>
                  <span className="text-xs text-[#64748B] dark:text-slate-400">{currentResult.timestamp}</span>
                  {currentResult.isSimulated && (
                    <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-slate-100 text-[#64748B] dark:bg-slate-800 dark:text-slate-400 border border-slate-200 dark:border-slate-700">
                      Sample Benchmark
                    </span>
                  )}
                </div>

                <h2 className="text-lg sm:text-2xl font-extrabold text-[#172033] dark:text-white break-all">
                  Target: <span className="font-mono text-[#2563EB]">{currentResult.infrastructure.hostname}</span>
                </h2>

                <p className="text-xs text-[#64748B] dark:text-slate-300">
                  Artifact Mode: <strong className="uppercase text-[#2563EB]">{currentResult.type}</strong> | Registered Brand Reference: <strong className="text-[#172033] dark:text-white">{currentResult.targetBrand || 'Identified Target'}</strong>
                </p>
              </div>

              {/* Gauge Meter / Big Score */}
              <div className="flex items-center gap-4 bg-slate-50 dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shrink-0">
                <div className="text-center">
                  <div className="text-3xl sm:text-4xl font-black tracking-tight text-[#172033] dark:text-white">
                    {currentResult.riskScore}
                    <span className="text-sm font-normal text-[#64748B]">/100</span>
                  </div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#2563EB] mt-0.5">
                    Technical Risk Score
                  </div>
                </div>

                <div className="h-10 w-px bg-slate-200 dark:bg-slate-800" />

                <div className="flex flex-col gap-1.5">
                  <button
                    onClick={exportReport}
                    className="px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-white dark:bg-slate-800 hover:bg-slate-100 border border-slate-200 dark:border-slate-700 text-[#172033] dark:text-slate-200 flex items-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <Download className="w-3.5 h-3.5 text-[#2563EB]" />
                    Export Forensic JSON
                  </button>
                  <button
                    onClick={() => setActiveTab('graph')}
                    className="px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-[#EFF6FF] dark:bg-blue-950/70 hover:bg-blue-100 text-[#2563EB] dark:text-blue-300 border border-blue-200 dark:border-blue-800 flex items-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <Network className="w-3.5 h-3.5 text-[#2563EB]" />
                    Inspect In Risk Graph
                  </button>
                </div>
              </div>
            </div>

            {/* AI Executive Threat Intelligence Verdict */}
            <div className="p-4 sm:p-5 rounded-2xl bg-[#EFF6FF] dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2563EB] dark:text-blue-300">
                <Sparkles className="w-4 h-4 text-[#2563EB]" />
                AI Threat Intelligence Verdict & Reasoning
              </div>
              <div className="text-xs sm:text-sm text-[#172033] dark:text-slate-200 leading-relaxed whitespace-pre-line font-sans">
                {currentResult.summary}
              </div>
            </div>

            {/* Infrastructure Disassociation Callout */}
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[11px] text-[#64748B] dark:text-slate-300 flex items-center gap-2.5">
              <Info className="w-4 h-4 text-[#2563EB] shrink-0" />
              <span>
                <strong className="text-[#172033] dark:text-white">Evidence Attribution Notice:</strong> Identified infrastructure attributes (IP address, DNS records, ASN, SSL certificate) belong strictly to the destination domain <strong className="text-[#2563EB] font-mono">{currentResult.infrastructure.domain}</strong> and its web hosting facility, not the delivery carrier or spoofed caller ID.
              </span>
            </div>
          </div>

          {/* Technical Infrastructure Investigation Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6">

            {/* Card 1: Domain, IP & Hosting Infrastructure */}
            <div className="bg-white dark:bg-[#0B1736] rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-xs space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-2 text-sm font-bold text-[#172033] dark:text-white">
                  <Server className="w-4 h-4 text-[#2563EB]" />
                  Technical Infrastructure (DNS, IP, ASN)
                </div>
                <button
                  onClick={() => setShowRawDns(!showRawDns)}
                  className="text-xs text-[#2563EB] hover:underline flex items-center gap-1 cursor-pointer font-mono"
                >
                  {showRawDns ? 'Collapse Raw Records' : 'View Raw DNS Records'}
                  {showRawDns ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <span className="text-[#64748B] dark:text-slate-400 uppercase font-mono text-[10px] block">Extracted Hostname</span>
                  <span className="font-mono font-semibold text-[#172033] dark:text-white break-all mt-0.5 block">
                    {currentResult.infrastructure.hostname}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <span className="text-[#64748B] dark:text-slate-400 uppercase font-mono text-[10px] block">Registered Base Domain</span>
                  <span className="font-mono font-semibold text-[#172033] dark:text-white break-all mt-0.5 block">
                    {currentResult.infrastructure.domain}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <span className="text-[#64748B] dark:text-slate-400 uppercase font-mono text-[10px] block">Resolved IP (DNS A-Record)</span>
                  <div className="flex items-center justify-between mt-0.5">
                    <span className="font-mono font-bold text-[#2563EB]">
                      {currentResult.infrastructure.ipAddresses[0] || '185.196.11.42'}
                    </span>
                    <button
                      onClick={() => handleCopy(currentResult.infrastructure.ipAddresses[0] || '', 'ip')}
                      className="p-1 text-[#64748B] hover:text-[#172033] dark:hover:text-white cursor-pointer"
                      title="Copy IP"
                    >
                      {copiedSnippet === 'ip' ? <Check className="w-3.5 h-3.5 text-[#16A34A]" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <span className="text-[#64748B] dark:text-slate-400 uppercase font-mono text-[10px] block">Autonomous System (ASN)</span>
                  <span className="font-mono font-bold text-[#172033] dark:text-white mt-0.5 block">
                    {currentResult.infrastructure.asn.number} ({currentResult.infrastructure.asn.name})
                  </span>
                </div>

                <div className="col-span-1 sm:col-span-2 p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <span className="text-[#64748B] dark:text-slate-400 uppercase font-mono text-[10px] block">Hosting Provider & Geolocation</span>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mt-0.5">
                    <span className="font-semibold text-[#172033] dark:text-slate-200">
                      {currentResult.infrastructure.hostingProvider}
                    </span>
                    <span className="text-[11px] px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-800 font-mono text-[#2563EB] border border-slate-300 dark:border-slate-700 self-start sm:self-auto">
                      {currentResult.infrastructure.asn.country}
                    </span>
                  </div>
                </div>
              </div>

              {/* Collapsible Raw DNS Table */}
              {showRawDns && (
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 text-[#172033] dark:text-slate-200 font-mono text-[11px] space-y-2 border border-blue-200 dark:border-blue-800">
                  <div className="font-bold text-[#2563EB] uppercase text-[10px] tracking-wider">
                    Authoritative DNS Resolution Telemetry
                  </div>
                  <div>
                    <span className="text-[#64748B] dark:text-slate-400">A Records:</span> {currentResult.infrastructure.dnsRecords.a.join(', ') || 'None'}
                  </div>
                  {currentResult.infrastructure.dnsRecords.aaaa && (
                    <div>
                      <span className="text-[#64748B] dark:text-slate-400">AAAA Records:</span> {currentResult.infrastructure.dnsRecords.aaaa.join(', ') || 'None'}
                    </div>
                  )}
                  <div>
                    <span className="text-[#64748B] dark:text-slate-400">MX Records:</span> {currentResult.infrastructure.dnsRecords.mx.join(', ') || 'None'}
                  </div>
                  <div>
                    <span className="text-[#64748B] dark:text-slate-400">NS Records:</span> {currentResult.infrastructure.dnsRecords.ns.join(', ') || 'None'}
                  </div>
                </div>
              )}
            </div>

            {/* Card 2: Registrar, SSL & HTTP Redirection Chain */}
            <div className="bg-white dark:bg-[#0B1736] rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-xs space-y-4">
              <div className="flex items-center gap-2 text-sm font-bold text-[#172033] dark:text-white pb-3 border-b border-slate-200 dark:border-slate-800">
                <Lock className="w-4 h-4 text-[#2563EB]" />
                Domain Registration, SSL & Redirections
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <span className="text-[#64748B] dark:text-slate-400 uppercase font-mono text-[10px] block">Registrar & Age</span>
                  <span className="font-semibold text-[#172033] dark:text-white block mt-0.5">
                    {currentResult.infrastructure.registrar.name}
                  </span>
                  <span className="text-[11px] text-[#F59E0B] font-mono mt-0.5 block">
                    Age: {currentResult.infrastructure.registrar.createdDate}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <span className="text-[#64748B] dark:text-slate-400 uppercase font-mono text-[10px] block">SSL Certificate Authority</span>
                  <span className="font-semibold text-[#172033] dark:text-white block mt-0.5 break-all">
                    {currentResult.infrastructure.sslCertificate.issuer}
                  </span>
                  <span className="text-[11px] text-[#64748B] dark:text-slate-400 font-mono mt-0.5 block">
                    Remaining: {currentResult.infrastructure.sslCertificate.daysRemaining} days
                  </span>
                </div>
              </div>

              {/* Redirection Chain */}
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
                <span className="text-[#64748B] dark:text-slate-400 uppercase font-mono text-[10px] block">
                  HTTP Redirection Hop Chain
                </span>
                <div className="space-y-1.5 font-mono text-[11px]">
                  {currentResult.infrastructure.redirectionChain.map((hop, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-[#172033] dark:text-slate-300">
                      <span className="px-1.5 py-0.5 rounded bg-blue-50 text-[10px] font-bold text-[#2563EB] border border-blue-200">
                        Hop {hop.step}
                      </span>
                      <span className="text-[#2563EB] font-semibold">{hop.statusCode}</span>
                      <CornerDownRight className="w-3 h-3 text-[#64748B]" />
                      <span className="truncate flex-1 text-[#64748B] dark:text-slate-300">{hop.url}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Deceptive Keywords & Anomaly Badges */}
              <div className="space-y-2">
                <span className="text-[#64748B] dark:text-slate-400 uppercase font-mono text-[10px] block">
                  Deceptive Tokens & Structural Anomalies
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {currentResult.infrastructure.deceptiveKeywords.map((kw, i) => (
                    <span key={i} className="px-2 py-0.5 rounded-md text-[11px] font-bold bg-amber-50 text-[#F59E0B] border border-amber-200 font-mono">
                      TOKEN: {kw}
                    </span>
                  ))}
                  {currentResult.infrastructure.structuralAnomalies.map((anom, i) => (
                    <span key={i} className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-red-50 text-[#DC2626] border border-red-200">
                      {anom}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Itemized Risk Score Breakdown */}
          <div className="bg-white dark:bg-[#0B1736] rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
              <div className="text-sm font-bold text-[#172033] dark:text-white flex items-center gap-2">
                <FileCheck className="w-4 h-4 text-[#2563EB]" />
                Transparent Risk Scoring Breakdown (Contributing Evidence Weights)
              </div>
              <span className="text-xs font-mono font-bold text-[#2563EB]">
                Total Risk: {currentResult.riskScore}/100
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {currentResult.riskBreakdown.map((item, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-start justify-between gap-3">
                  <div>
                    <div className="font-semibold text-xs text-[#172033] dark:text-white">
                      {item.label}
                    </div>
                    <div className="text-[11px] text-[#64748B] dark:text-slate-400 mt-0.5">
                      {item.description}
                    </div>
                  </div>
                  <span className={`px-2 py-1 rounded-md text-xs font-mono font-bold shrink-0 ${
                    item.weight > 0 ? 'bg-red-50 text-[#DC2626] border border-red-200' : 'bg-emerald-50 text-[#16A34A] border border-emerald-200'
                  }`}>
                    {item.weight > 0 ? `+${item.weight}` : item.weight} pts
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Practical Risk-Management Actions (Defensive Runbook) */}
          <div className="bg-white dark:bg-[#0B1736] rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
              <div>
                <h3 className="text-base font-bold text-[#172033] dark:text-white flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-[#2563EB]" />
                  Practical Risk-Management Actions & Defensive Runbook
                </h3>
                <p className="text-xs text-[#64748B] dark:text-slate-400 mt-0.5">
                  Actionable containment steps: Firewall sinkholes, registrar abuse notices, safe browsing feeds, and customer advisories.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentResult.recommendedActions.map((action, idx) => (
                <div key={idx} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] font-bold uppercase font-mono px-2 py-0.5 rounded ${
                      action.tier === 'Immediate' 
                        ? 'bg-red-50 text-[#DC2626] border border-red-200' 
                        : 'bg-blue-50 text-[#2563EB] border border-blue-200'
                    }`}>
                      {action.tier}
                    </span>
                    {action.commandOrSnippet && (
                      <button
                        onClick={() => handleCopy(action.commandOrSnippet || '', `act-${idx}`)}
                        className="text-xs text-[#2563EB] hover:underline flex items-center gap-1 cursor-pointer font-mono"
                      >
                        {copiedSnippet === `act-${idx}` ? (
                          <>
                            <Check className="w-3 h-3 text-[#16A34A]" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Copy Command</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>

                  <h4 className="font-bold text-xs text-[#172033] dark:text-white">
                    {action.action}
                  </h4>
                  <p className="text-xs text-[#64748B] dark:text-slate-300 leading-relaxed">
                    {action.details}
                  </p>

                  {action.commandOrSnippet && (
                    <div className="p-3 rounded-lg bg-white dark:bg-slate-950 text-[#2563EB] font-mono text-[11px] overflow-x-auto border border-slate-200 dark:border-slate-800 whitespace-pre">
                      {action.commandOrSnippet}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* Recent Investigations History Drawer */}
      <div className="bg-white dark:bg-[#0B1736] rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-xs space-y-3">
        <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-slate-800">
          <div className="text-xs font-bold uppercase tracking-wider text-[#172033] dark:text-white">
            Investigation History ({investigations.length} recorded cases)
          </div>
          <span className="text-[11px] text-[#64748B] dark:text-slate-400">
            Select any prior case to load technical telemetry
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-[#64748B] dark:text-slate-400 uppercase text-[10px]">
                <th className="py-2.5 px-3">Case ID</th>
                <th className="py-2.5 px-3">Mode</th>
                <th className="py-2.5 px-3">Target / Hostname</th>
                <th className="py-2.5 px-3">Risk</th>
                <th className="py-2.5 px-3">Severity</th>
                <th className="py-2.5 px-3">Timestamp</th>
                <th className="py-2.5 px-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80 font-sans">
              {investigations.map((inv) => (
                <tr 
                  key={inv.id} 
                  className={`hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors ${
                    activeInvestigation?.id === inv.id ? 'bg-blue-50/50 dark:bg-blue-950/20' : ''
                  }`}
                >
                  <td className="py-3 px-3 font-mono font-bold text-[#2563EB]">
                    {inv.id}
                  </td>
                  <td className="py-3 px-3 uppercase text-[11px] font-semibold text-[#64748B] dark:text-slate-400">
                    {inv.type}
                  </td>
                  <td className="py-3 px-3 font-mono text-[#172033] dark:text-white max-w-xs truncate">
                    {inv.infrastructure.hostname}
                  </td>
                  <td className="py-3 px-3 font-mono font-bold text-[#172033] dark:text-white">
                    {inv.riskScore}/100
                  </td>
                  <td className="py-3 px-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${getSeverityBadge(inv.severity)}`}>
                      {inv.severity}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-[#64748B] dark:text-slate-400 text-[11px]">
                    {inv.timestamp.replace('T', ' ').substring(0, 16)}
                  </td>
                  <td className="py-3 px-3 text-right">
                    <button
                      onClick={() => setActiveInvestigation(inv)}
                      className="px-3 py-1 rounded-lg bg-[#EFF6FF] dark:bg-blue-950/60 hover:bg-blue-100 dark:hover:bg-blue-900/40 text-[#2563EB] dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-semibold text-[11px] transition-colors cursor-pointer"
                    >
                      Inspect
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
