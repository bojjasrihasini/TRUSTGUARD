import React from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  BarChart3, 
  Activity, 
  ShieldCheck, 
  Calendar, 
  Layers
} from 'lucide-react';
import { useRisk } from '../context/RiskContext';

export const AnalyticsView: React.FC = () => {
  const { stats, mitigationApplied } = useRisk();

  const timelineData = [
    { day: 'Day 1', threats: 42, score: 68 },
    { day: 'Day 5', threats: 58, score: 72 },
    { day: 'Day 10', threats: 76, score: 75 },
    { day: 'Day 15', threats: 91, score: 81 },
    { day: 'Day 20', threats: 110, score: 88 },
    { day: 'Day 25', threats: 122, score: 94 },
    { day: 'Today', threats: 127, score: mitigationApplied ? 28 : 94 },
  ];

  const categoryCounts = [
    { name: 'Brand Impersonation', count: 38, pct: 30, color: 'bg-blue-600' },
    { name: 'Credential Phishing', count: 32, pct: 25, color: 'bg-blue-500' },
    { name: 'Malware & Rogue APKs', count: 24, pct: 19, color: 'bg-purple-600' },
    { name: 'Scam Social Networks', count: 18, pct: 14, color: 'bg-amber-500' },
    { name: 'Domain Squatting', count: 15, pct: 12, color: 'bg-red-500' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200/80 dark:border-slate-800">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Analytics & Threat Intelligence
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Historical threat growth velocity, attack surfaces distribution, and post-mitigation trajectory.
          </p>
        </div>

        <div className="p-2.5 rounded-xl bg-white dark:bg-[#0B1736] border border-slate-200 dark:border-slate-800 flex items-center gap-2 text-xs shadow-xs">
          <span className="text-slate-500">Current Posture:</span>
          <span className={`font-mono font-bold ${mitigationApplied ? 'text-emerald-600' : 'text-red-600'}`}>
            {mitigationApplied ? 'LOW (DEFENDED)' : 'HIGH RISK'}
          </span>
          <span className="text-slate-300">·</span>
          <span className="flex items-center gap-1 font-semibold text-slate-700 dark:text-slate-300">
            {mitigationApplied ? (
              <>
                <TrendingDown className="w-3.5 h-3.5 text-emerald-600" />
                <span className="text-emerald-600 font-bold">-70% Risk Delta</span>
              </>
            ) : (
              <>
                <TrendingUp className="w-3.5 h-3.5 text-red-600" />
                <span className="text-red-600 font-bold">+18% Surge</span>
              </>
            )}
          </span>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-[#0B1736] border border-slate-200 dark:border-slate-800 shadow-xs space-y-1">
          <span className="text-xs uppercase font-bold tracking-wider text-slate-500 block">
            30-Day Threat Growth
          </span>
          <div className="text-2xl font-extrabold font-mono text-slate-900 dark:text-white">
            +85 New Vectors
          </div>
          <span className="text-[11px] text-slate-500 block">Surge in cloned customer portals</span>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-[#0B1736] border border-slate-200 dark:border-slate-800 shadow-xs space-y-1">
          <span className="text-xs uppercase font-bold tracking-wider text-slate-500 block">
            Mitigation Success Rate
          </span>
          <div className="text-2xl font-extrabold font-mono text-emerald-600">
            {stats.mitigationRate}%
          </div>
          <span className="text-[11px] text-emerald-600 font-semibold block">
            {mitigationApplied ? 'Target exceeded (82%)' : 'Industry benchmark: 65%'}
          </span>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-[#0B1736] border border-slate-200 dark:border-slate-800 shadow-xs space-y-1">
          <span className="text-xs uppercase font-bold tracking-wider text-slate-500 block">
            Mean Time to Mitigate
          </span>
          <div className="text-2xl font-extrabold font-mono text-blue-600">
            1.8 Hours
          </div>
          <span className="text-[11px] text-slate-500 block">Automated abuse API dispatch</span>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-[#0B1736] border border-slate-200 dark:border-slate-800 shadow-xs space-y-1">
          <span className="text-xs uppercase font-bold tracking-wider text-slate-500 block">
            Preserved Customer Balances
          </span>
          <div className="text-2xl font-extrabold font-mono text-slate-900 dark:text-white">
            ₹10.3 Lakhs
          </div>
          <span className="text-[11px] text-slate-500 block">Financial fraud prevented</span>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left: Dual Bar Chart */}
        <div className="lg:col-span-7 p-6 rounded-2xl bg-white dark:bg-[#0B1736] border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Threat Velocity & Risk Trajectory
              </h3>
              <p className="text-xs text-slate-500">Progression from discovery to resolution</p>
            </div>

            <div className="flex items-center gap-3 text-[10px] font-mono font-bold">
              <span className="flex items-center gap-1.5 text-blue-600">
                <span className="w-2.5 h-2.5 rounded bg-blue-600" /> Threats
              </span>
              <span className="flex items-center gap-1.5 text-red-600">
                <span className="w-2.5 h-2.5 rounded bg-red-600" /> Risk Score
              </span>
            </div>
          </div>

          <div className="h-60 w-full pt-4">
            <div className="h-full w-full flex items-end justify-between gap-3 px-2 pb-6 border-b border-slate-200 dark:border-slate-800">
              {timelineData.map((pt, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <div className="text-[10px] font-mono font-bold text-slate-700 dark:text-slate-300">
                    {pt.threats}
                  </div>

                  <div className="w-full flex items-end justify-center gap-1.5 h-40">
                    <div 
                      className="w-1/2 bg-blue-600 rounded-t transition-all" 
                      style={{ height: `${(pt.threats / 130) * 100}%` }} 
                    />
                    <div 
                      className={`w-1/2 rounded-t transition-all ${
                        pt.score <= 30 ? 'bg-emerald-500' : 'bg-red-500'
                      }`} 
                      style={{ height: `${(pt.score / 100) * 100}%` }} 
                    />
                  </div>

                  <span className="text-[10px] font-mono text-slate-500 mt-2">
                    {pt.day}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Category Distribution */}
        <div className="lg:col-span-5 p-6 rounded-2xl bg-white dark:bg-[#0B1736] border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Threat Category Distribution
            </h3>
            <p className="text-xs text-slate-500">Breakdown of 127 total monitored assets</p>
          </div>

          <div className="space-y-3 pt-2">
            {categoryCounts.map((cat) => (
              <div key={cat.name} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-700 dark:text-slate-300 font-medium">{cat.name}</span>
                  <div className="font-mono text-slate-500">
                    <strong className="text-slate-900 dark:text-white">{cat.count}</strong> ({cat.pct}%)
                  </div>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div className={`${cat.color} h-full rounded-full`} style={{ width: `${cat.pct}%` }} />
                </div>
              </div>
            ))}
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400 mt-4 leading-relaxed">
            <strong className="text-slate-900 dark:text-white block mb-0.5">Key Intelligence Takeaway:</strong>
            Brand impersonation and credential phishing represent 55% of all active vectors targeting corporate assets.
          </div>
        </div>

      </div>

    </div>
  );
};
