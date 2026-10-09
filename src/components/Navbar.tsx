import React from 'react';
import { 
  Shield, 
  Search, 
  Bell, 
  Sun, 
  Moon, 
  Play, 
  User,
  ChevronDown
} from 'lucide-react';
import { useRisk, NavigationTab } from '../context/RiskContext';

export const Navbar: React.FC = () => {
  const { 
    activeTab, 
    setActiveTab, 
    theme, 
    toggleTheme, 
    alerts, 
    setPresentationMode,
    setIsSearchModalOpen,
    isNotificationsOpen,
    setIsNotificationsOpen,
    brandIdentity
  } = useRisk();

  const unreadAlerts = alerts.filter(a => !a.read).length;

  const quickNavLinks: { id: NavigationTab; label: string }[] = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'scanner', label: 'Threat Scanner' },
    { id: 'management', label: 'Risk Management' },
    { id: 'graph', label: 'Risk Graph' },
    { id: 'incidents', label: 'Incidents' },
    { id: 'analytics', label: 'Analytics' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white dark:bg-[#0B1736] border-b border-slate-200 dark:border-slate-800 shadow-xs transition-colors duration-200">
      <div className="max-w-[1700px] mx-auto px-4 lg:px-8 h-16 flex items-center justify-between gap-4">
        
        {/* Left: Professional Brand Logo */}
        <div className="flex items-center gap-6">
          <button
            onClick={() => setActiveTab('landing')}
            className="flex items-center gap-3 text-left group cursor-pointer focus:outline-none"
            aria-label="Go to TrustGraph 360 home"
          >
            {/* Minimal Shield / Network Icon */}
            <div className="w-10 h-10 rounded-xl bg-[#2563EB] flex items-center justify-center text-white shadow-sm group-hover:bg-[#1D4ED8] transition-colors duration-200">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-1.5 leading-none">
                <span className="font-extrabold text-[#172033] dark:text-white text-base tracking-tight">
                  TRUSTGRAPH
                </span>
                <span className="font-extrabold text-[#2563EB] text-base">
                  360
                </span>
              </div>
              <p className="text-[10px] font-medium text-[#64748B] dark:text-slate-400 mt-1">
                AI-Powered Digital Risk Protection
              </p>
            </div>
          </button>

          {/* Tagline (Desktop) */}
          <div className="hidden 2xl:flex items-center gap-2 pl-4 border-l border-slate-200 dark:border-slate-700 text-[11px] font-semibold text-[#64748B] dark:text-slate-400 tracking-wider">
            <span className="text-[#2563EB] font-bold">DETECT</span>
            <span>•</span>
            <span className="text-[#3B82F6]">CONNECT</span>
            <span>•</span>
            <span className="text-[#172033] dark:text-slate-200">ASSESS</span>
            <span>•</span>
            <span className="text-[#16A34A]">MITIGATE</span>
          </div>
        </div>

        {/* Center: Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2">
          {quickNavLinks.map((link) => {
            const isActive = activeTab === link.id;
            return (
              <button
                key={link.id}
                onClick={() => setActiveTab(link.id)}
                className={`relative px-3.5 py-2 text-xs font-semibold rounded-lg transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'text-[#2563EB] bg-[#EFF6FF] dark:bg-blue-950/40 dark:text-blue-300'
                    : 'text-[#64748B] dark:text-slate-300 hover:text-[#2563EB] dark:hover:text-blue-400 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#2563EB] rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Controls: Search, Pitch Deck, Notifications, Theme, Profile */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Quick Search Button */}
          <button
            onClick={() => setIsSearchModalOpen(true)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-[#64748B] dark:text-slate-400 border border-slate-200 dark:border-slate-700 text-xs font-medium transition-colors cursor-pointer"
            title="Search Threats, URLs, Incidents (⌘K)"
          >
            <Search className="w-3.5 h-3.5 text-[#2563EB]" />
            <span className="hidden lg:inline">Search threats, IOCs...</span>
            <kbd className="hidden lg:inline-block text-[10px] font-mono px-1.5 py-0.5 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-500">
              ⌘K
            </kbd>
          </button>

          {/* Hackathon Pitch Walkthrough Button */}
          <button
            onClick={() => setPresentationMode(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EFF6FF] dark:bg-blue-950/60 text-[#2563EB] dark:text-blue-300 border border-blue-200 dark:border-blue-800 hover:bg-blue-100 text-xs font-bold transition-all cursor-pointer"
            title="Launch Guided Hackathon Walkthrough"
          >
            <Play className="w-3.5 h-3.5 fill-[#2563EB] text-[#2563EB]" />
            <span className="hidden sm:inline">Presentation Mode</span>
            <span className="sm:hidden">Pitch</span>
          </button>

          {/* Notifications Dropdown Bell */}
          <div className="relative">
            <button
              onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
              className="p-2 rounded-lg text-[#64748B] dark:text-slate-300 hover:text-[#2563EB] hover:bg-[#EFF6FF] dark:hover:bg-slate-800 transition-colors relative cursor-pointer"
              title="Notifications"
            >
              <Bell className="w-4 h-4" />
              {unreadAlerts > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#DC2626] ring-2 ring-white dark:ring-[#0B1736]" />
              )}
            </button>
          </div>

          {/* Theme Toggle (Light / Dark) */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg text-[#64748B] dark:text-slate-300 hover:text-[#2563EB] hover:bg-[#EFF6FF] dark:hover:bg-slate-800 transition-colors cursor-pointer"
            title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
          >
            {theme === 'light' ? (
              <Moon className="w-4 h-4" />
            ) : (
              <Sun className="w-4 h-4 text-[#F59E0B]" />
            )}
          </button>

          {/* Profile User Badge */}
          <div className="flex items-center gap-2 pl-2 border-l border-slate-200 dark:border-slate-700">
            <div className="w-8 h-8 rounded-full bg-[#EFF6FF] dark:bg-slate-800 border border-blue-200 dark:border-slate-700 flex items-center justify-center text-[#2563EB] font-bold text-xs relative">
              <User className="w-4 h-4" />
              <span className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-[#16A34A] ring-1 ring-white" />
            </div>
            <div className="hidden xl:block text-left text-xs leading-tight">
              <div className="font-semibold text-[#172033] dark:text-white">
                SecOps Lead
              </div>
              <div className="text-[10px] text-[#64748B] dark:text-slate-400">
                {brandIdentity.brandName}
              </div>
            </div>
          </div>

        </div>
      </div>
    </header>
  );
};
