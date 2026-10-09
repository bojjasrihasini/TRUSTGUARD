import React from 'react';
import { 
  Bell, 
  ShieldAlert, 
  CheckCircle2, 
  Radar, 
  Network, 
  GitFork, 
  Check
} from 'lucide-react';
import { useRisk } from '../context/RiskContext';

export const AlertCenterView: React.FC = () => {
  const { 
    alerts, 
    markAlertRead, 
    setSelectedThreatById, 
    setActiveTab 
  } = useRisk();

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200/80 dark:border-slate-800">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Alert Center
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Real-time security telemetry notifications requiring analyst review and response.
          </p>
        </div>

        <div className="text-xs text-slate-500 dark:text-slate-400">
          Total Alerts: <strong className="text-slate-900 dark:text-white font-mono">{alerts.length}</strong> (Unread: <strong className="text-red-600 font-mono">{alerts.filter(a => !a.read).length}</strong>)
        </div>
      </div>

      {/* Alert Feed */}
      <div className="space-y-3">
        {alerts.map((alert) => {
          const isCritical = alert.severity === 'CRITICAL';
          const isHigh = alert.severity === 'HIGH';

          return (
            <div
              key={alert.id}
              className={`p-5 rounded-2xl border transition-all duration-200 ${
                !alert.read
                  ? isCritical
                    ? 'bg-red-50/40 dark:bg-red-950/20 border-red-200 dark:border-red-900 shadow-xs'
                    : 'bg-white dark:bg-[#0B1736] border-blue-200 dark:border-blue-900 shadow-xs'
                  : 'bg-white dark:bg-[#0B1736] border-slate-200 dark:border-slate-800 opacity-80'
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <div className={`p-2.5 rounded-xl shrink-0 mt-0.5 ${
                    isCritical 
                      ? 'bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-400' 
                      : isHigh 
                      ? 'bg-amber-100 dark:bg-amber-900/40 text-amber-600 dark:text-amber-400' 
                      : 'bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400'
                  }`}>
                    <ShieldAlert className="w-4 h-4" />
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold font-mono ${
                        isCritical ? 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300' :
                        isHigh ? 'bg-amber-100 text-amber-700' :
                        'bg-blue-100 text-blue-700'
                      }`}>
                        {alert.severity}
                      </span>
                      <h3 className="text-xs font-bold text-slate-900 dark:text-white">
                        {alert.title}
                      </h3>
                      <span className="text-[10px] font-mono text-slate-400">
                        {alert.timestamp}
                      </span>
                    </div>

                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed max-w-3xl">
                      {alert.message}
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-slate-100 dark:border-slate-800">
                  <button
                    onClick={() => {
                      setSelectedThreatById(alert.threatId);
                      setActiveTab('scanner');
                    }}
                    className="btn-hover flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-200 text-xs font-bold transition-colors cursor-pointer"
                  >
                    <Radar className="w-3.5 h-3.5 text-blue-600" />
                    <span>Investigate</span>
                  </button>

                  <button
                    onClick={() => {
                      setSelectedThreatById(alert.threatId);
                      setActiveTab('graph');
                    }}
                    className="btn-hover flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-200 text-xs font-bold transition-colors cursor-pointer"
                  >
                    <Network className="w-3.5 h-3.5 text-indigo-600" />
                    <span>View Graph</span>
                  </button>

                  {!alert.read && (
                    <button
                      onClick={() => markAlertRead(alert.id)}
                      className="p-1.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-emerald-600 transition-colors cursor-pointer"
                      title="Acknowledge Alert"
                    >
                      <Check className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
