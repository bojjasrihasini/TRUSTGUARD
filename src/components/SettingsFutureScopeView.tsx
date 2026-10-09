import React from 'react';
import { 
  Shield, 
  CheckCircle2, 
  Sparkles, 
  Layers, 
  Database, 
  Lock, 
  Cpu, 
  Server
} from 'lucide-react';
import { useRisk } from '../context/RiskContext';

export const SettingsFutureScopeView: React.FC = () => {
  const { brandIdentity } = useRisk();

  const futureRoadmap = [
    {
      category: 'Live Ingestion & Social APIs',
      items: [
        'Direct X (Twitter) API v2 Enterprise Streaming for real-time handle mention ingestion',
        'Meta Brand Rights Protection API & Graph API integration for Instagram/Facebook',
        'Telegram MTProto bot network crawler for underground channel surveillance',
        'WhatsApp Business anti-spoofing verification webhooks'
      ]
    },
    {
      category: 'Threat Intelligence Feeds',
      items: [
        'Automated live feeds: VirusTotal API, AlienVault OTX, PhishTank, AbuseIPDB',
        'Continuous Certificate Transparency (CT) log stream parsing (crt.sh / CertStream)',
        'Real-time WHOIS registration alerts on newly created typosquat domains',
        'Dark Web / Breach directory scraping for compromised employee credentials'
      ]
    },
    {
      category: 'Enterprise SOC & SOAR Integration',
      items: [
        'Native bidirectional connectors for Splunk, Microsoft Sentinel, and IBM QRadar',
        'Automated SOAR playbook trigger (Cortex XSOAR / Tines) for zero-touch domain takedowns',
        'SAML 2.0 / OIDC Enterprise Single Sign-On with Role-Based Access Control (RBAC)',
        'ITSM automated ticket syncing (ServiceNow, Jira Service Management)'
      ]
    },
    {
      category: 'Advanced Graph Machine Learning',
      items: [
        'Neo4j Enterprise Graph cluster integration replacing in-memory SVG projection',
        'Graph Neural Networks (GNN) for unsupervised syndicate community detection',
        'Link prediction models uncovering concealed infrastructure before weaponization',
        'Cross-brand federated threat intelligence sharing without data exposure'
      ]
    }
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200/80 dark:border-slate-800">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Settings & Architecture Roadmap
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            System configuration, data boundaries, and future enterprise integration scope.
          </p>
        </div>
      </div>

      {/* Ethics & Prototype Reality Disclaimer Card */}
      <div className="p-6 rounded-2xl bg-white dark:bg-[#0B1736] border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
        <div className="flex items-center gap-2">
          <Shield className="w-5 h-5 text-blue-600" />
          <h2 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
            Prototype Data Distinction & Defensive Ethics
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800 space-y-1">
            <span className="font-bold text-blue-600 dark:text-blue-400 block">
              ✓ Simulated & Safe Prototype Architecture
            </span>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              For this hackathon demonstration, TrustGraph 360 utilizes a high-fidelity synthetic telemetry dataset. No unauthorized live API calls, intrusive network port scans, or APK binary execution occur on end-user machines. All domain names and accounts are controlled demonstration targets.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800 space-y-1">
            <span className="font-bold text-emerald-600 dark:text-emerald-400 block">
              ✓ Strictly Defensive Cybersecurity Mandate
            </span>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              TrustGraph 360 is exclusively engineered for defensive digital risk protection (DRP), brand safety, and consumer fraud reduction. The platform intentionally omits offensive penetration testing tools, credential scrapers, or exploits.
            </p>
          </div>
        </div>
      </div>

      {/* Future Scope Grid */}
      <div className="space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
          ENTERPRISE PRODUCTION ROADMAP (FUTURE SCOPE)
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {futureRoadmap.map((section) => (
            <div key={section.category} className="p-6 rounded-2xl bg-white dark:bg-[#0B1736] border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
              <h4 className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
                {section.category}
              </h4>
              <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
                {section.items.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
