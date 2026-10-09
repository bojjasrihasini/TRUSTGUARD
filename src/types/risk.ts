export type RiskSeverity = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export type ThreatStatus = 'Open' | 'Investigating' | 'Contained' | 'Mitigated' | 'Resolved' | 'Monitoring';

export type ThreatCategory = 
  | 'Impersonation' 
  | 'Phishing' 
  | 'Malware Risk' 
  | 'Scam Network' 
  | 'Domain Squatting' 
  | 'Brand Abuse' 
  | 'Executive Impersonation'
  | 'Credential Harvesting';

export interface ContributingFactor {
  factor: string;
  weight: number;
}

export interface AttackStep {
  stage: string;
  description: string;
  riskWithoutMitigation: number;
  riskWithMitigation: number;
  timeWindow: string;
}

export interface MitigationAction {
  id: string;
  tier: 'Immediate' | 'Within 24 Hours' | 'Within 7 Days' | 'Continuous Monitoring';
  action: string;
  status: 'pending' | 'completed';
  channel: string;
}

export interface DigitalThreat {
  id: string;
  riskId: string;
  name: string;
  category: ThreatCategory;
  platform: 'X / Twitter' | 'Instagram' | 'Telegram' | 'Web Domain' | 'Android APK' | 'WhatsApp' | 'Email' | 'Multi-Vector';
  targetBrand: string;
  riskScore: number;
  preMitigationRiskScore: number;
  postMitigationRiskScore: number;
  probability: number;
  impact: 'Low' | 'Medium' | 'High' | 'Critical';
  severity: RiskSeverity;
  status: ThreatStatus;
  priority: 'Critical' | 'High' | 'Medium' | 'Low';
  owner: string;
  detectedAt: string;
  description: string;
  url?: string;
  evidence: string[];
  contributingFactors: ContributingFactor[];
  metrics: {
    usernameSimilarity?: number;
    logoSimilarity?: number;
    contentSimilarity?: number;
    websiteSimilarity?: number;
    confidence: number;
  };
  attackPath: AttackStep[];
  mitigationPlan: MitigationAction[];
  financialExposure: number; // in Lakhs
  mitigatedExposure: number;
  connectedEntityIds: string[];
  matrixPosition: {
    probabilityRank: 1 | 2 | 3 | 4 | 5; // 1 (Very Low) to 5 (Very High)
    impactRank: 1 | 2 | 3 | 4 | 5; // 1 (Negligible) to 5 (Critical)
  };
}

export type EntityType = 
  | 'brand'
  | 'fake_profile'
  | 'fake_website'
  | 'phishing_url'
  | 'malicious_app'
  | 'scam_account'
  | 'phone_number'
  | 'email'
  | 'asn_host'
  | 'payment_mule';

export interface GraphNode {
  id: string;
  label: string;
  type: EntityType;
  riskScore: number;
  severity: RiskSeverity;
  x: number;
  y: number;
  details: string;
  indicatorCount?: number;
  isMitigated?: boolean;
}

export interface GraphEdge {
  id: string;
  source: string;
  target: string;
  label: string;
  type: 'impersonates' | 'hosts' | 'redirects_to' | 'distributes' | 'shares_infrastructure' | 'communicates_with' | 'monetizes_via';
  severity: RiskSeverity;
}

export interface Incident {
  id: string; // INC-2026-001
  threatId: string;
  threatName: string;
  title: string;
  severity: RiskSeverity;
  status: 'OPEN' | 'INVESTIGATING' | 'CONTAINED' | 'MITIGATED' | 'RESOLVED' | 'MONITORING';
  assignee: string;
  createdAt: string;
  updatedAt: string;
  summary: string;
  timeline: {
    id: string;
    time: string;
    event: string;
    user: string;
    badge?: string;
  }[];
}

export interface SecurityAlert {
  id: string;
  title: string;
  message: string;
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM';
  timestamp: string;
  threatId: string;
  read: boolean;
  category: string;
}

export interface BrandIdentity {
  brandName: string;
  industry: string;
  officialDomain: string;
  officialHandles: {
    platform: string;
    handle: string;
  }[];
  officialAppId: string;
  supportChannels: string[];
  registeredLogoHash: string;
}

export type InvestigationType = 'url' | 'sms' | 'phone';

export interface InvestigationItem {
  id: string;
  type: InvestigationType;
  query: string;
  timestamp: string;
  riskScore: number;
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW' | 'SAFE';
  targetBrand?: string;
  isSimulated?: boolean;
  status: 'Open' | 'Investigated' | 'Mitigated';
  inputDetails: {
    rawInput: string;
    extractedUrls: string[];
    extractedDomains: string[];
    phoneNumber?: string;
    phoneMetadata?: {
      countryCode: string;
      region: string;
      carrierType?: string;
      spoofingVulnerabilityNotice: string;
    };
    messageLureType?: string;
  };
  infrastructure: {
    hostname: string;
    domain: string;
    tld: string;
    ipAddresses: string[];
    ipv6Addresses?: string[];
    asn: {
      number: string;
      name: string;
      country: string;
      route?: string;
    };
    hostingProvider: string;
    registrar: {
      name: string;
      createdDate?: string;
      expiryDate?: string;
      domainAgeDays?: number;
    };
    dnsRecords: {
      a: string[];
      aaaa?: string[];
      mx: string[];
      ns: string[];
    };
    sslCertificate: {
      issuer: string;
      validFrom?: string;
      validTo?: string;
      daysRemaining?: number;
      hasWildcard: boolean;
      isFreeOrSuspiciousCA: boolean;
    };
    redirectionChain: {
      step: number;
      url: string;
      statusCode: number;
    }[];
    deceptiveKeywords: string[];
    structuralAnomalies: string[];
  };
  riskBreakdown: {
    label: string;
    weight: number;
    description: string;
    category: 'infrastructure' | 'content' | 'reputation' | 'behavior';
  }[];
  summary: string;
  recommendedActions: {
    tier: 'Immediate' | '24 Hours' | 'Network Defense';
    action: string;
    details: string;
    commandOrSnippet?: string;
  }[];
  graphData?: {
    nodes: { id: string; label: string; type: string; risk: number }[];
    edges: { source: string; target: string; label: string }[];
  };
}
