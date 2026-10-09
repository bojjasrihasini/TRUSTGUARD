import React from 'react';
import { 
  Bell, 
  X, 
  ShieldAlert, 
  CheckCircle2, 
  AlertTriangle, 
  ExternalLink 
} from 'lucide-react';
import { useRisk } from '../context/RiskContext';

export const NotificationsDropdown: React.FC = () => {
  const { 
    isNotificationsOpen, 
    setIsNotificationsOpen, 
    alerts, 
    markAlertRead, 
    setSelectedThreatById, 
    setActiveTab 
  } = useRisk();

  if (!isNotificationsOpen) return null;

  return (
    <div className="absolute right-4 top-16 z-50 w-96 rounded-2xl bg-white dark:bg-[#0B1736] border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden animate-in fade-in slide-in-from-top-2 duration-150 text-slate-800 dark:text-slate-200">
      
      {/* Header */}
      <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Bell className="w-4 h-4 text-blue-600" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
            Notifications ({alerts.filter(a => !a.read).length} Unread)
          </h3>
        </div>

        <button
          onClick={() => setIsNotificationsOpen(false)}
          className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-white cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* List */}
      <div className="max-h-80 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800 text-xs">
        {alerts.map((alert) => (
          <div
            key={alert.id}
            onClick={() => {
              markAlertRead(alert.id);
              setSelectedThreatById(alert.threatId);
              setActiveTab('scanner');
              setIsNotificationsOpen(false);
            }}
            className={`p-3.5 hover:bg-slate-50 dark:hover:bg-slate-900/60 cursor-pointer transition-colors space-y-1 ${
              !alert.read ? 'bg-blue-50/40 dark:bg-blue-950/20' : ''
            }`}
          >
            <div className="flex items-center justify-between">
              <span className={`text-[10px] font-bold font-mono px-1.5 py-0.2 rounded ${
                alert.severity === 'CRITICAL' ? 'bg-red-50 text-red-600 dark:bg-red-950 dark:text-red-400' :
                alert.severity === 'HIGH' ? 'bg-amber-50 text-amber-600' : 'bg-blue-50 text-blue-600'
              }`}>
                {alert.severity}
              </span>
              <span className="text-[10px] text-slate-400 font-mono">{alert.timestamp}</span>
            </div>

            <h4 className="text-xs font-bold text-slate-900 dark:text-white">
              {alert.title}
            </h4>

            <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2">
              {alert.message}
            </p>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="p-3 bg-slate-50 dark:bg-slate-900/60 border-t border-slate-100 dark:border-slate-800 text-center">
        <button
          onClick={() => {
            setActiveTab('alerts');
            setIsNotificationsOpen(false);
          }}
          className="text-xs font-bold text-blue-600 hover:underline cursor-pointer"
        >
          View Alert Center →
        </button>
      </div>

    </div>
  );
};
