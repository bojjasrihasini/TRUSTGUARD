import React, { useState } from 'react';
import { 
  ShieldCheck, 
  TrendingDown, 
  CheckCircle2, 
} from 'lucide-react';
import { useRisk } from '../context/RiskContext';
import { DigitalThreat } from '../types/risk';

export const RiskManagementView: React.FC = () => {
  const { 
    threats, 
    selectedThreat, 
    setSelectedThreatById, 
    mitigationApplied, 
    applyMitigation, 
    setActiveTab 
  } = useRisk();

  const [selectedCell, setSelectedCell] = useState<{ prob: number; imp: number } | null>({ prob: 5, imp: 5 });
  const [inspectedThreat, setInspectedThreat] = useState<DigitalThreat | null>(selectedThreat);

  // 5x5 Matrix labels
  const probLabels = ['Very Low', 'Low', 'Medium', 'High', 'Very High']; // 1 to 5
  const impactLabels = ['Negligible', 'Minor', 'Moderate', 'Major', 'Critical']; // 1 to 5

  const getCellSeverity = (prob: number, imp: number): 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL' => {
    const score = prob * imp;
    if (score >= 16) return 'CRITICAL';
    if (score >= 10) return 'HIGH';
    if (score >= 5) return 'MEDIUM';
    return 'LOW';
  };

  const getCellColor = (prob: number, imp: number, isSelected: boolean) => {
    const severity = getCellSeverity(prob, imp);
    const border = isSelected ? 'ring-2 ring-[#2563EB] z-10' : 'border-slate-200 dark:border-slate-800';
    
    switch (severity) {
      case 'CRITICAL':
        return `bg-red-50 dark:bg-red-950/40 text-[#DC2626] hover:bg-red-100 ${border}`;
      case 'HIGH':
        return `bg-amber-50 dark:bg-amber-950/40 text-[#F59E0B] hover:bg-amber-100 ${border}`;
      case 'MEDIUM':
        return `bg-blue-50 dark:bg-blue-950/40 text-[#2563EB] hover:bg-blue-100 ${border}`;
      case 'LOW':
        return `bg-emerald-50 dark:bg-emerald-950/40 text-[#16A34A] hover:bg-emerald-100 ${border}`;
    }
  };

  const getThreatsInCell = (prob: number, imp: number) => {
    return threats.filter(t => {
      if (t.id === 'T-ABC-01' && mitigationApplied) {
        return prob === 2 && imp === 2;
      }
      return t.matrixPosition.probabilityRank === prob && t.matrixPosition.impactRank === imp;
    });
  };

  const activeThreatsInCell = selectedCell ? getThreatsInCell(selectedCell.prob, selectedCell.imp) : [];

  return (
    <div className="space-y-8 animate-in fade-in duration-200 pb-12">
      
      {/* 1. HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#172033] dark:text-white tracking-tight">
              Risk Management
            </h1>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#EFF6FF] dark:bg-blue-950/70 text-[#2563EB] dark:text-blue-300 border border-blue-200 dark:border-blue-800">
              5 × 5 Prioritization
            </span>
          </div>
          <p className="text-sm text-[#64748B] dark:text-slate-400 mt-1">
            Assess, prioritize and reduce digital exposure through proactive mitigation workflows.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {!mitigationApplied ? (
            <button
              onClick={() => applyMitigation()}
              className="btn-hover flex items-center gap-2 px-4 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold shadow-xs cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Apply Defensive Mitigation</span>
            </button>
          ) : (
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 text-[#16A34A] border border-emerald-200 text-xs font-bold">
              <CheckCircle2 className="w-4 h-4 text-[#16A34A]" />
              <span>Mitigation Active (28/100)</span>
            </div>
          )}
        </div>
      </div>

      {/* 2. BEFORE / AFTER RISK COMPONENT */}
      <div className="p-6 rounded-2xl bg-white dark:bg-[#0B1736] border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
            Measurable Risk Reduction Metric
          </span>
          <span className="text-xs font-bold text-[#16A34A] flex items-center gap-1">
            <CheckCircle2 className="w-4 h-4" />
            <span>AI Verified Outcome</span>
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          {/* BEFORE */}
          <div className="p-5 rounded-2xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 text-center space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#DC2626] font-mono">
              BEFORE MITIGATION
            </span>
            <div className="text-4xl font-extrabold font-mono text-[#DC2626]">
              94
            </div>
            <span className="text-xs font-extrabold text-[#DC2626]">
              CRITICAL
            </span>
            <div className="text-[11px] text-[#64748B] mt-2">
              Potential Exposure: ₹12.4 Lakhs
            </div>
          </div>

          {/* REDUCTION BADGE */}
          <div className="p-5 rounded-2xl bg-[#EFF6FF] dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 text-center flex flex-col items-center justify-center space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#2563EB] font-mono">
              DIRECT DELTA
            </span>
            <div className="text-3xl font-extrabold font-mono text-[#16A34A] flex items-center gap-1">
              <TrendingDown className="w-7 h-7 text-[#16A34A]" />
              <span>-66 PTS</span>
            </div>
            <div className="text-xs font-bold text-[#172033] dark:text-slate-200">
              Risk Reduced by 66 points
            </div>
            <div className="text-[11px] text-[#64748B]">
              70.2% Net Loss Averted
            </div>
          </div>

          {/* AFTER */}
          <div className="p-5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-center space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#16A34A] font-mono">
              AFTER MITIGATION
            </span>
            <div className="text-4xl font-extrabold font-mono text-[#16A34A]">
              28
            </div>
            <span className="text-xs font-extrabold text-[#16A34A]">
              LOW
            </span>
            <div className="text-[11px] text-[#64748B] mt-2">
              Residual Risk Contained: ₹2.1 Lakhs
            </div>
          </div>
        </div>
      </div>

      {/* 3. INTERACTIVE 5x5 RISK MATRIX */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left: 5x5 Matrix (7 cols) */}
        <div className="lg:col-span-7 p-6 rounded-2xl bg-white dark:bg-[#0B1736] border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-[#172033] dark:text-white">
                5 × 5 Prioritization Risk Matrix
              </h3>
              <p className="text-xs text-[#64748B] dark:text-slate-400">
                Click any cell coordinate to inspect mapped threats
              </p>
            </div>

            <div className="text-xs font-semibold text-[#2563EB] font-mono">
              Risk = Probability × Impact
            </div>
          </div>

          {/* Matrix Grid */}
          <div className="overflow-x-auto pb-2">
            <div className="min-w-[420px]">
              {/* Impact Axis */}
              <div className="text-center text-xs font-bold uppercase tracking-wider text-[#64748B] mb-2">
                Potential Impact →
              </div>

              {/* Columns Header */}
              <div className="grid grid-cols-6 gap-2 mb-2 text-[10px] font-mono text-[#64748B] text-center">
                <div className="text-left font-bold text-slate-400">
                  Probability ↓
                </div>
                {impactLabels.map((lbl, idx) => (
                  <div key={lbl} className="p-1 rounded bg-slate-100 dark:bg-slate-900 font-bold truncate">
                    {idx + 1}. {lbl}
                  </div>
                ))}
              </div>

              {/* Rows */}
              {[5, 4, 3, 2, 1].map((prob) => (
                <div key={prob} className="grid grid-cols-6 gap-2 mb-2">
                  {/* Probability Row Label */}
                  <div className="flex items-center text-[10px] font-mono font-bold text-[#64748B] px-1 truncate">
                    {prob}. {probLabels[prob - 1]}
                  </div>

                  {/* 5 Impact Cells */}
                  {[1, 2, 3, 4, 5].map((imp) => {
                    const cellThreats = getThreatsInCell(prob, imp);
                    const isSelected = selectedCell?.prob === prob && selectedCell?.imp === imp;
                    const cellClasses = getCellColor(prob, imp, isSelected);

                    return (
                      <button
                        key={`${prob}-${imp}`}
                        onClick={() => {
                          setSelectedCell({ prob, imp });
                          if (cellThreats.length > 0) {
                            setInspectedThreat(cellThreats[0]);
                          }
                        }}
                        className={`h-14 rounded-xl border p-1 text-center flex flex-col items-center justify-center transition-all duration-200 cursor-pointer ${cellClasses}`}
                      >
                        <span className="text-[10px] font-mono opacity-60">
                          {prob * imp}
                        </span>
                        {cellThreats.length > 0 && (
                          <div className="mt-0.5 px-2 py-0.5 rounded-full bg-[#172033] text-white text-[10px] font-bold font-mono shadow-xs">
                            {cellThreats.length}
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              ))}

              {/* Legend */}
              <div className="flex flex-wrap items-center justify-between gap-2 mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-[10px] font-mono font-semibold">
                <span className="flex items-center gap-1.5 text-[#16A34A]">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#16A34A]" /> LOW (1–4)
                </span>
                <span className="flex items-center gap-1.5 text-[#2563EB]">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#2563EB]" /> MEDIUM (5–9)
                </span>
                <span className="flex items-center gap-1.5 text-[#F59E0B]">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" /> HIGH (10–15)
                </span>
                <span className="flex items-center gap-1.5 text-[#DC2626]">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#DC2626]" /> CRITICAL (16–25)
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Selected Threat Details Panel (5 cols) */}
        <div className="lg:col-span-5 p-6 rounded-2xl bg-white dark:bg-[#0B1736] border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
            <div>
              <span className="text-[10px] font-mono font-bold uppercase text-[#64748B]">
                Threat Point Inspector
              </span>
              <h3 className="text-sm font-bold text-[#172033] dark:text-white">
                {selectedCell 
                  ? `Coordinate [Prob: ${selectedCell.prob}, Impact: ${selectedCell.imp}]`
                  : 'Select Matrix Point'}
              </h3>
            </div>

            <span className="text-xs font-mono font-bold text-[#2563EB] bg-[#EFF6FF] dark:bg-blue-950/60 px-2 py-0.5 rounded">
              {activeThreatsInCell.length} Threat(s)
            </span>
          </div>

          {/* Inspected Threat Card */}
          {inspectedThreat ? (
            <div className="space-y-3.5 animate-in fade-in duration-150">
              <div className="flex items-center justify-between">
                <span className="font-mono font-bold text-[#2563EB] text-sm">
                  {inspectedThreat.riskId}
                </span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                  inspectedThreat.riskScore >= 80 ? 'bg-red-50 text-[#DC2626]' : 'bg-emerald-50 text-[#16A34A]'
                }`}>
                  {inspectedThreat.riskScore}/100
                </span>
              </div>

              <div>
                <h4 className="text-xs font-bold text-[#172033] dark:text-white">
                  {inspectedThreat.name}
                </h4>
                <p className="text-[11px] text-[#64748B] mt-0.5">
                  Category: <strong>{inspectedThreat.category}</strong> · Platform: {inspectedThreat.platform}
                </p>
              </div>

              {/* Coordinates */}
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <span className="text-[10px] text-[#64748B]">Probability</span>
                  <div className="font-bold text-[#172033] dark:text-white">{inspectedThreat.probability}%</div>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <span className="text-[10px] text-[#64748B]">Impact</span>
                  <div className="font-bold text-[#DC2626]">{inspectedThreat.impact}</div>
                </div>
              </div>

              {/* Recommended Action */}
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
                <span className="text-[10px] font-bold uppercase text-[#64748B] block">
                  Recommended Action:
                </span>
                <p className="text-xs text-[#172033] dark:text-slate-300">
                  {inspectedThreat.mitigationPlan[0]?.action || 'Execute Takedown'}
                </p>
              </div>

              {/* Quick Jump Buttons */}
              <div className="pt-2 flex items-center gap-2">
                <button
                  onClick={() => {
                    setSelectedThreatById(inspectedThreat.id);
                    setActiveTab('simulator');
                  }}
                  className="btn-hover flex-1 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold transition-all cursor-pointer text-center"
                >
                  Simulate Attack Path →
                </button>
              </div>
            </div>
          ) : (
            <div className="p-6 text-center text-xs text-[#64748B] bg-slate-50 dark:bg-slate-900 rounded-xl">
              No threat registered at this specific coordinate. Select another point on the matrix.
            </div>
          )}

          {/* List of threats in current cell if multiple */}
          {activeThreatsInCell.length > 1 && (
            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-1.5">
              <span className="text-[10px] font-bold uppercase text-[#64748B]">
                Other Threats in Cell:
              </span>
              <div className="space-y-1 max-h-24 overflow-y-auto">
                {activeThreatsInCell.map(t => (
                  <div
                    key={t.id}
                    onClick={() => setInspectedThreat(t)}
                    className="p-1.5 rounded-lg text-xs hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer flex items-center justify-between"
                  >
                    <span className="text-[#172033] dark:text-slate-300 font-medium truncate">{t.name}</span>
                    <span className="font-mono text-[10px] text-[#64748B]">{t.riskId}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
