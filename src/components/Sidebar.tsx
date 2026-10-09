import React from 'react';
import { 
  LayoutDashboard, 
  Radar, 
  SlidersHorizontal, 
  TableProperties, 
  Network, 
  AlertOctagon, 
  FileSearch, 
  GitFork, 
  TrendingUp, 
  Bell, 
  BotMessageSquare, 
  Settings,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  ShieldAlert
} from 'lucide-react';
import { useRisk, NavigationTab } from '../context/RiskContext';

interface SidebarItem {
  id: NavigationTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
  badgeType?: 'red' | 'blue' | 'green';
}

export const Sidebar: React.FC = () => {
  const { 
    activeTab, 
    setActiveTab, 
    isSidebarCollapsed, 
    toggleSidebar, 
    alerts, 
    mitigationApplied 
  } = useRisk();

  const unreadAlerts = alerts.filter(a => !a.read).length;

  const menuItems: SidebarItem[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'scanner', label: 'Threat Scanner', icon: Radar, badge: 'AI', badgeType: 'blue' },
    { id: 'management', label: 'Risk Management', icon: SlidersHorizontal, badge: '5x5', badgeType: 'blue' },
    { id: 'register', label: 'Risk Register', icon: TableProperties },
    { id: 'graph', label: 'Digital Risk Graph', icon: Network, badge: 'Live', badgeType: 'blue' },
    { id: 'incidents', label: 'Incidents', icon: AlertOctagon, badge: '8', badgeType: 'red' },
    { id: 'evidence', label: 'Evidence Center', icon: FileSearch },
    { id: 'simulator', label: 'Attack Simulator', icon: GitFork, badge: 'Predict', badgeType: 'blue' },
    { id: 'analytics', label: 'Analytics', icon: TrendingUp },
    { id: 'alerts', label: 'Alerts', icon: Bell, badge: unreadAlerts > 0 ? `${unreadAlerts}` : undefined, badgeType: 'red' },
    { id: 'copilot', label: 'TrustCopilot', icon: BotMessageSquare, badge: 'AI', badgeType: 'blue' },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside 
      className={`bg-white dark:bg-[#0B1736] border-r border-slate-200 dark:border-slate-800 transition-all duration-300 ease-in-out flex flex-col shrink-0 z-30 select-none shadow-xs ${
        isSidebarCollapsed ? 'w-16' : 'w-64'
      }`}
    >
      {/* Top Toggle Header */}
      <div className="h-14 flex items-center justify-between px-3.5 border-b border-slate-200 dark:border-slate-800">
        {!isSidebarCollapsed && (
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
            Platform Menu
          </span>
        )}
        <button
          onClick={toggleSidebar}
          className="p-1.5 rounded-lg text-[#64748B] hover:text-[#172033] dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors ml-auto cursor-pointer"
          title={isSidebarCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
          aria-label={isSidebarCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
        >
          {isSidebarCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Navigation List */}
      <nav className="flex-1 py-3 px-2 space-y-1 overflow-y-auto overflow-x-hidden">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-semibold transition-all duration-200 cursor-pointer text-left group relative ${
                isActive
                  ? 'bg-[#2563EB] text-white shadow-xs'
                  : 'text-[#64748B] dark:text-slate-300 hover:text-[#2563EB] hover:bg-[#EFF6FF] dark:hover:bg-slate-800/80 dark:hover:text-blue-400'
              }`}
              title={isSidebarCollapsed ? item.label : undefined}
            >
              {/* Left active indicator */}
              {isActive && (
                <span className="absolute left-0 top-1.5 bottom-1.5 w-1 rounded-r-md bg-white opacity-80" />
              )}

              <Icon className={`w-4 h-4 shrink-0 transition-colors ${
                isActive ? 'text-white' : 'text-[#64748B] dark:text-slate-400 group-hover:text-[#2563EB]'
              }`} />

              {!isSidebarCollapsed && (
                <>
                  <span className="truncate flex-1">{item.label}</span>
                  {item.badge && (
                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded uppercase ${
                      isActive 
                        ? 'bg-white/20 text-white' 
                        : item.badgeType === 'red'
                          ? 'bg-red-50 text-[#DC2626] dark:bg-red-950/60 dark:text-red-300'
                          : 'bg-blue-50 text-[#2563EB] dark:bg-blue-950/60 dark:text-blue-300'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </>
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom Posture Status Widget */}
      {!isSidebarCollapsed ? (
        <div className="p-3 m-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-bold text-[#64748B] dark:text-slate-400">
              Posture Status
            </span>
            <span className="flex items-center gap-1 text-[10px] text-[#16A34A] font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A] inline-block" />
              ACTIVE
            </span>
          </div>

          <div className="flex items-center gap-2">
            {mitigationApplied ? (
              <ShieldCheck className="w-4 h-4 text-[#16A34A] shrink-0" />
            ) : (
              <ShieldAlert className="w-4 h-4 text-[#DC2626] shrink-0" />
            )}
            <div className="text-[11px] leading-tight">
              <span className="font-semibold text-[#172033] dark:text-slate-200">
                {mitigationApplied ? 'Protected (28/100)' : 'High Exposure (94/100)'}
              </span>
              <p className="text-[10px] text-[#64748B] dark:text-slate-400">
                {mitigationApplied ? 'Mitigation Live' : 'Active Threat Detected'}
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="p-3 border-t border-slate-200 dark:border-slate-800 flex justify-center">
          <div className="w-2.5 h-2.5 rounded-full bg-[#2563EB]" title="Active Protection" />
        </div>
      )}
    </aside>
  );
};
