import React, { useState } from 'react';
import { 
  AlertOctagon, 
  CheckCircle2, 
  Clock, 
  User, 
  ShieldCheck, 
  FileText, 
  Filter,
  Send,
  ArrowRight
} from 'lucide-react';
import { useRisk } from '../context/RiskContext';
import { Incident } from '../types/risk';

export const IncidentsView: React.FC = () => {
  const { 
    incidents, 
    applyMitigation, 
    mitigationApplied, 
    setActiveTab, 
    setSelectedThreatById 
  } = useRisk();

  const [selectedIncident, setSelectedIncident] = useState<Incident>(incidents[0]);
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [newNote, setNewNote] = useState<string>('');

  const filteredIncidents = incidents.filter(inc => {
    if (statusFilter === 'ALL') return true;
    return inc.status === statusFilter;
  });

  const timelineStages = ['DETECTED', 'INVESTIGATING', 'CONTAINED', 'MITIGATED', 'RESOLVED'];

  const getStageIndex = (status: string) => {
    switch (status) {
      case 'OPEN': return 0;
      case 'INVESTIGATING': return 1;
      case 'CONTAINED': return 2;
      case 'MITIGATED': return 3;
      case 'RESOLVED': return 4;
      default: return 1;
    }
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNote.trim()) return;

    const newTimelineItem = {
      id: `TL-NOTE-${Date.now()}`,
      time: 'Just now',
      event: newNote,
      user: 'Rahul V. (SecOps Analyst)',
      badge: 'Analyst Note'
    };

    setSelectedIncident(prev => ({
      ...prev,
      timeline: [newTimelineItem, ...prev.timeline]
    }));
    setNewNote('');
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200/80 dark:border-slate-800">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Incident Management
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Track and resolve prioritized digital risk incidents with audit-ready forensic records.
          </p>
        </div>

        <div>
          {!mitigationApplied ? (
            <button
              onClick={() => applyMitigation()}
              className="btn-hover flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Mitigate Active Incident</span>
            </button>
          ) : (
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 text-xs font-bold">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Incident Mitigated</span>
            </div>
          )}
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left: Incident Cards List (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          {/* Filters */}
          <div className="flex items-center justify-between p-2 rounded-xl bg-white dark:bg-[#0B1736] border border-slate-200 dark:border-slate-800 text-xs">
            <span className="font-semibold text-slate-600 dark:text-slate-400 pl-2">Filter:</span>
            <div className="flex items-center gap-1">
              {['ALL', 'OPEN', 'INVESTIGATING', 'MITIGATED'].map(st => (
                <button
                  key={st}
                  onClick={() => setStatusFilter(st)}
                  className={`px-2.5 py-1 rounded-lg font-bold text-[11px] transition-colors cursor-pointer ${
                    statusFilter === st
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          {/* Cards */}
          <div className="space-y-3 max-h-[640px] overflow-y-auto pr-1">
            {filteredIncidents.map((inc) => {
              const isSelected = selectedIncident.id === inc.id;

              return (
                <div
                  key={inc.id}
                  onClick={() => setSelectedIncident(inc)}
                  className={`card-hover p-4 rounded-2xl border cursor-pointer space-y-2 transition-all duration-200 ${
                    isSelected
                      ? 'bg-blue-50/80 dark:bg-blue-950/40 border-blue-600 shadow-sm shadow-blue-500/10'
                      : 'bg-white dark:bg-[#0B1736] border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono font-bold text-blue-600 dark:text-blue-400">
                      {inc.id}
                    </span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      inc.status === 'MITIGATED' || inc.status === 'RESOLVED'
                        ? 'bg-emerald-100 text-emerald-700'
                        : inc.status === 'OPEN'
                        ? 'bg-red-100 text-red-700'
                        : 'bg-amber-100 text-amber-700'
                    }`}>
                      {inc.status}
                    </span>
                  </div>

                  <h3 className="text-xs font-bold text-slate-900 dark:text-white truncate">
                    {inc.title}
                  </h3>

                  <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2">
                    {inc.summary}
                  </p>

                  <div className="flex items-center justify-between text-[10px] text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800/80">
                    <span className="flex items-center gap-1 font-medium">
                      <User className="w-3 h-3" />
                      <span>{inc.assignee.split(' ')[0]}</span>
                    </span>
                    <span className="font-mono">{inc.createdAt.split(' ')[1]}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Selected Incident Detail & Horizontal Timeline (7 cols) (Section 25) */}
        <div className="lg:col-span-7 p-6 rounded-2xl bg-white dark:bg-[#0B1736] border border-slate-200 dark:border-slate-800 shadow-xs space-y-6">
          
          <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono font-bold text-sm text-blue-600 dark:text-blue-400">
                  {selectedIncident.id}
                </span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                  selectedIncident.severity === 'CRITICAL' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'
                }`}>
                  {selectedIncident.severity}
                </span>
              </div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white mt-1">
                {selectedIncident.title}
              </h2>
              <div className="text-xs text-slate-500 mt-0.5">
                Threat: <strong className="text-slate-700 dark:text-slate-200">{selectedIncident.threatName}</strong>
              </div>
            </div>

            <button
              onClick={() => setActiveTab('evidence')}
              className="btn-hover flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold cursor-pointer shrink-0"
            >
              <FileText className="w-3.5 h-3.5 text-blue-600" />
              <span>Evidence Brief</span>
            </button>
          </div>

          {/* HORIZONTAL TIMELINE ON DESKTOP (Section 25) */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800 space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
              Incident Lifecycle Progress:
            </span>

            <div className="grid grid-cols-5 gap-1 pt-1">
              {timelineStages.map((stg, i) => {
                const currentIdx = getStageIndex(selectedIncident.status);
                const isPassed = currentIdx >= i;
                const isCurrent = currentIdx === i;

                return (
                  <div key={stg} className="text-center space-y-1">
                    <div className={`h-2 rounded-full transition-colors ${
                      isPassed
                        ? 'bg-blue-600'
                        : 'bg-slate-200 dark:bg-slate-800'
                    }`} />
                    <span className={`text-[10px] font-mono block ${
                      isCurrent
                        ? 'font-bold text-blue-600 dark:text-blue-400'
                        : isPassed
                        ? 'text-slate-700 dark:text-slate-300 font-semibold'
                        : 'text-slate-400'
                    }`}>
                      {stg}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Summary Box */}
          <div className="space-y-1">
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
              Executive Incident Summary:
            </span>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed bg-slate-50 dark:bg-slate-900/60 p-3.5 rounded-xl border border-slate-200/60 dark:border-slate-800">
              {selectedIncident.summary}
            </p>
          </div>

          {/* Timeline Action Log */}
          <div className="space-y-2">
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
              Audit Action History:
            </span>

            <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
              {selectedIncident.timeline.map((item) => (
                <div
                  key={item.id}
                  className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800 text-xs flex items-start justify-between gap-2"
                >
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] font-bold text-blue-600">{item.time}</span>
                      <span className="text-slate-500 font-medium">by {item.user}</span>
                      {item.badge && (
                        <span className="text-[9px] font-mono px-1 py-0.2 rounded bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300 font-bold">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <div className="text-slate-800 dark:text-slate-200">{item.event}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Add Note Form */}
          <form onSubmit={handleAddNote} className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2">
            <input
              type="text"
              value={newNote}
              onChange={(e) => setNewNote(e.target.value)}
              placeholder="Log analyst observation or mitigation ticket update..."
              className="flex-1 px-4 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-blue-600"
            />
            <button
              type="submit"
              className="btn-hover px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold cursor-pointer transition-all"
            >
              Add Note
            </button>
          </form>

        </div>

      </div>

    </div>
  );
};
