import React, { useState, useEffect } from 'react';
import { Search, X, ShieldAlert, ArrowRight, Link2, Smartphone, UserX, FileText } from 'lucide-react';
import { useRisk, NavigationTab } from '../context/RiskContext';

export const GlobalSearchModal: React.FC = () => {
  const { 
    isSearchModalOpen, 
    setIsSearchModalOpen, 
    threats, 
    incidents, 
    setSelectedThreatById, 
    setActiveTab 
  } = useRisk();

  const [query, setQuery] = useState('');

  // Keyboard shortcut listener for ⌘K / Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchModalOpen(!isSearchModalOpen);
      }
      if (e.key === 'Escape' && isSearchModalOpen) {
        setIsSearchModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSearchModalOpen]);

  if (!isSearchModalOpen) return null;

  const matchedThreats = threats.filter(t => 
    t.name.toLowerCase().includes(query.toLowerCase()) ||
    t.riskId.toLowerCase().includes(query.toLowerCase()) ||
    t.category.toLowerCase().includes(query.toLowerCase())
  );

  const matchedIncidents = incidents.filter(i => 
    i.id.toLowerCase().includes(query.toLowerCase()) ||
    i.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white dark:bg-[#0B1736] border border-slate-200 dark:border-slate-800 rounded-2xl max-w-xl w-full shadow-2xl overflow-hidden text-slate-800 dark:text-slate-200">
        
        {/* Search Input Bar */}
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center gap-3">
          <Search className="w-5 h-5 text-slate-400" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search threats, URLs, applications, incidents, or risk IDs..."
            className="flex-1 bg-transparent text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none"
          />
          <button
            onClick={() => setIsSearchModalOpen(false)}
            className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-96 overflow-y-auto p-4 space-y-4 text-xs">
          {/* Threats */}
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-mono block mb-2">
              Threats & Digital Assets ({matchedThreats.length})
            </span>
            <div className="space-y-1.5">
              {matchedThreats.slice(0, 4).map(t => (
                <div
                  key={t.id}
                  onClick={() => {
                    setSelectedThreatById(t.id);
                    setActiveTab('scanner');
                    setIsSearchModalOpen(false);
                  }}
                  className="p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900/80 cursor-pointer flex items-center justify-between border border-transparent hover:border-slate-200 dark:hover:border-slate-800 transition-colors"
                >
                  <div className="flex items-center gap-2.5 truncate">
                    <UserX className="w-4 h-4 text-red-500 shrink-0" />
                    <div>
                      <div className="font-bold text-slate-900 dark:text-white truncate">{t.name}</div>
                      <div className="text-[10px] text-slate-500 font-mono">{t.riskId} · {t.category}</div>
                    </div>
                  </div>
                  <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${
                    t.riskScore >= 80 ? 'bg-red-50 text-red-600' : 'bg-emerald-50 text-emerald-600'
                  }`}>
                    {t.riskScore}/100
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Incidents */}
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-mono block mb-2">
              Incidents ({matchedIncidents.length})
            </span>
            <div className="space-y-1.5">
              {matchedIncidents.slice(0, 3).map(inc => (
                <div
                  key={inc.id}
                  onClick={() => {
                    setActiveTab('incidents');
                    setIsSearchModalOpen(false);
                  }}
                  className="p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900/80 cursor-pointer flex items-center justify-between border border-transparent hover:border-slate-200 dark:hover:border-slate-800 transition-colors"
                >
                  <div className="flex items-center gap-2.5 truncate">
                    <FileText className="w-4 h-4 text-blue-500 shrink-0" />
                    <div>
                      <div className="font-bold text-slate-900 dark:text-white truncate">{inc.title}</div>
                      <div className="text-[10px] text-slate-500 font-mono">{inc.id} · {inc.status}</div>
                    </div>
                  </div>
                  <span className="text-blue-600 font-bold text-xs">View →</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-3 bg-slate-50 dark:bg-slate-900/60 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-500 flex items-center justify-between">
          <span>Press <kbd className="font-mono bg-white dark:bg-slate-800 border px-1 rounded">ESC</kbd> to exit</span>
          <span>Click result to navigate directly</span>
        </div>

      </div>
    </div>
  );
};
