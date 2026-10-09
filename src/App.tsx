import React from 'react';
import { RiskProvider, useRisk } from './context/RiskContext';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { LandingView } from './components/LandingView';
import { DashboardView } from './components/DashboardView';
import { ScannerView } from './components/ScannerView';
import { RiskManagementView } from './components/RiskManagementView';
import { RiskRegisterView } from './components/RiskRegisterView';
import { RiskGraphView } from './components/RiskGraphView';
import { IncidentsView } from './components/IncidentsView';
import { EvidenceCenterView } from './components/EvidenceCenterView';
import { AttackSimulatorView } from './components/AttackSimulatorView';
import { MitigationCenterView } from './components/MitigationCenterView';
import { AnalyticsView } from './components/AnalyticsView';
import { AlertCenterView } from './components/AlertCenterView';
import { TrustCopilotView } from './components/TrustCopilotView';
import { ExecutiveView } from './components/ExecutiveView';
import { SettingsFutureScopeView } from './components/SettingsFutureScopeView';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { NotificationsDropdown } from './components/NotificationsDropdown';
import { PresentationModeModal } from './components/PresentationModeModal';

const MainLayout: React.FC = () => {
  const { activeTab } = useRisk();
  const isLanding = activeTab === 'landing';

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#070D1E] text-slate-800 dark:text-slate-100 flex flex-col font-sans transition-colors duration-200">
      <Navbar />

      <div className="flex-1 flex overflow-hidden">
        {/* Only hide sidebar on landing page if desired, or keep it collapsible */}
        {!isLanding && <Sidebar />}

        <main className={`flex-1 p-4 md:p-6 lg:p-8 overflow-y-auto ${
          isLanding ? 'max-w-[1500px] mx-auto w-full' : 'max-w-[1600px] w-full mx-auto'
        }`}>
          {activeTab === 'landing' && <LandingView />}
          {activeTab === 'dashboard' && <DashboardView />}
          {activeTab === 'scanner' && <ScannerView />}
          {activeTab === 'management' && <RiskManagementView />}
          {activeTab === 'register' && <RiskRegisterView />}
          {activeTab === 'graph' && <RiskGraphView />}
          {activeTab === 'incidents' && <IncidentsView />}
          {activeTab === 'evidence' && <EvidenceCenterView />}
          {activeTab === 'simulator' && <AttackSimulatorView />}
          {activeTab === 'analytics' && <AnalyticsView />}
          {activeTab === 'alerts' && <AlertCenterView />}
          {activeTab === 'copilot' && <TrustCopilotView />}
          {activeTab === 'executive' && <ExecutiveView />}
          {activeTab === 'settings' && <SettingsFutureScopeView />}
        </main>
      </div>

      {/* Global Modals & Overlays */}
      <GlobalSearchModal />
      <NotificationsDropdown />
      <PresentationModeModal />
    </div>
  );
};

export default function App() {
  return (
    <RiskProvider>
      <MainLayout />
    </RiskProvider>
  );
}
