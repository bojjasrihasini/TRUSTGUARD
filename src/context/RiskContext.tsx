import React, { createContext, useContext, useState, useEffect } from 'react';
import { DigitalThreat, GraphNode, GraphEdge, Incident, SecurityAlert, ThreatStatus, InvestigationItem, InvestigationType } from '../types/risk';
import { 
  INITIAL_THREATS, 
  INITIAL_NODES, 
  INITIAL_EDGES, 
  INITIAL_INCIDENTS, 
  INITIAL_ALERTS, 
  INITIAL_INVESTIGATIONS,
  COORDINATED_NETWORK_SUMMARY, 
  OFFICIAL_BRAND 
} from '../data/mockData';

export type NavigationTab = 
  | 'landing'
  | 'dashboard' 
  | 'scanner' 
  | 'management' 
  | 'register' 
  | 'graph' 
  | 'incidents' 
  | 'evidence' 
  | 'simulator' 
  | 'analytics' 
  | 'alerts' 
  | 'copilot' 
  | 'executive' 
  | 'settings';

interface RiskContextType {
  threats: DigitalThreat[];
  selectedThreat: DigitalThreat;
  nodes: GraphNode[];
  edges: GraphEdge[];
  incidents: Incident[];
  alerts: SecurityAlert[];
  activeTab: NavigationTab;
  executiveView: boolean;
  mitigationApplied: boolean;
  demoLoaded: boolean;
  brandIdentity: typeof OFFICIAL_BRAND;
  coordinatedSummary: typeof COORDINATED_NETWORK_SUMMARY;
  // UI Theme & Layout States
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  isSidebarCollapsed: boolean;
  toggleSidebar: () => void;
  isPresentationMode: boolean;
  setPresentationMode: (val: boolean) => void;
  presentationStep: number;
  setPresentationStep: (step: number) => void;
  isSearchModalOpen: boolean;
  setIsSearchModalOpen: (val: boolean) => void;
  isNotificationsOpen: boolean;
  setIsNotificationsOpen: (val: boolean) => void;
  lastUpdated: string;
  refreshData: () => void;
  // Computed KPIs
  stats: {
    totalThreats: number;
    criticalThreats: number;
    highThreats: number;
    mediumThreats: number;
    lowThreats: number;
    activeIncidents: number;
    mitigationRate: number; // percentage
    estimatedExposure: number; // in Lakhs
    riskReductionPoints: number;
    overallRiskScore: number;
  };
  // Investigations (Section 3 & 4)
  investigations: InvestigationItem[];
  activeInvestigation: InvestigationItem | null;
  setActiveInvestigation: (inv: InvestigationItem | null) => void;
  startInvestigation: (type: InvestigationType, input: string, additionalContext?: string) => Promise<InvestigationItem>;
  // Actions
  setActiveTab: (tab: NavigationTab) => void;
  setExecutiveView: (val: boolean) => void;
  setSelectedThreatById: (id: string) => void;
  applyMitigation: (threatId?: string) => void;
  resetDemo: () => void;
  loadDemoThreat: () => void;
  updateThreatStatus: (threatId: string, status: ThreatStatus) => void;
  markAlertRead: (alertId: string) => void;
  addScannedThreat: (scanned: any) => void;
}

const RiskContext = createContext<RiskContextType | undefined>(undefined);

export const RiskProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [threats, setThreats] = useState<DigitalThreat[]>(INITIAL_THREATS);
  const [selectedThreatId, setSelectedThreatId] = useState<string>('T-ABC-01');
  const [nodes, setNodes] = useState<GraphNode[]>(INITIAL_NODES);
  const [edges] = useState<GraphEdge[]>(INITIAL_EDGES);
  const [incidents, setIncidents] = useState<Incident[]>(INITIAL_INCIDENTS);
  const [alerts, setAlerts] = useState<SecurityAlert[]>(INITIAL_ALERTS);
  const [investigations, setInvestigations] = useState<InvestigationItem[]>(INITIAL_INVESTIGATIONS);
  const [activeInvestigation, setActiveInvestigation] = useState<InvestigationItem | null>(INITIAL_INVESTIGATIONS[0]);
  const [activeTab, setActiveTab] = useState<NavigationTab>('landing');
  const [executiveView, setExecutiveView] = useState<boolean>(false);
  const [mitigationApplied, setMitigationApplied] = useState<boolean>(false);
  const [demoLoaded, setDemoLoaded] = useState<boolean>(true);

  // New Theme & Navigation States
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(false);
  const [isPresentationMode, setIsPresentationMode] = useState<boolean>(false);
  const [presentationStep, setPresentationStep] = useState<number>(1);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState<boolean>(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState<boolean>(false);
  const [lastUpdated, setLastUpdated] = useState<string>('Just now');

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const toggleSidebar = () => {
    setIsSidebarCollapsed(prev => !prev);
  };

  const refreshData = () => {
    setLastUpdated('Just now');
  };

  const selectedThreat = threats.find(t => t.id === selectedThreatId) || threats[0];

  // Helper to re-compute dynamic stats
  const calculateStats = () => {
    const total = 127; // Baseline monitored entities
    const critical = threats.filter(t => t.severity === 'CRITICAL').length;
    const high = threats.filter(t => t.severity === 'HIGH').length;
    const medium = threats.filter(t => t.severity === 'MEDIUM').length;
    const low = threats.filter(t => t.severity === 'LOW').length;
    const activeIncs = incidents.filter(i => i.status !== 'RESOLVED' && i.status !== 'MITIGATED').length;
    
    return {
      totalThreats: total,
      criticalThreats: mitigationApplied ? 10 : 12,
      highThreats: 31,
      mediumThreats: 48,
      lowThreats: mitigationApplied ? 38 : 36,
      activeIncidents: mitigationApplied ? 6 : activeIncs,
      mitigationRate: mitigationApplied ? 82 : 73,
      estimatedExposure: mitigationApplied ? 2.1 : 12.4,
      riskReductionPoints: mitigationApplied ? 66 : 0,
      overallRiskScore: mitigationApplied ? 28 : 78,
    };
  };

  const setSelectedThreatById = (id: string) => {
    setSelectedThreatId(id);
  };

  const applyMitigation = (threatId = 'T-ABC-01') => {
    // 1. Update threat risk score and status
    setThreats(prev => prev.map(t => {
      if (t.id === threatId) {
        return {
          ...t,
          riskScore: t.postMitigationRiskScore, // Drops from 94 to 28
          severity: 'LOW',
          status: 'Mitigated',
          mitigationPlan: t.mitigationPlan.map(m => ({ ...m, status: 'completed' })),
        };
      }
      return t;
    }));

    // 2. Update connected incident
    setIncidents(prev => prev.map(inc => {
      if (inc.threatId === threatId) {
        return {
          ...inc,
          status: 'MITIGATED',
          severity: 'LOW',
          updatedAt: 'Just now',
          timeline: [
            ...inc.timeline,
            {
              id: `TL-MIT-${Date.now()}`,
              time: 'Just now',
              event: 'AI Mitigation Plan executed: Domain blacklisted, social handle taken down, user advisory pushed',
              user: 'Security Operations & Automation (TrustGraph 360)',
              badge: 'Risk Reduced (94 → 28)'
            }
          ]
        };
      }
      return inc;
    }));

    // 3. Update nodes on the graph
    setNodes(prev => prev.map(n => {
      if (n.id === 'N-FAKE-PROFILE') {
        return { ...n, riskScore: 28, severity: 'LOW', isMitigated: true };
      }
      if (n.id === 'N-FAKE-SITE' || n.id === 'N-PHISH-URL') {
        return { ...n, riskScore: 20, severity: 'LOW', isMitigated: true };
      }
      return n;
    }));

    // 4. Add resolution alert
    setAlerts(prev => [
      {
        id: `ALT-MIT-${Date.now()}`,
        title: 'MITIGATED: @ABC_Bank_Support Risk Defused',
        message: 'Risk score successfully reduced from 94 (CRITICAL) to 28 (LOW). Estimated exposure contained from ₹12.4L to ₹2.1L.',
        severity: 'MEDIUM',
        timestamp: 'Just now',
        threatId: threatId,
        read: false,
        category: 'Mitigation Success'
      },
      ...prev
    ]);

    setMitigationApplied(true);
  };

  const resetDemo = () => {
    setThreats(INITIAL_THREATS);
    setSelectedThreatId('T-ABC-01');
    setNodes(INITIAL_NODES);
    setIncidents(INITIAL_INCIDENTS);
    setAlerts(INITIAL_ALERTS);
    setMitigationApplied(false);
  };

  const loadDemoThreat = () => {
    resetDemo();
    setSelectedThreatId('T-ABC-01');
    setDemoLoaded(true);
    setActiveTab('scanner');
  };

  const updateThreatStatus = (threatId: string, status: ThreatStatus) => {
    setThreats(prev => prev.map(t => {
      if (t.id === threatId) {
        const isMitigatedOrResolved = status === 'Mitigated' || status === 'Resolved';
        return {
          ...t,
          status,
          riskScore: isMitigatedOrResolved ? t.postMitigationRiskScore : t.preMitigationRiskScore,
          severity: isMitigatedOrResolved ? 'LOW' : t.severity,
        };
      }
      return t;
    }));
  };

  const markAlertRead = (alertId: string) => {
    setAlerts(prev => prev.map(a => a.id === alertId ? { ...a, read: true } : a));
  };

  const addScannedThreat = (scanned: any) => {
    const newThreat: DigitalThreat = {
      id: `T-USER-${Date.now()}`,
      riskId: `R00${threats.length + 1}`,
      name: scanned.target || 'Custom Scanned Threat',
      category: scanned.threatType || 'Brand Impersonation',
      platform: 'Multi-Vector',
      targetBrand: 'ABC Bank',
      riskScore: scanned.riskScore || 75,
      preMitigationRiskScore: scanned.riskScore || 75,
      postMitigationRiskScore: 25,
      probability: scanned.probability || 70,
      impact: scanned.impact || 'High',
      severity: scanned.severity || 'HIGH',
      status: 'Open',
      priority: 'High',
      owner: 'Triage Analyst',
      detectedAt: 'Just now',
      description: scanned.explanation || 'Newly scanned digital entity demonstrating anomalous behavior.',
      evidence: scanned.evidence || ['Telemetry anomaly detected', 'Unverified digital identity'],
      contributingFactors: scanned.contributingFactors || [{ factor: 'Risk Indicators', weight: 40 }],
      metrics: {
        confidence: scanned.confidence || 85,
        usernameSimilarity: 88,
        logoSimilarity: 82,
      },
      attackPath: [
        { stage: 'Detection', description: 'Entity flagged in scan', riskWithoutMitigation: 75, riskWithMitigation: 25, timeWindow: 'T+0h' },
        { stage: 'Lateral Movement', description: 'Attempts to contact users', riskWithoutMitigation: 85, riskWithMitigation: 25, timeWindow: 'T+24h' },
      ],
      mitigationPlan: (scanned.recommendedActions || ['Flag account', 'Block domain']).map((a: string, i: number) => ({
        id: `M-NEW-${i}`,
        tier: i === 0 ? 'Immediate' : 'Within 24 Hours',
        action: a,
        status: 'pending' as const,
        channel: 'Security Triage',
      })),
      financialExposure: 4.5,
      mitigatedExposure: 0.9,
      connectedEntityIds: ['N-BRAND'],
      matrixPosition: {
        probabilityRank: 4,
        impactRank: 4,
      },
    };

    setThreats(prev => [newThreat, ...prev]);
    setSelectedThreatId(newThreat.id);
  };

  const startInvestigation = async (
    type: InvestigationType,
    input: string,
    additionalContext?: string
  ): Promise<InvestigationItem> => {
    try {
      const response = await fetch('/api/investigate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type, input, additionalContext }),
      });
      if (response.ok) {
        const item: InvestigationItem = await response.json();
        setInvestigations(prev => [item, ...prev]);
        setActiveInvestigation(item);
        setLastUpdated('Just now');
        return item;
      }
      throw new Error('Server returned error status');
    } catch {
      const mockResult: InvestigationItem = {
        id: `INV-2026-${Math.floor(100 + Math.random() * 900)}`,
        type,
        query: input,
        timestamp: new Date().toISOString(),
        riskScore: type === 'url' ? 88 : (type === 'phone' ? 82 : 91),
        severity: 'HIGH',
        targetBrand: 'Target Entity',
        status: 'Investigated',
        isSimulated: true,
        inputDetails: {
          rawInput: input,
          extractedUrls: [input.includes('http') ? input : `http://${input}`],
          extractedDomains: [input.replace(/^https?:\/\//, '').split('/')[0]],
          phoneNumber: type === 'phone' ? input : undefined,
          phoneMetadata: type === 'phone' ? {
            countryCode: '+91 (Telecom Sector)',
            region: 'National Cellular Roaming Circle',
            carrierType: 'VoIP SIP Trunking Provider',
            spoofingVulnerabilityNotice: 'CRITICAL TELECOM NOTICE: Caller-ID / MSISDN is routinely forged over SIP VoIP gateways. Technical infrastructure (IP, DNS, ASN, SSL) belongs to the domain and hosting provider, not the telecommunications MSISDN.',
          } : undefined,
          messageLureType: type === 'sms' ? 'Urgent Verification / Threat Notice' : undefined,
        },
        infrastructure: {
          hostname: input.replace(/^https?:\/\//, '').split('/')[0] || 'suspected-portal.top',
          domain: input.replace(/^https?:\/\//, '').split('/')[0] || 'suspected-portal.top',
          tld: '.top',
          ipAddresses: ['185.196.11.42'],
          asn: {
            number: 'AS49981',
            name: 'WORLDSTREAM-NL',
            country: 'Netherlands / Offshore',
          },
          hostingProvider: 'Offshore Bulletproof Hosting Ltd.',
          registrar: {
            name: 'Namecheap Inc.',
            createdDate: '10 days ago',
            domainAgeDays: 10,
          },
          dnsRecords: {
            a: ['185.196.11.42'],
            aaaa: [],
            mx: ['mail.suspected-portal.top'],
            ns: ['ns1.offshoredns.ru', 'ns2.offshoredns.ru'],
          },
          sslCertificate: {
            issuer: "Let's Encrypt Authority E6",
            validFrom: '2026-09-28',
            validTo: '2026-12-28',
            daysRemaining: 81,
            hasWildcard: true,
            isFreeOrSuspiciousCA: true,
          },
          redirectionChain: [
            { step: 1, url: `http://${input}`, statusCode: 301 },
            { step: 2, url: `https://${input}/auth`, statusCode: 200 }
          ],
          deceptiveKeywords: ['VERIFY', 'SECURITY', 'LOGIN', 'KYC'],
          structuralAnomalies: [
            'Disposable domain age (<15 days)',
            'Hosted on known high-abuse bulletproof ASN'
          ],
        },
        riskBreakdown: [
          { label: 'Unverified Third-Party Namespace', weight: 25, description: 'Namespace not registered to official enterprise entity', category: 'content' },
          { label: 'Offshore Bulletproof ASN (AS49981)', weight: 25, description: 'Hosting provider with high incidence of abuse', category: 'infrastructure' },
          { label: 'Deceptive Call-to-Action Indicators', weight: 20, description: 'Lure mechanisms targeting user authentication tokens', category: 'content' },
          { label: 'Ephemeral SSL Certificate', weight: 14, description: 'Short-lived 90-day automated certificate', category: 'infrastructure' },
        ],
        summary: `### Technical Investigation Verdict:\nThe investigated artifact was analyzed through the TrustGraph threat intelligence pipeline. Infrastructure resolves to **185.196.11.42** within **AS49981 (WORLDSTREAM)** with automated domain-validated SSL. Technical infrastructure belongs to the destination hosting environment, separated from delivery channels.`,
        recommendedActions: [
          {
            tier: 'Immediate',
            action: 'Sinkhole domain at Corporate DNS',
            details: `Block ${input} across perimeter resolvers.`,
            commandOrSnippet: `echo "0.0.0.0 ${input}" >> /etc/hosts`
          },
          {
            tier: 'Immediate',
            action: 'Submit Registrar Takedown Notice',
            details: 'Dispatch abuse package to upstream registrar and hosting provider.',
          },
          {
            tier: '24 Hours',
            action: 'Report to Google Safe Browsing Feed',
            details: 'Propagate warning page across major consumer web browsers.',
          }
        ],
        graphData: {
          nodes: [
            { id: 'n-art', label: input, type: type === 'phone' ? 'phone_number' : 'phishing_url', risk: 88 },
            { id: 'n-ip', label: '185.196.11.42', type: 'asn_host', risk: 75 },
            { id: 'n-asn', label: 'AS49981', type: 'asn_host', risk: 70 },
          ],
          edges: [
            { source: 'n-art', target: 'n-ip', label: 'resolves_to' },
            { source: 'n-ip', target: 'n-asn', label: 'routed_via' },
          ]
        }
      };
      setInvestigations(prev => [mockResult, ...prev]);
      setActiveInvestigation(mockResult);
      return mockResult;
    }
  };

  const stats = calculateStats();

  return (
    <RiskContext.Provider
      value={{
        threats,
        selectedThreat,
        nodes,
        edges,
        incidents,
        alerts,
        investigations,
        activeInvestigation,
        setActiveInvestigation,
        startInvestigation,
        activeTab,
        executiveView,
        mitigationApplied,
        demoLoaded,
        brandIdentity: OFFICIAL_BRAND,
        coordinatedSummary: COORDINATED_NETWORK_SUMMARY,
        theme,
        toggleTheme,
        isSidebarCollapsed,
        toggleSidebar,
        isPresentationMode,
        setPresentationMode: setIsPresentationMode,
        presentationStep,
        setPresentationStep,
        isSearchModalOpen,
        setIsSearchModalOpen,
        isNotificationsOpen,
        setIsNotificationsOpen,
        lastUpdated,
        refreshData,
        stats,
        setActiveTab,
        setExecutiveView,
        setSelectedThreatById,
        applyMitigation,
        resetDemo,
        loadDemoThreat,
        updateThreatStatus,
        markAlertRead,
        addScannedThreat,
      }}
    >
      {children}
    </RiskContext.Provider>
  );
};

export const useRisk = () => {
  const context = useContext(RiskContext);
  if (!context) {
    throw new Error('useRisk must be used within a RiskProvider');
  }
  return context;
};
