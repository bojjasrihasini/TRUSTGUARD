import React from 'react';
import { 
  Shield, 
  ArrowRight, 
  Play, 
  Radar, 
  Network, 
  GitFork, 
  CheckCircle2, 
  Lock, 
  ChevronRight,
  TrendingDown,
  Building,
  UserX,
  Link,
  Globe,
  Smartphone
} from 'lucide-react';
import { useRisk } from '../context/RiskContext';

export const LandingView: React.FC = () => {
  const { setActiveTab, loadDemoThreat, setPresentationMode } = useRisk();

  return (
    <div className="space-y-16 pb-16 animate-in fade-in duration-300">
      
      {/* HERO SECTION */}
      <section className="relative pt-4 sm:pt-10 pb-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Hero Content */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EFF6FF] dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 text-[#2563EB] dark:text-blue-300 text-xs font-semibold">
              <Shield className="w-3.5 h-3.5 text-[#2563EB]" />
              <span>Enterprise Cyber Threat Intelligence & Protection</span>
            </div>

            {/* Main Headline */}
            <div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#172033] dark:text-white tracking-tight leading-[1.1]">
                TRUSTGRAPH <span className="text-[#2563EB]">360</span>
              </h1>
              <p className="text-2xl sm:text-3xl font-bold text-[#64748B] dark:text-slate-300 mt-2">
                AI-Powered Digital Risk Protection
              </p>
            </div>

            {/* Supporting Text */}
            <p className="text-base sm:text-lg text-[#64748B] dark:text-slate-300 max-w-2xl leading-relaxed">
              Detect digital threats, understand connected risks, predict attack paths, and reduce organizational exposure with AI-powered risk intelligence.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => setActiveTab('dashboard')}
                className="btn-hover flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-sm shadow-md transition-all duration-200 cursor-pointer"
              >
                <span>Explore Platform</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </button>

              <button
                onClick={loadDemoThreat}
                className="btn-hover flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-[#2563EB] dark:text-blue-300 border border-slate-200 dark:border-slate-700 font-bold text-sm shadow-xs transition-all duration-200 cursor-pointer"
              >
                <Play className="w-4 h-4 fill-[#2563EB] text-[#2563EB]" />
                <span>View Demo</span>
              </button>

              <button
                onClick={() => setPresentationMode(true)}
                className="px-4 py-3.5 text-xs font-semibold text-[#64748B] hover:text-[#2563EB] dark:text-slate-400 dark:hover:text-blue-300 cursor-pointer underline underline-offset-4"
              >
                National Hackathon Pitch Walkthrough →
              </button>
            </div>

            {/* Trust Badges */}
            <div className="pt-4 flex flex-wrap items-center gap-6 text-xs text-[#64748B] dark:text-slate-400">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#16A34A]" />
                <span className="font-semibold text-[#172033] dark:text-slate-200">DNS & Infrastructure Correlation</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#16A34A]" />
                <span className="font-semibold text-[#172033] dark:text-slate-200">Explainable Risk Scoring (0–100)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#16A34A]" />
                <span className="font-semibold text-[#172033] dark:text-slate-200">Verified Risk Reduction</span>
              </div>
            </div>
          </div>

          {/* Right Hero Visual: 5-Node Animated Digital Risk Graph */}
          <div className="lg:col-span-5 relative">
            <div className="p-6 rounded-2xl bg-white dark:bg-[#0B1736] border border-slate-200 dark:border-slate-800 shadow-xl relative overflow-hidden">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#DC2626] animate-pulse" />
                  <span className="text-xs font-bold uppercase tracking-wider text-[#172033] dark:text-slate-200">
                    Digital Risk Graph
                  </span>
                </div>
                <span className="text-[11px] font-mono font-bold text-[#DC2626] bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-800 px-2.5 py-0.5 rounded-md">
                  Risk: 94/100 · Critical
                </span>
              </div>

              {/* The 5 Node Risk Progression Visual */}
              <div className="py-5 space-y-3 relative">
                
                {/* 1. Brand */}
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#2563EB] text-white flex items-center justify-center font-bold text-xs shadow-xs">
                      <Building className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-[#172033] dark:text-white">ABC Bank Official</div>
                      <div className="text-[10px] text-[#64748B] dark:text-slate-400">Brand Target · abcbank.com</div>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-[#16A34A] bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 px-2 py-0.5 rounded">
                    SAFE
                  </span>
                </div>

                {/* Connection line 1 */}
                <div className="h-3 border-l-2 border-dashed border-[#3B82F6] ml-7 relative">
                  <span className="absolute -top-1 left-2 text-[9px] text-[#2563EB] font-medium bg-white dark:bg-[#0B1736] px-1">
                    96% name impersonation
                  </span>
                </div>

                {/* 2. Fake Profile */}
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-orange-100 text-[#F59E0B] dark:bg-orange-950/70 flex items-center justify-center font-bold text-xs">
                      <UserX className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-[#172033] dark:text-white">@ABC_Bank_Helpdesk</div>
                      <div className="text-[10px] text-[#64748B] dark:text-slate-400">Fake Profile · Social Media Lure</div>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-[#F59E0B] bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 px-2 py-0.5 rounded">
                    WARNING
                  </span>
                </div>

                {/* Connection line 2 */}
                <div className="h-3 border-l-2 border-dashed border-[#F59E0B] ml-7 relative">
                  <span className="absolute -top-1 left-2 text-[9px] text-[#64748B] dark:text-slate-400 bg-white dark:bg-[#0B1736] px-1">
                    Bio link shortener redirect
                  </span>
                </div>

                {/* 3. Suspicious URL */}
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-amber-100 text-[#F59E0B] dark:bg-amber-950/70 flex items-center justify-center font-bold text-xs">
                      <Link className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-[#172033] dark:text-white">abcbank-verify.live</div>
                      <div className="text-[10px] text-[#64748B] dark:text-slate-400">Suspicious URL · Unverified Registrar</div>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-[#F59E0B] bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 px-2 py-0.5 rounded">
                    HIGH RISK
                  </span>
                </div>

                {/* Connection line 3 */}
                <div className="h-3 border-l-2 border-dashed border-[#DC2626] ml-7 relative">
                  <span className="absolute -top-1 left-2 text-[9px] text-[#DC2626] font-medium bg-white dark:bg-[#0B1736] px-1">
                    Hosts cloned credential portal
                  </span>
                </div>

                {/* 4. Fake Website */}
                <div className="p-3 rounded-xl bg-red-50/50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/60 flex items-center justify-between transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#DC2626] text-white flex items-center justify-center font-bold text-xs">
                      <Globe className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-[#172033] dark:text-white">Cloned Net-Banking Portal</div>
                      <div className="text-[10px] text-[#DC2626] dark:text-red-400 font-medium">Fake Website · OTP Harvester</div>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-[#DC2626] bg-red-100 dark:bg-red-950 border border-red-300 dark:border-red-800 px-2 py-0.5 rounded">
                    CRITICAL
                  </span>
                </div>

                {/* Connection line 4 */}
                <div className="h-3 border-l-2 border-dashed border-[#DC2626] ml-7 relative">
                  <span className="absolute -top-1 left-2 text-[9px] text-[#64748B] dark:text-slate-400 bg-white dark:bg-[#0B1736] px-1">
                    Pushes unauthorized APK update
                  </span>
                </div>

                {/* 5. Suspicious App */}
                <div className="p-3 rounded-xl bg-red-50/50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/60 flex items-center justify-between transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#DC2626] text-white flex items-center justify-center font-bold text-xs">
                      <Smartphone className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-[#172033] dark:text-white">ABC_SecurePay_v2.apk</div>
                      <div className="text-[10px] text-[#DC2626] dark:text-red-400 font-medium">Suspicious App · SMS Interceptor</div>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-[#DC2626] bg-red-100 dark:bg-red-950 border border-red-300 dark:border-red-800 px-2 py-0.5 rounded">
                    CRITICAL
                  </span>
                </div>

              </div>

              {/* Bottom Card Action */}
              <button
                onClick={() => setActiveTab('graph')}
                className="w-full py-2.5 rounded-xl bg-[#EFF6FF] dark:bg-blue-950/50 hover:bg-blue-100 dark:hover:bg-blue-900/40 text-[#2563EB] dark:text-blue-300 border border-blue-200 dark:border-blue-800 text-xs font-bold transition-colors flex items-center justify-center gap-1.5 cursor-pointer mt-2"
              >
                <span>Open Interactive Risk Graph (21 Entities)</span>
                <ChevronRight className="w-3.5 h-3.5 text-[#2563EB]" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CORE CAPABILITIES GRID */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#172033] dark:text-white tracking-tight">
            Comprehensive Digital Risk Protection
          </h2>
          <p className="text-sm text-[#64748B] dark:text-slate-300">
            TrustGraph 360 goes beyond isolated indicators: it connects coordinated syndicates, models the attack chain, and validates real-time risk reduction.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Card 1 */}
          <div 
            onClick={() => setActiveTab('scanner')}
            className="card-hover p-6 rounded-2xl bg-white dark:bg-[#0B1736] border border-slate-200 dark:border-slate-800 cursor-pointer space-y-3"
          >
            <div className="w-12 h-12 rounded-xl bg-[#EFF6FF] dark:bg-blue-950 text-[#2563EB] flex items-center justify-center">
              <Radar className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-[#172033] dark:text-white">
              01. Threat Scanner
            </h3>
            <p className="text-xs text-[#64748B] dark:text-slate-400 leading-relaxed">
              Analyze suspicious URLs, SMS lures, and reported phone numbers with live server-side DNS queries and explainable 0–100 risk scoring.
            </p>
            <span className="text-xs font-bold text-[#2563EB] flex items-center gap-1 pt-1">
              Launch Threat Scanner →
            </span>
          </div>

          {/* Card 2 */}
          <div 
            onClick={() => setActiveTab('graph')}
            className="card-hover p-6 rounded-2xl bg-white dark:bg-[#0B1736] border border-slate-200 dark:border-slate-800 cursor-pointer space-y-3"
          >
            <div className="w-12 h-12 rounded-xl bg-[#EFF6FF] dark:bg-blue-950 text-[#2563EB] flex items-center justify-center">
              <Network className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-[#172033] dark:text-white">
              02. Digital Risk Graph
            </h3>
            <p className="text-xs text-[#64748B] dark:text-slate-400 leading-relaxed">
              Visualize infrastructure connections between fake profiles, bulletproof hosts, nameservers, and impersonated brands.
            </p>
            <span className="text-xs font-bold text-[#2563EB] flex items-center gap-1 pt-1">
              Explore Risk Graph →
            </span>
          </div>

          {/* Card 3 */}
          <div 
            onClick={() => setActiveTab('simulator')}
            className="card-hover p-6 rounded-2xl bg-white dark:bg-[#0B1736] border border-slate-200 dark:border-slate-800 cursor-pointer space-y-3"
          >
            <div className="w-12 h-12 rounded-xl bg-[#EFF6FF] dark:bg-blue-950 text-[#2563EB] flex items-center justify-center">
              <GitFork className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-[#172033] dark:text-white">
              03. Attack Path Simulator
            </h3>
            <p className="text-xs text-[#64748B] dark:text-slate-400 leading-relaxed">
              Simulate fraud trajectories across T+0h to T+72h comparing unmitigated damage against proactive defense interventions.
            </p>
            <span className="text-xs font-bold text-[#2563EB] flex items-center gap-1 pt-1">
              Run Attack Simulator →
            </span>
          </div>

          {/* Card 4 */}
          <div 
            onClick={() => setActiveTab('management')}
            className="card-hover p-6 rounded-2xl bg-white dark:bg-[#0B1736] border border-slate-200 dark:border-slate-800 cursor-pointer space-y-3"
          >
            <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-[#16A34A] flex items-center justify-center">
              <TrendingDown className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-[#172033] dark:text-white">
              04. Risk Management Engine
            </h3>
            <p className="text-xs text-[#64748B] dark:text-slate-400 leading-relaxed">
              Execute domain takedowns, DNS sinkholing, and automated abuse reports with verified reduction from 94/100 to 28/100.
            </p>
            <span className="text-xs font-bold text-[#16A34A] flex items-center gap-1 pt-1">
              Inspect Mitigation Engine →
            </span>
          </div>
        </div>
      </section>

      {/* QUICK DEMO BANNER */}
      <section className="p-8 rounded-2xl bg-[#0B1736] text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 border border-blue-900/60">
        <div className="space-y-1">
          <h3 className="text-xl font-extrabold tracking-tight">
            Ready to evaluate the ABC Bank live demo scenario?
          </h3>
          <p className="text-sm text-slate-300 max-w-xl">
            Load the flagship impersonation attack, evaluate technical DNS evidence, test the interactive graph, and apply defensive mitigation.
          </p>
        </div>

        <button
          onClick={loadDemoThreat}
          className="btn-hover px-6 py-3 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-sm shadow-md transition-all shrink-0 cursor-pointer"
        >
          Load Demo Threat Scenario
        </button>
      </section>

    </div>
  );
};
