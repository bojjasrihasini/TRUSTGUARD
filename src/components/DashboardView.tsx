import React, { useState } from 'react';
import { 
  ShieldAlert, 
  ShieldCheck, 
  AlertTriangle, 
  Activity, 
  IndianRupee, 
  RotateCw, 
  TrendingUp, 
  TrendingDown, 
  ChevronLeft, 
  ChevronRight, 
  ArrowUpRight, 
  CheckCircle2, 
  Layers, 
  Clock, 
  Plus, 
  Network, 
  Globe, 
  Server, 
  Phone, 
  MessageSquareWarning, 
  FileSearch, 
  ExternalLink,
  Lock,
  Play
} from 'lucide-react';
import { useRisk } from '../context/RiskContext';

export const DashboardView: React.FC = () => {
  const { 
    stats, 
    selectedThreat, 
    mitigationApplied, 
    applyMitigation, 
    lastUpdated, 
    refreshData, 
    setActiveTab, 
    setSelectedThreatById,
    threats,
    investigations,
    setActiveInvestigation,
    loadDemoThreat
  } = useRisk();

  // Carousel State for Threat Intelligence Highlights
  const [highlightIndex, setHighlightIndex] = useState(0);
  const highlights = [
    {
      type: 'Critical Smishing Lure',
      title: 'Urgent KYC Suspension SMS (abcbank-kyc-update.top)',
      desc: 'SMS distributing phishing link hosted on bulletproof offshore AS49981 with 8-day-old domain registration.',
      badge: '94 CRITICAL',
      badgeColor: 'text-[#DC2626] bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-800',
      action: () => { 
        const found = investigations.find(i => i.id === 'INV-2026-001');
        if (found) setActiveInvestigation(found);
        setActiveTab('scanner'); 
      }
    },
    {
      type: 'Phishing Infrastructure',
      title: 'NetBanking Credential Harvester (secure-login.netbanking-verify.cc)',
      desc: 'Moldovan bulletproof host (Alexhost AS200019) with automated SSL and direct OTP interception script.',
      badge: '91 CRITICAL',
      badgeColor: 'text-[#DC2626] bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-800',
      action: () => { 
        const found = investigations.find(i => i.id === 'INV-2026-002');
        if (found) setActiveInvestigation(found);
        setActiveTab('scanner'); 
      }
    },
    {
      type: 'Voice Phishing (Vishing)',
      title: 'Spoofed Bank Helpline Call (+91 98210 54321)',
      desc: 'VoIP caller ID spoofing directing victims to fake dispute cancellation portal on Vultr VPS.',
      badge: '87 HIGH',
      badgeColor: 'text-[#F59E0B] bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800',
      action: () => { 
        const found = investigations.find(i => i.id === 'INV-2026-003');
        if (found) setActiveInvestigation(found);
        setActiveTab('scanner'); 
      }
    },
    {
      type: 'Verified Corporate Asset',
      title: 'Legitimate Core Banking Portal (www.abcbank.com)',
      desc: 'Extended Validation DigiCert SSL, protected by Cloudflare Enterprise CDN (AS13335). Baseline safe.',
      badge: 'SAFE BASELINE',
      badgeColor: 'text-[#16A34A] bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800',
      action: () => { 
        const found = investigations.find(i => i.id === 'INV-2026-004');
        if (found) setActiveInvestigation(found);
        setActiveTab('scanner'); 
      }
    }
  ];

  // 7-day Risk Trend Data
  const trendDays = [
    { day: 'Thu', date: 'Oct 02', score: 64, count: 85 },
    { day: 'Fri', date: 'Oct 03', score: 68, count: 94 },
    { day: 'Sat', date: 'Oct 04', score: 71, count: 102 },
    { day: 'Sun', date: 'Oct 05', score: 74, count: 111 },
    { day: 'Mon', date: 'Oct 06', score: 81, count: 119 },
    { day: 'Tue', date: 'Oct 07', score: 88, count: 135 },
    { day: 'Today', date: 'Oct 08', score: mitigationApplied ? 28 : 94, count: 142 },
  ];
  const [hoveredTrend, setHoveredTrend] = useState<typeof trendDays[0] | null>(null);

  // Threat Distribution Vector Data
  const categories = [
    { name: 'Phishing URLs', count: 46, pct: 32, color: '#2563EB' }, // Royal Blue
    { name: 'SMS Smishing Lures', count: 38, pct: 27, color: '#3B82F6' }, // Bright Blue
    { name: 'Telecom Vishing Calls', count: 26, pct: 18, color: '#F59E0B' }, // Warning Amber
    { name: 'Combosquat Domains', count: 18, pct: 13, color: '#6366F1' }, // Indigo
    { name: 'Malicious Droppers', count: 14, pct: 10, color: '#DC2626' }, // Critical Red
  ];
  const [hoveredCat, setHoveredCat] = useState<typeof categories[0] | null>(null);

  // Interactive Graph State
  const [selectedGraphNode, setSelectedGraphNode] = useState<{
    id: string;
    label: string;
    type: string;
    risk: number;
    details: string;
    role: string;
  }>({
    id: 'n-domain',
    label: 'abcbank-kyc-update.top',
    type: 'Phishing Domain',
    risk: 94,
    details: 'Domain registered 8 days ago; resolves to AS49981 bulletproof host. Serves fake credential form.',
    role: 'Primary harvesting host'
  });

  const graphNodes = [
    {
      id: 'n-sms',
      label: 'SMS Lure (+91 98450)',
      type: 'Ingress Vector',
      risk: 94,
      details: 'Unsolicited SMS claiming imminent 24h KYC account suspension with urgency coercion.',
      role: 'Initial lure delivery',
      cx: 75,
      cy: 115,
      color: '#3B82F6'
    },
    {
      id: 'n-phone',
      label: 'SIP Call (+91 98210)',
      type: 'VoIP MSISDN',
      risk: 87,
      details: 'Unauthenticated VoIP SIP trunking gateway spoofing bank helpline caller ID.',
      role: 'Social engineering relay',
      cx: 160,
      cy: 185,
      color: '#F59E0B'
    },
    {
      id: 'n-domain',
      label: 'abcbank-kyc-update.top',
      type: 'Phishing Domain',
      risk: 94,
      details: 'Domain registered 8 days ago; resolves to AS49981 bulletproof host. Serves fake credential form.',
      role: 'Primary harvesting host',
      cx: 250,
      cy: 80,
      color: '#DC2626'
    },
    {
      id: 'n-ip',
      label: '185.196.11.42',
      type: 'DNS A-Record',
      risk: 88,
      details: 'Offshore server IP geolocated in Netherlands hosting lookalike banking portals.',
      role: 'Physical web server',
      cx: 390,
      cy: 75,
      color: '#DC2626'
    },
    {
      id: 'n-asn',
      label: 'AS49981 WORLDSTREAM',
      type: 'BGP Routing Mesh',
      risk: 78,
      details: 'Bulletproof ASN historically uncooperative with standard takedown notices.',
      role: 'Autonomous System transit',
      cx: 410,
      cy: 180,
      color: '#2563EB'
    },
    {
      id: 'n-brand',
      label: 'ABC Bank Official',
      type: 'Target Brand',
      risk: 5,
      details: 'Legitimate enterprise infrastructure at abcbank.com protected by Anycast CDN.',
      role: 'Protected entity',
      cx: 525,
      cy: 120,
      color: '#16A34A'
    }
  ];

  // Live Investigation Activities Feed
  const activities = [
    {
      id: 'ACT-01',
      time: '2m ago',
      title: 'Live DNS Resolution Probed',
      desc: 'Query resolved A-records for abcbank-kyc-update.top -> 185.196.11.42 (AS49981)',
      severity: 'CRITICAL',
      icon: Server,
    },
    {
      id: 'ACT-02',
      time: '14m ago',
      title: 'Automated RPZ Sinkhole Activated',
      desc: 'Domain secure-login.netbanking-verify.cc pushed to enterprise perimeter DNS blackhole',
      severity: 'HIGH',
      icon: ShieldCheck,
    },
    {
      id: 'ACT-03',
      time: '45m ago',
      title: 'Registrar Abuse Notice Dispatched',
      desc: 'Evidence bundle transmitted to Namecheap Abuse Desk for illegal trademark reproduction',
      severity: 'MEDIUM',
      icon: FileSearch,
    },
    {
      id: 'ACT-04',
      time: '1h ago',
      title: 'VoIP Telecom Spoofing Flagged',
      desc: 'Reported caller +91 98210 54321 linked to external dispute scam portal quick-cancel-support.xyz',
      severity: 'HIGH',
      icon: Phone,
    },
  ];

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-200 pb-12">
      
      {/* 1. DASHBOARD HEADER & "NEW INVESTIGATION" BUTTON */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#172033] dark:text-white tracking-tight">
              Digital Risk Overview
            </h1>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#EFF6FF] dark:bg-blue-950/70 text-[#2563EB] dark:text-blue-300 border border-blue-200 dark:border-blue-800">
              Enterprise Active
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[#64748B] dark:text-slate-300 mt-1">
            Monitor, analyze and manage your organization's digital risk posture across connected assets, domains, and brands.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Prominent "+ New Investigation" Button in Royal Blue */}
          <button
            onClick={() => setActiveTab('scanner')}
            className="btn-hover px-4 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-xs flex items-center gap-2 shadow-sm transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>New Investigation</span>
          </button>

          <button
            onClick={loadDemoThreat}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-[#2563EB] dark:text-blue-300 border border-slate-200 dark:border-slate-700 text-xs font-semibold shadow-xs transition-colors cursor-pointer"
            title="Load ABC Bank Demonstration Threat"
          >
            <Play className="w-3.5 h-3.5 fill-[#2563EB] text-[#2563EB]" />
            <span>Demo Scenario</span>
          </button>

          <button
            onClick={refreshData}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-[#64748B] dark:text-slate-300 border border-slate-200 dark:border-slate-700 text-xs font-semibold shadow-xs transition-colors cursor-pointer"
          >
            <RotateCw className="w-3.5 h-3.5 text-[#2563EB]" />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {/* Labeled Demonstration Intelligence Disclaimer Banner */}
      <div className="p-4 rounded-xl bg-white dark:bg-[#0B1736] border border-blue-200 dark:border-blue-900/60 shadow-xs text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 text-[#172033] dark:text-slate-200">
          <ShieldCheck className="w-4 h-4 text-[#2563EB] shrink-0" />
          <span>
            <strong className="text-[#2563EB] dark:text-blue-400">Demonstration Intelligence Mode:</strong> Initial benchmark cases are clearly labeled sample data for national evaluation. Live investigations run real server-side DNS queries and AI analysis in isolated sandboxes.
          </span>
        </div>
        <button
          onClick={() => setActiveTab('scanner')}
          className="text-xs font-bold text-[#2563EB] hover:underline shrink-0 cursor-pointer self-start sm:self-auto"
        >
          Launch Threat Scanner →
        </button>
      </div>

      {/* 2. DASHBOARD SUMMARY METRIC CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3.5 sm:gap-4">
        {/* Total Investigations */}
        <div className="card-hover p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#0B1736] border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400 flex items-center gap-1.5">
            <FileSearch className="w-3.5 h-3.5 text-[#2563EB]" />
            Total Investigations
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-[#172033] dark:text-white mt-2">
            142
          </div>
          <div className="text-[11px] font-medium text-[#64748B] dark:text-slate-400 mt-1">
            <span className="text-[#2563EB] font-bold">{investigations.length}</span> Active in session
          </div>
        </div>

        {/* Critical Risk Findings */}
        <div className="card-hover p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#0B1736] border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#DC2626] flex items-center gap-1.5">
            <ShieldAlert className="w-3.5 h-3.5 text-[#DC2626]" />
            Critical Threats
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-[#DC2626] mt-2">
            {stats.criticalThreats}
          </div>
          <div className="text-[11px] font-semibold text-[#DC2626] mt-1">
            Immediate sinkhole required
          </div>
        </div>

        {/* High Risk Findings */}
        <div className="card-hover p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#0B1736] border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#F59E0B] flex items-center gap-1.5">
            <AlertTriangle className="w-3.5 h-3.5 text-[#F59E0B]" />
            High Risk Findings
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-[#F59E0B] mt-2">
            {stats.highThreats}
          </div>
          <div className="text-[11px] font-medium text-[#64748B] dark:text-slate-400 mt-1">
            Active vishing / smishing
          </div>
        </div>

        {/* Medium / Low Findings */}
        <div className="card-hover p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#0B1736] border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#3B82F6] flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-[#3B82F6]" />
            Medium / Low Risk
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-[#172033] dark:text-white mt-2">
            84
          </div>
          <div className="text-[11px] font-medium text-[#64748B] dark:text-slate-400 mt-1">
            Under telemetry watch
          </div>
        </div>

        {/* Mitigation Success Rate */}
        <div className="card-hover p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#0B1736] border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#16A34A] flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#16A34A]" />
            Risks Mitigated
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-[#16A34A] mt-2">
            {stats.mitigationRate}%
          </div>
          <div className="text-[11px] font-semibold text-[#16A34A] mt-1">
            {mitigationApplied ? '↑ +9% Contained' : 'Target: 80%+'}
          </div>
        </div>

        {/* Estimated Exposure */}
        <div className="card-hover p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#0B1736] border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400 flex items-center gap-1.5">
            <IndianRupee className="w-3.5 h-3.5 text-[#2563EB]" />
            Estimated Exposure
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-[#172033] dark:text-white mt-2 flex items-baseline gap-0.5">
            <span>₹{stats.estimatedExposure}</span>
            <span className="text-xs font-normal text-[#64748B]">L</span>
          </div>
          <div className="text-[11px] font-medium text-[#64748B] dark:text-slate-400 mt-1">
            {mitigationApplied ? 'Reduced from ₹12.4L' : 'Customer exposure'}
          </div>
        </div>
      </div>

      {/* 3. THREAT INTELLIGENCE HIGHLIGHTS CAROUSEL */}
      <div className="p-5 rounded-2xl bg-white dark:bg-[#0B1736] border border-slate-200 dark:border-slate-800 shadow-xs">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#172033] dark:text-white">
              Investigated Threat Highlights
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#EFF6FF] dark:bg-blue-950/70 text-[#2563EB] dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-bold">
              {highlightIndex + 1} of {highlights.length}
            </span>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={() => setHighlightIndex(prev => (prev === 0 ? highlights.length - 1 : prev - 1))}
              className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-[#64748B] dark:text-slate-300 cursor-pointer transition-colors"
              title="Previous Highlight"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => setHighlightIndex(prev => (prev === highlights.length - 1 ? 0 : prev + 1))}
              className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-[#64748B] dark:text-slate-300 cursor-pointer transition-colors"
              title="Next Highlight"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${highlights[highlightIndex].badgeColor}`}>
                {highlights[highlightIndex].badge}
              </span>
              <span className="text-xs font-semibold text-[#64748B] dark:text-slate-400">
                {highlights[highlightIndex].type}
              </span>
            </div>
            <h3 className="text-sm font-bold text-[#172033] dark:text-white">
              {highlights[highlightIndex].title}
            </h3>
            <p className="text-xs text-[#64748B] dark:text-slate-300 leading-relaxed">
              {highlights[highlightIndex].desc}
            </p>
          </div>

          <button
            onClick={highlights[highlightIndex].action}
            className="btn-hover px-4 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold transition-all shrink-0 cursor-pointer"
          >
            Inspect Technical Evidence →
          </button>
        </div>
      </div>

      {/* 4. INTERACTIVE INFRASTRUCTURE GRAPH & READABLE RISK CHARTS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left: Interactive Infrastructure Relationship Graph (7 cols) */}
        <div className="lg:col-span-7 p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#0B1736] border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
            <div>
              <div className="flex items-center gap-2">
                <Network className="w-4 h-4 text-[#2563EB]" />
                <h3 className="text-base font-bold text-[#172033] dark:text-white">
                  Infrastructure Relationship Graph
                </h3>
              </div>
              <p className="text-xs text-[#64748B] dark:text-slate-400 mt-0.5">
                Click any node to inspect technical attributes, DNS routes, and risk score.
              </p>
            </div>

            <button
              onClick={() => setActiveTab('graph')}
              className="text-xs font-bold text-[#2563EB] hover:underline flex items-center gap-1 cursor-pointer self-start sm:self-auto"
            >
              <span>Full Graph View</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Interactive SVG Network Canvas */}
          <div className="relative h-72 w-full bg-slate-50 dark:bg-slate-900 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 flex items-center justify-center p-3 select-none">
            <svg viewBox="0 0 600 240" className="w-full h-full">
              {/* Connecting Edges */}
              <line x1="75" y1="115" x2="250" y2="80" stroke="#3B82F6" strokeWidth="2" strokeDasharray="4 4" opacity="0.8" />
              <line x1="160" y1="185" x2="250" y2="80" stroke="#F59E0B" strokeWidth="2" strokeDasharray="4 4" opacity="0.8" />
              <line x1="250" y1="80" x2="390" y2="75" stroke="#DC2626" strokeWidth="2.5" />
              <line x1="390" y1="75" x2="410" y2="180" stroke="#2563EB" strokeWidth="2" />
              <line x1="250" y1="80" x2="525" y2="120" stroke="#DC2626" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.6" />
              <line x1="410" y1="180" x2="525" y2="120" stroke="#16A34A" strokeWidth="2" />

              {/* Edge Badges / Labels */}
              <text x="155" y="88" fill="#64748B" fontSize="8" fontFamily="sans-serif" textAnchor="middle">SMS Lure</text>
              <text x="185" y="145" fill="#D97706" fontSize="8" fontFamily="sans-serif" textAnchor="middle">VoIP Redirect</text>
              <text x="320" y="65" fill="#DC2626" fontSize="8" fontFamily="sans-serif" textAnchor="middle">DNS A-Record</text>
              <text x="415" y="130" fill="#2563EB" fontSize="8" fontFamily="sans-serif" textAnchor="middle">BGP Route</text>

              {/* Render Interactive Nodes */}
              {graphNodes.map((n) => {
                const isSelected = selectedGraphNode.id === n.id;
                return (
                  <g 
                    key={n.id}
                    className="cursor-pointer group"
                    onClick={() => setSelectedGraphNode({
                      id: n.id,
                      label: n.label,
                      type: n.type,
                      risk: n.risk,
                      details: n.details,
                      role: n.role
                    })}
                  >
                    {/* Ring for critical nodes */}
                    {n.risk >= 80 && (
                      <circle 
                        cx={n.cx} 
                        cy={n.cy} 
                        r="26" 
                        fill="transparent" 
                        stroke={n.color} 
                        strokeWidth="1.5" 
                        opacity="0.3"
                      />
                    )}

                    {/* Outer Ring */}
                    <circle 
                      cx={n.cx} 
                      cy={n.cy} 
                      r={isSelected ? "24" : "20"} 
                      fill="#FFFFFF" 
                      stroke={isSelected ? "#2563EB" : n.color} 
                      strokeWidth={isSelected ? "3" : "2"}
                      className="transition-all duration-200"
                    />

                    {/* Node Core */}
                    <circle 
                      cx={n.cx} 
                      cy={n.cy} 
                      r="15" 
                      fill={n.color} 
                      opacity="0.15"
                    />

                    {/* Node Label Top */}
                    <text 
                      x={n.cx} 
                      y={n.cy + 4} 
                      fill={n.color} 
                      fontSize="9" 
                      fontWeight="bold" 
                      textAnchor="middle"
                      fontFamily="sans-serif"
                    >
                      {n.risk}
                    </text>

                    {/* Node Title Text Below */}
                    <text 
                      x={n.cx} 
                      y={n.cy + 33} 
                      fill="#172033" 
                      fontSize="9" 
                      fontWeight={isSelected ? "bold" : "normal"} 
                      textAnchor="middle"
                      className="dark:fill-slate-200 font-sans"
                    >
                      {n.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Interactive Selected Node Telemetry Callout */}
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <span className="font-bold text-[#172033] dark:text-white">{selectedGraphNode.label}</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-blue-50 dark:bg-blue-950/70 text-[#2563EB] dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-medium">
                  {selectedGraphNode.type}
                </span>
                <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                  selectedGraphNode.risk >= 80 ? 'bg-red-50 text-[#DC2626] border border-red-200' : 'bg-emerald-50 text-[#16A34A] border border-emerald-200'
                }`}>
                  Score {selectedGraphNode.risk}/100
                </span>
              </div>
              <p className="text-[#64748B] dark:text-slate-300 text-[11px] leading-relaxed">
                {selectedGraphNode.details}
              </p>
            </div>

            <button
              onClick={() => setActiveTab('scanner')}
              className="px-3 py-1.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold shrink-0 cursor-pointer transition-colors"
            >
              Analyze in Scanner →
            </button>
          </div>
        </div>

        {/* Right: Risk Distribution Chart & 7-Day Trend (5 cols) */}
        <div className="lg:col-span-5 space-y-6">

          {/* Threat Distribution Donut */}
          <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#0B1736] border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-slate-800">
              <div>
                <h3 className="text-base font-bold text-[#172033] dark:text-white">
                  Risk Distribution by Vector
                </h3>
                <p className="text-xs text-[#64748B] dark:text-slate-400 mt-0.5">
                  142 investigated cyber findings
                </p>
              </div>
              {hoveredCat && (
                <span className="text-xs font-bold text-[#2563EB]">
                  {hoveredCat.name}: <strong>{hoveredCat.pct}%</strong>
                </span>
              )}
            </div>

            {/* SVG Donut Visualizer with Center Readout */}
            <div className="relative flex items-center justify-center py-2">
              <svg width="180" height="180" viewBox="0 0 180 180" className="transform -rotate-90">
                {(() => {
                  let accumulatedPercent = 0;
                  const radius = 68;
                  const circumference = 2 * Math.PI * radius;

                  return categories.map((cat) => {
                    const strokeDasharray = `${(cat.pct / 100) * circumference} ${circumference}`;
                    const strokeDashoffset = -((accumulatedPercent / 100) * circumference);
                    accumulatedPercent += cat.pct;

                    return (
                      <circle
                        key={cat.name}
                        cx="90"
                        cy="90"
                        r={radius}
                        fill="transparent"
                        stroke={cat.color}
                        strokeWidth="20"
                        strokeDasharray={strokeDasharray}
                        strokeDashoffset={strokeDashoffset}
                        className="transition-all duration-200 hover:opacity-80 cursor-pointer"
                        onMouseEnter={() => setHoveredCat(cat)}
                        onMouseLeave={() => setHoveredCat(null)}
                      />
                    );
                  });
                })()}
              </svg>

              {/* Center Readout in Donut */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
                <span className="text-2xl font-extrabold text-[#172033] dark:text-white">
                  {hoveredCat ? `${hoveredCat.pct}%` : '142'}
                </span>
                <span className="text-[10px] uppercase font-bold text-[#64748B] dark:text-slate-400 -mt-0.5">
                  {hoveredCat ? hoveredCat.name.split(' ')[0] : 'Total Threats'}
                </span>
              </div>
            </div>

            {/* Legend List */}
            <div className="grid grid-cols-2 gap-2 text-xs pt-1">
              {categories.map((c) => (
                <div 
                  key={c.name}
                  onMouseEnter={() => setHoveredCat(c)}
                  onMouseLeave={() => setHoveredCat(null)}
                  className="flex items-center justify-between p-1.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: c.color }} />
                    <span className="text-[#64748B] dark:text-slate-300 truncate text-[11px]">{c.name}</span>
                  </div>
                  <span className="text-[#172033] dark:text-slate-200 font-semibold text-[11px]">{c.pct}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* 7-Day Digital Risk Trend Mini Chart */}
          <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#0B1736] border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-[#172033] dark:text-white">
                  7-Day Digital Risk Trend
                </h3>
                <p className="text-[11px] text-[#64748B] dark:text-slate-400">
                  Daily threat volume & risk velocity
                </p>
              </div>

              {hoveredTrend && (
                <div className="text-[11px] px-2 py-0.5 rounded bg-blue-50 text-[#2563EB] border border-blue-200 font-bold">
                  {hoveredTrend.day}: Score {hoveredTrend.score}
                </div>
              )}
            </div>

            {/* SVG Trend Line */}
            <div className="relative h-32 w-full pt-2">
              <svg viewBox="0 0 400 120" className="w-full h-full overflow-visible">
                {/* Gridlines */}
                <line x1="0" y1="20" x2="400" y2="20" stroke="#E2E8F0" strokeDasharray="3 3" />
                <line x1="0" y1="60" x2="400" y2="60" stroke="#E2E8F0" strokeDasharray="3 3" />
                <line x1="0" y1="100" x2="400" y2="100" stroke="#E2E8F0" strokeDasharray="3 3" />

                <defs>
                  <linearGradient id="blueTrendGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2563EB" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#2563EB" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {(() => {
                  const points = trendDays.map((d, i) => {
                    const x = (i / (trendDays.length - 1)) * 380 + 10;
                    const y = 110 - (d.score / 100) * 90;
                    return { x, y, d };
                  });

                  const pathString = points.reduce((acc, pt, i) => {
                    return i === 0 ? `M ${pt.x} ${pt.y}` : `${acc} L ${pt.x} ${pt.y}`;
                  }, '');

                  const areaString = `${pathString} L ${points[points.length - 1].x} 115 L ${points[0].x} 115 Z`;

                  return (
                    <>
                      <path d={areaString} fill="url(#blueTrendGrad)" />
                      <path d={pathString} fill="none" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                      {points.map((pt, i) => (
                        <g key={i} className="cursor-pointer" onMouseEnter={() => setHoveredTrend(pt.d)} onMouseLeave={() => setHoveredTrend(null)}>
                          <circle cx={pt.x} cy={pt.y} r="4" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2" className="hover:scale-150 transition-transform" />
                          <text x={pt.x} y="118" textAnchor="middle" fill="#64748B" fontSize="8">
                            {pt.d.day}
                          </text>
                        </g>
                      ))}
                    </>
                  );
                })()}
              </svg>
            </div>
          </div>

        </div>
      </div>

      {/* 5. RECENT INVESTIGATIONS & LATEST INVESTIGATION ACTIVITY */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

        {/* Left: Recent Investigations Table (8 cols) */}
        <div className="lg:col-span-8 p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#0B1736] border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-slate-800">
            <div>
              <h3 className="text-base font-bold text-[#172033] dark:text-white">
                Recent Technical Investigations
              </h3>
              <p className="text-xs text-[#64748B] dark:text-slate-400 mt-0.5">
                Technical records of analyzed URLs, SMS lures, and reported phone numbers
              </p>
            </div>

            <button
              onClick={() => setActiveTab('scanner')}
              className="text-xs font-bold text-[#2563EB] hover:underline cursor-pointer"
            >
              Open Threat Scanner →
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-slate-900 text-[#64748B] dark:text-slate-400 font-semibold uppercase text-[10px] tracking-wider border-b border-slate-200 dark:border-slate-800">
                <tr>
                  <th className="py-2.5 px-3">Case ID</th>
                  <th className="py-2.5 px-3">Type</th>
                  <th className="py-2.5 px-3">Investigated Host / Domain</th>
                  <th className="py-2.5 px-3 text-center">Risk Score</th>
                  <th className="py-2.5 px-3">Severity</th>
                  <th className="py-2.5 px-3 text-right">Evidence Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80 font-sans">
                {investigations.map((inv) => (
                  <tr key={inv.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors">
                    <td className="py-3 px-3 font-mono font-bold text-[#2563EB]">
                      {inv.id}
                    </td>

                    <td className="py-3 px-3 font-semibold uppercase text-[10px] text-[#64748B] dark:text-slate-400">
                      {inv.type}
                    </td>

                    <td className="py-3 px-3">
                      <div className="font-mono text-xs font-semibold text-[#172033] dark:text-white truncate max-w-[220px]">
                        {inv.infrastructure.hostname}
                      </div>
                      <div className="text-[10px] text-[#64748B] dark:text-slate-400">
                        ASN: {inv.infrastructure.asn.number} ({inv.infrastructure.asn.country})
                      </div>
                    </td>

                    <td className="py-3 px-3 text-center">
                      <span className={`px-2 py-0.5 rounded-md font-bold text-[11px] inline-block ${
                        inv.riskScore >= 80 ? 'bg-red-50 text-[#DC2626] border border-red-200' :
                        inv.riskScore >= 60 ? 'bg-amber-50 text-[#F59E0B] border border-amber-200' :
                        inv.riskScore >= 30 ? 'bg-blue-50 text-[#2563EB] border border-blue-200' :
                        'bg-emerald-50 text-[#16A34A] border border-emerald-200'
                      }`}>
                        {inv.riskScore}
                      </span>
                    </td>

                    <td className="py-3 px-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                        inv.severity === 'CRITICAL' ? 'bg-red-50 text-[#DC2626]' :
                        inv.severity === 'HIGH' ? 'bg-amber-50 text-[#F59E0B]' :
                        inv.severity === 'MEDIUM' ? 'bg-blue-50 text-[#2563EB]' :
                        'bg-emerald-50 text-[#16A34A]'
                      }`}>
                        {inv.severity}
                      </span>
                    </td>

                    <td className="py-3 px-3 text-right">
                      <button
                        onClick={() => {
                          setActiveInvestigation(inv);
                          setActiveTab('scanner');
                        }}
                        className="btn-hover px-2.5 py-1 rounded-lg bg-[#EFF6FF] dark:bg-blue-950/60 hover:bg-blue-100 dark:hover:bg-blue-900/40 text-[#2563EB] dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-semibold text-xs cursor-pointer transition-colors"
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

        {/* Right: Latest Investigation Activity (4 cols) */}
        <div className="lg:col-span-4 p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#0B1736] border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-slate-800">
            <div>
              <h3 className="text-base font-bold text-[#172033] dark:text-white flex items-center gap-2">
                <Activity className="w-4 h-4 text-[#2563EB]" />
                Latest Investigation Activity
              </h3>
              <p className="text-xs text-[#64748B] dark:text-slate-400 mt-0.5">
                Real-time security telemetry stream
              </p>
            </div>
          </div>

          <div className="space-y-3.5">
            {activities.map((act) => {
              const Icon = act.icon;
              return (
                <div key={act.id} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-[#EFF6FF] dark:bg-blue-950/80 border border-blue-200 dark:border-blue-800 text-[#2563EB] shrink-0 mt-0.5">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1 space-y-0.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#172033] dark:text-white">
                        {act.title}
                      </span>
                      <span className="text-[10px] text-[#64748B] dark:text-slate-400">
                        {act.time}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#64748B] dark:text-slate-300 leading-snug">
                      {act.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-2">
            <button
              onClick={() => setActiveTab('alerts')}
              className="w-full py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-300 hover:bg-slate-50 dark:hover:bg-slate-800/40 text-xs font-bold text-[#2563EB] dark:text-blue-400 text-center transition-colors cursor-pointer"
            >
              View Full Incident & Audit Logs →
            </button>
          </div>
        </div>

      </div>

    </div>
  );
};
